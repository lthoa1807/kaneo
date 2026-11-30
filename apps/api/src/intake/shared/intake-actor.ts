import { and, eq } from "drizzle-orm";
import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import db from "../../database";
import { intakeRequestTable, workspaceUserTable } from "../../database/schema";
import { workspacePermissionChecker } from "../../utils/require-workspace-permission";
import { isGuestRole } from "../../workspace-members/is-guest-role";

/** manage = staff with `intakeRequest:manage`; read = staff reader; guest = the workspace guest role. */
export type IntakeActor = "manage" | "read" | "guest";

/**
 * Classifies the caller. A guest also holds `read`, so the reserved role is
 * checked before falling back to "read"; anything else that reaches a
 * read-guarded intake route is a staff reader.
 */
export async function classifyIntakeActor(c: Context): Promise<IntakeActor> {
  const canManage = await workspacePermissionChecker(c);
  if (canManage({ intakeRequest: ["manage"] })) return "manage";

  const [member] = await db
    .select({ role: workspaceUserTable.role })
    .from(workspaceUserTable)
    .where(
      and(
        eq(workspaceUserTable.workspaceId, c.get("workspaceId") as string),
        eq(workspaceUserTable.userId, c.get("userId")),
      ),
    )
    .limit(1);
  return isGuestRole(member?.role) ? "guest" : "read";
}

/**
 * Loads the intake request once and classifies the actor. Manage and read act
 * across the projects they can access; a guest is ownership-scoped and a miss
 * is a 404 (never a 403) so existence is not confirmed.
 */
async function resolveIntakeActor(
  c: Context,
  requestId: string,
): Promise<{
  row: typeof intakeRequestTable.$inferSelect;
  actor: IntakeActor;
}> {
  const [row] = await db
    .select()
    .from(intakeRequestTable)
    .where(eq(intakeRequestTable.id, requestId))
    .limit(1);
  if (!row) {
    throw new HTTPException(404, { message: "Intake request not found" });
  }

  const actor = await classifyIntakeActor(c);
  if (actor === "guest" && row.createdById !== c.get("userId")) {
    throw new HTTPException(404, { message: "Intake request not found" });
  }

  return { row, actor };
}

export default resolveIntakeActor;
