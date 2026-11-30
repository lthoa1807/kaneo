import {
  and,
  count,
  desc,
  eq,
  ilike,
  inArray,
  or,
  sql,
  type SQL,
} from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Context } from "hono";
import db from "../../database";
import {
  intakeRequestTable,
  projectTable,
  taskTable,
  userTable,
} from "../../database/schema";
import { findInaccessibleProjectIds } from "../../project-access/find-inaccessible-project-ids";
import { escapeLikePattern } from "../../search/like-pattern";
import { groupStatuses, type IntakeGroup } from "../intake-groups";
import { classifyIntakeActor } from "../shared/intake-actor";

// Same completed definition as get-project-statistics.
const completedSql = sql`case when ${taskTable.status} in ('done', 'archived') then 1 end`;

// The creator and the assignee are both user rows, so one needs an alias.
const assigneeUser = alias(userTable, "assignee_user");

const emptyCounts = () => ({
  all: 0,
  waiting: 0,
  in_progress: 0,
  awaiting: 0,
  finished: 0,
});

// One conditional count per group, built from the same mapping that filters
// the list so a status can never be counted by one and missed by the other.
const groupCount = (group: Exclude<IntakeGroup, "all">) =>
  count(
    sql`case when ${inArray(intakeRequestTable.status, groupStatuses(group))} then 1 end`,
  );

const emptyPage = (page: number, pageSize: number) => ({
  items: [] as never[],
  total: 0,
  counts: emptyCounts(),
  page,
  pageSize,
  totalPages: 0,
});

type ListFilters = {
  projectId?: string;
  status?: string;
  group?: IntakeGroup;
  /** Free text: title, requester name or requester email. */
  q?: string;
  page: number;
  limit: number;
};

async function accessibleProjectIds(
  userId: string,
  candidateIds: string[],
): Promise<string[]> {
  if (candidateIds.length === 0) return [];
  const denied = await findInaccessibleProjectIds(userId, candidateIds);
  return candidateIds.filter((id) => !denied.includes(id));
}

