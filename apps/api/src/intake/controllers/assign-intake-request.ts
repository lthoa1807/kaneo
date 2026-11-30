import { and, eq, inArray } from "drizzle-orm";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import db, { schema } from "../../database";
import { ApiError } from "../../errors/api-error";
import { assertAssignableUser } from "../../utils/assert-assignable-user";
import { splitRoles } from "../../utils/split-roles";
import resolveIntakeActor from "../shared/intake-actor";

type AssignInput = {
  assigneeId: string | null;
};

function notTriaged(status: string) {
  return new ApiError(409, {
    code: "REQUEST_NOT_TRIAGED",
    message: "Only reviewed requests can be assigned",
    currentStatus: status,
  });
}

async function assignIntakeRequest(
  c: Context,
  requestId: string,
  input: AssignInput,
) {
  const { row } = await resolveIntakeActor(c, requestId);

  const userId = c.get("userId");
  const workspaceId = c.get("workspaceId") as string;
  const [actor] = await db
    .select({ role: schema.workspaceUserTable.role })
    .from(schema.workspaceUserTable)
    .where(
      and(
        eq(schema.workspaceUserTable.workspaceId, workspaceId),
        eq(schema.workspaceUserTable.userId, userId),
      ),
    )
    .limit(1);
  const canAssignOthers = splitRoles(actor?.role).some(
    (role) => role === "owner" || role === "admin",
  );

  const targetId = input.assigneeId;
  // Target validity does not depend on the current holder, so it runs before
  // the row lock and does not lengthen the transaction.
  if (targetId) {
    await assertAssignableUser(targetId, workspaceId, row.projectId);
  }

  const { request: updated, toName } = await db.transaction(async (tx) => {
    // Lock the row: the member rule, the write and the activity's `from` must
    // all see the same assignee even if a manager changes it right now.
    const [current] = await tx
      .select()
      .from(schema.intakeRequestTable)
      .where(eq(schema.intakeRequestTable.id, requestId))
      .for("update");
    if (!current) {
      throw new HTTPException(404, { message: "Intake request not found" });
    }
    if (current.status !== "triaged") throw notTriaged(current.status);

    if (!canAssignOthers) {
      // A plain member may take the request or clear their own name, nothing else.
      const isSelf =
        targetId === userId ||
        (targetId === null && current.assigneeId === userId);
      if (!isSelf) {
        throw new ApiError(403, {
          code: "ASSIGNEE_SELF_ONLY",
          message: "Members can only assign this request to themselves",
        });
      }
    }

    const userIds = [targetId, current.assigneeId].filter(
      (id): id is string => id !== null,
    );
    const names =
      userIds.length > 0
        ? await tx
            .select({ id: schema.userTable.id, name: schema.userTable.name })
            .from(schema.userTable)
            .where(inArray(schema.userTable.id, userIds))
        : [];
    const nameOf = (id: string | null | undefined) =>
      names.find((name) => name.id === id)?.name ?? null;
    const toName = nameOf(targetId);

    if (current.assigneeId === targetId) {
      return { request: current, toName };
    }

    const [next] = await tx
      .update(schema.intakeRequestTable)
      .set({ assigneeId: targetId })
      .where(eq(schema.intakeRequestTable.id, requestId))
      .returning();
    if (!next) {
      throw new HTTPException(404, { message: "Intake request not found" });
    }

    await tx.insert(schema.intakeActivityTable).values({
      intakeRequestId: requestId,
      type: "assignee_changed",
      userId,
      eventData: {
        from: current.assigneeId,
        to: targetId,
        fromName: nameOf(current.assigneeId),
        toName,
      },
    });

    return { request: next, toName };
  });

  const [project] = await db
    .select({ name: schema.projectTable.name })
    .from(schema.projectTable)
    .where(eq(schema.projectTable.id, updated.projectId))
    .limit(1);

  const { assigneeId: _assigneeId, ...request } = updated;
  return {
    ...request,
    projectName: project?.name ?? "",
    displayId: `REQ-${updated.number}`,
    assignee: targetId && toName ? { id: targetId, name: toName } : null,
  };
}

export default assignIntakeRequest;