async function listIntakeRequests(
  c: Context,
  workspaceId: string,
  filters: ListFilters,
) {
  const userId = c.get("userId");
  const actor = await classifyIntakeActor(c);

  // The scope decides visibility: counts use it too, so the summary never
  // depends on the group/status filter or the page being shown.
  const scopeConditions: SQL[] = [];
  if (filters.projectId) {
    scopeConditions.push(eq(intakeRequestTable.projectId, filters.projectId));
  }

  if (actor !== "guest") {
    // Staff (manage or read): every request inside projects the actor can access.
    const rows = await db
      .selectDistinct({ id: intakeRequestTable.projectId })
      .from(intakeRequestTable)
      .innerJoin(
        projectTable,
        eq(projectTable.id, intakeRequestTable.projectId),
      )
      .where(eq(projectTable.workspaceId, workspaceId));
    const visible = await accessibleProjectIds(
      userId,
      rows.map((row) => row.id),
    );
    if (visible.length === 0) return emptyPage(filters.page, filters.limit);
    scopeConditions.push(inArray(intakeRequestTable.projectId, visible));
  } else {
    // Guest path: own requests only, in accessible projects of this workspace.
    const rows = await db
      .selectDistinct({ projectId: intakeRequestTable.projectId })
      .from(intakeRequestTable)
      .innerJoin(
        projectTable,
        eq(projectTable.id, intakeRequestTable.projectId),
      )
      .where(
        and(
          eq(intakeRequestTable.createdById, userId),
          eq(projectTable.workspaceId, workspaceId),
        ),
      );
    const visible = await accessibleProjectIds(
      userId,
      rows.map((row) => row.projectId),
    );
    if (visible.length === 0) return emptyPage(filters.page, filters.limit);
    scopeConditions.push(eq(intakeRequestTable.createdById, userId));
    scopeConditions.push(inArray(intakeRequestTable.projectId, visible));
  }

  const scopeWhere = and(...scopeConditions);

  const conditions = [...scopeConditions];
  if (filters.status) {
    conditions.push(eq(intakeRequestTable.status, filters.status as never));
  }
  if (filters.group && filters.group !== "all") {
    conditions.push(
      inArray(intakeRequestTable.status, groupStatuses(filters.group)),
    );
  }
  const search = filters.q?.trim();
  if (search) {
    const pattern = `%${escapeLikePattern(search)}%`;
    conditions.push(
      or(
        ilike(intakeRequestTable.title, pattern),
        ilike(intakeRequestTable.requesterName, pattern),
        ilike(intakeRequestTable.requesterEmail, pattern),
        ilike(userTable.name, pattern),
      ) as SQL,
    );
  }
  const where = and(...conditions);

  const [countRows, totalRows] = await Promise.all([
    db
      .select({
        all: count(),
        waiting: groupCount("waiting"),
        in_progress: groupCount("in_progress"),
        awaiting: groupCount("awaiting"),
        finished: groupCount("finished"),
      })
      .from(intakeRequestTable)
      .where(scopeWhere),
    db
      .select({ total: count() })
      .from(intakeRequestTable)
      // createdById is onDelete: "restrict", so this inner join never drops a row.
      .innerJoin(userTable, eq(userTable.id, intakeRequestTable.createdById))
      .where(where),
  ]);
  const counts = countRows[0] ?? emptyCounts();
  const total = totalRows[0]?.total ?? 0;

  const items = await db
    .select({
      id: intakeRequestTable.id,
      projectId: intakeRequestTable.projectId,
      projectName: projectTable.name,
      number: intakeRequestTable.number,
      title: intakeRequestTable.title,
      description: intakeRequestTable.description,
      status: intakeRequestTable.status,
      createdById: intakeRequestTable.createdById,
      createdByName: userTable.name,
      assigneeId: assigneeUser.id,
      assigneeName: assigneeUser.name,
      requesterName: intakeRequestTable.requesterName,
      requesterEmail: intakeRequestTable.requesterEmail,
      sourceType: intakeRequestTable.sourceType,
      sourceId: intakeRequestTable.sourceId,
      externalReference: intakeRequestTable.externalReference,
      confirmedAt: intakeRequestTable.confirmedAt,
      createdAt: intakeRequestTable.createdAt,
      updatedAt: intakeRequestTable.updatedAt,
      taskCount: count(taskTable.id),
      completedTaskCount: count(completedSql),
    })
    .from(intakeRequestTable)
    .innerJoin(projectTable, eq(projectTable.id, intakeRequestTable.projectId))
    .innerJoin(userTable, eq(userTable.id, intakeRequestTable.createdById))
    .leftJoin(assigneeUser, eq(assigneeUser.id, intakeRequestTable.assigneeId))
    .leftJoin(taskTable, eq(taskTable.intakeRequestId, intakeRequestTable.id))
    .where(where)
    .orderBy(
      // Open work first, finished requests at the end. Guests get their newest
      // request on top (AC-15); staff keep the longest wait on top.
      sql`case when ${intakeRequestTable.status} in ('confirmed', 'rejected') then 1 else 0 end`,
      actor === "guest"
        ? desc(intakeRequestTable.createdAt)
        : intakeRequestTable.createdAt,
      actor === "guest"
        ? desc(intakeRequestTable.number)
        : intakeRequestTable.number,
      intakeRequestTable.id,
    )
    .limit(filters.limit)
    .offset((filters.page - 1) * filters.limit)
    .groupBy(
      intakeRequestTable.id,
      projectTable.name,
      userTable.name,
      assigneeUser.id,
      assigneeUser.name,
    );

  return {
    items: items.map(({ assigneeId, assigneeName, ...item }) => ({
      ...item,
      displayId: `REQ-${item.number}`,
      taskCount: Number(item.taskCount),
      completedTaskCount: Number(item.completedTaskCount),
      // Guests never receive an assignee, not even null.
      ...(actor !== "guest"
        ? {
            assignee:
              assigneeId && assigneeName
                ? { id: assigneeId, name: assigneeName }
                : null,
          }
        : {}),
    })),
    total: Number(total),
    counts: {
      all: Number(counts.all),
      waiting: Number(counts.waiting),
      in_progress: Number(counts.in_progress),
      awaiting: Number(counts.awaiting),
      finished: Number(counts.finished),
    },
    page: filters.page,
    pageSize: filters.limit,
    totalPages: Math.ceil(Number(total) / filters.limit),
  };
}

export default listIntakeRequests;
