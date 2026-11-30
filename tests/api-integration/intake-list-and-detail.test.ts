import { beforeEach, describe, expect, it } from "vite-plus/test";
import { eq } from "drizzle-orm";
import db, { schema } from "../../apps/api/src/database";
import { createApp } from "../../apps/api/src/index";
import { mockAuthenticatedSession } from "./helpers/auth";
import { resetTestDatabase } from "./helpers/database";
import {
  createProjectFixture,
  createWorkspaceMember,
} from "./helpers/fixtures";
import { restrictToProjects } from "./helpers/project-access/restrict-to-projects";

beforeEach(resetTestDatabase);

async function enableIntake(projectId: string) {
  await db
    .update(schema.projectTable)
    .set({ intakeEnabled: true })
    .where(eq(schema.projectTable.id, projectId));
}

const numberByProject = new Map<string, number>();

async function createIntakeRequestRow(
  projectId: string,
  createdById: string,
  overrides: {
    status?: (typeof schema.intakeRequestTable.$inferInsert)["status"];
    createdAt?: Date;
    title?: string;
    requesterName?: string;
    requesterEmail?: string;
  } = {},
) {
  const number = (numberByProject.get(projectId) ?? 0) + 1;
  numberByProject.set(projectId, number);
  const [row] = await db
    .insert(schema.intakeRequestTable)
    .values({ projectId, createdById, title: "Request", number, ...overrides })
    .returning();
  if (!row) throw new Error("intake request insert failed");
  return row;
}

function listRequests(workspaceId: string, query = "") {
  return createApp().app.request(
    `/api/intake/workspaces/${workspaceId}/intake-requests${query}`,
  );
}

describe("intake request list", () => {
  it("shows a guest only their own requests, with progress counts", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const staff = await createWorkspaceMember({
      workspaceName: "other workspace",
    });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
      name: "Alpha",
    });
    await enableIntake(project.id);
    const own = await createIntakeRequestRow(project.id, guest.user.id);
    await createIntakeRequestRow(project.id, staff.user.id);
    await db.insert(schema.taskTable).values([
      {
        projectId: project.id,
        title: "A",
        status: "done",
        number: 1,
        intakeRequestId: own.id,
      },
      {
        projectId: project.id,
        title: "B",
        status: "to-do",
        number: 2,
        intakeRequestId: own.id,
      },
    ]);
    mockAuthenticatedSession(guest.user);

    const response = await listRequests(guest.workspace.id);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.items).toHaveLength(1);
    expect(body.items[0].id).toBe(own.id);
    expect(body.items[0].taskCount).toBe(2);
    expect(body.items[0].completedTaskCount).toBe(1);
    expect(body.items[0].projectName).toBe("Alpha");
    expect(body.total).toBe(1);
    expect(body.counts).toEqual({
      all: 1,
      waiting: 1,
      in_progress: 0,
      awaiting: 0,
      finished: 0,
    });
    expect(body.items[0].createdByName).toBe("Integration Test User");
  });

  it("shows manage actors every request in projects they can access", async () => {
    const member = await createWorkspaceMember();
    const guest = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: member.workspace.id,
    });
    await enableIntake(project.id);
    await createIntakeRequestRow(project.id, guest.user.id);
    await createIntakeRequestRow(project.id, member.user.id);
    mockAuthenticatedSession(member.user);

    const response = await listRequests(member.workspace.id);
    const body = await response.json();
    expect(body.items).toHaveLength(2);
    expect(body.total).toBe(2);
    expect(body.counts).toEqual({
      all: 2,
      waiting: 2,
      in_progress: 0,
      awaiting: 0,
      finished: 0,
    });
  });

  it("filters by projectId and status and paginates", async () => {
    const member = await createWorkspaceMember();
    const { project } = await createProjectFixture({
      workspaceId: member.workspace.id,
    });
    const other = await createProjectFixture({
      workspaceId: member.workspace.id,
    });
    await enableIntake(project.id);
    const first = await createIntakeRequestRow(project.id, member.user.id, {
      createdAt: new Date("2026-11-01T10:00:00Z"),
    });
    const second = await createIntakeRequestRow(project.id, member.user.id, {
      createdAt: new Date("2026-11-02T10:00:00Z"),
      status: "triaged",
    });
    const inOther = await createIntakeRequestRow(
      other.project.id,
      member.user.id,
      { createdAt: new Date("2026-11-03T10:00:00Z") },
    );
    mockAuthenticatedSession(member.user);

    // Staff keep the longest wait on top, across the whole accessible scope.
    const byStatus = await (
      await listRequests(member.workspace.id, "?status=new")
    ).json();
    expect(byStatus.items.map((item: { id: string }) => item.id)).toEqual([
      first.id,
      inOther.id,
    ]);

    const byProject = await (
      await listRequests(member.workspace.id, `?projectId=${project.id}`)
    ).json();
    expect(byProject.items.map((item: { id: string }) => item.id)).toEqual([
      first.id,
      second.id,
    ]);

    const page2 = await (
      await listRequests(
        member.workspace.id,
        `?projectId=${project.id}&page=2&limit=1`,
      )
    ).json();
    expect(page2.items.map((item: { id: string }) => item.id)).toEqual([
      second.id,
    ]);
    expect(page2.total).toBe(2);
    expect(page2.page).toBe(2);
    expect(page2.totalPages).toBe(2);
  });

  it("returns group counts that ignore the group filter and keep finished work in all", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
    });
    const other = await createProjectFixture({
      workspaceId: guest.workspace.id,
    });
    await enableIntake(project.id);
    await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-01T10:00:00Z"),
      status: "new",
    });
    await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-02T10:00:00Z"),
      status: "triaged",
    });
    await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-03T10:00:00Z"),
      status: "in_progress",
    });
    await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-04T10:00:00Z"),
      status: "delivered",
    });
    const finished = await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-05T10:00:00Z"),
      status: "confirmed",
    });
    const rejected = await createIntakeRequestRow(project.id, guest.user.id, {
      createdAt: new Date("2026-11-06T10:00:00Z"),
      status: "rejected",
    });
    await createIntakeRequestRow(other.project.id, guest.user.id);

    mockAuthenticatedSession(guest.user);

    const response = await listRequests(
      guest.workspace.id,
      `?projectId=${project.id}`,
    );
    const body = await response.json();
    expect(body.counts).toEqual({
      all: 6,
      waiting: 2,
      in_progress: 1,
      awaiting: 1,
      finished: 2,
    });
    expect(body.total).toBe(6);

    const awaiting = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&group=awaiting`,
      )
    ).json();
    expect(
      awaiting.items.map((item: { status: string }) => item.status),
    ).toEqual(["delivered"]);
    expect(awaiting.counts).toEqual(body.counts);
    expect(awaiting.total).toBe(1);

    const waiting = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&group=waiting`,
      )
    ).json();
    expect(waiting.items).toHaveLength(2);
    expect(waiting.counts).toEqual(body.counts);

    const inProgress = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&group=in_progress`,
      )
    ).json();
    expect(inProgress.items).toHaveLength(1);
    expect(inProgress.items[0].status).toBe("in_progress");

    const allGroup = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&group=all`,
      )
    ).json();
    expect(allGroup.items).toHaveLength(6);
    expect(allGroup.counts).toEqual(body.counts);

    const finishedGroup = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&group=finished`,
      )
    ).json();
    expect(finishedGroup.items.map((item: { id: string }) => item.id)).toEqual([
      rejected.id,
      finished.id,
    ]);
    expect(finishedGroup.counts).toEqual(body.counts);
    expect(finishedGroup.total).toBe(2);

    // Counts describe the scope, not the filter or the page.
    const byStatus = await (
      await listRequests(
        guest.workspace.id,
        `?projectId=${project.id}&status=new&limit=1`,
      )
    ).json();
    expect(byStatus.items).toHaveLength(1);
    expect(byStatus.counts).toEqual(body.counts);

    const invalid = await listRequests(
      guest.workspace.id,
      `?projectId=${project.id}&group=closed`,
    );
    expect(invalid.status).toBe(400);

    const all = await (
      await listRequests(guest.workspace.id, `?projectId=${project.id}`)
    ).json();
    const ids = all.items.map((item: { id: string }) => item.id);
    expect(ids.slice(-2)).toEqual([rejected.id, finished.id]);
    expect(ids).toHaveLength(6);
    // Guest lists lead with the newest request; finished work stays last.
    expect(all.items.map((item: { status: string }) => item.status)).toEqual([
      "delivered",
      "in_progress",
      "triaged",
      "new",
      "rejected",
      "confirmed",
    ]);
  });

  it("counts finished work inside the manager's accessible projects only", async () => {
    const manager = await createWorkspaceMember();
    const { project } = await createProjectFixture({
      workspaceId: manager.workspace.id,
    });
    const hidden = await createProjectFixture({
      workspaceId: manager.workspace.id,
    });
    await enableIntake(project.id);
    await createIntakeRequestRow(project.id, manager.user.id, {
      status: "confirmed",
    });
    await createIntakeRequestRow(hidden.project.id, manager.user.id, {
      status: "rejected",
    });
    await restrictToProjects(manager.workspace.id, manager.user.id, [
      project.id,
    ]);
    mockAuthenticatedSession(manager.user);

    const body = await (await listRequests(manager.workspace.id)).json();
    expect(body.counts).toEqual({
      all: 1,
      waiting: 0,
      in_progress: 0,
      awaiting: 0,
      finished: 1,
    });
    expect(body.total).toBe(1);
  });

  it("searches the title, the requester name and the requester email", async () => {
    const member = await createWorkspaceMember({ userName: "Ada Guest" });
    const caller = await createWorkspaceMember({ userName: "Ines Caller" });
    const { project } = await createProjectFixture({
      workspaceId: member.workspace.id,
    });
    await enableIntake(project.id);
    await db.insert(schema.workspaceUserTable).values({
      workspaceId: member.workspace.id,
      userId: caller.user.id,
      role: "guest",
      joinedAt: new Date(),
    });
    await createIntakeRequestRow(project.id, member.user.id, {
      title: "Export invoices",
    });
    const dark = await createIntakeRequestRow(project.id, member.user.id, {
      title: "Dark mode",
    });
    const imported = await createIntakeRequestRow(project.id, caller.user.id, {
      title: "Phone complaint",
      requesterName: "Ines Caller",
      requesterEmail: "ines@example.com",
    });
    mockAuthenticatedSession(member.user);

    const byTitle = await (
      await listRequests(member.workspace.id, "?q=dark")
    ).json();
    expect(byTitle.items.map((item: { id: string }) => item.id)).toEqual([
      dark.id,
    ]);
    expect(byTitle.total).toBe(1);

    // The portal leaves requester_name null: the creator's account name is the
    // requester the queue shows and searches.
    const byCreator = await (
      await listRequests(member.workspace.id, "?q=ada")
    ).json();
    expect(byCreator.items).toHaveLength(2);
    expect(
      byCreator.items.some((item: { id: string }) => item.id === imported.id),
    ).toBe(false);

    const bySnapshot = await (
      await listRequests(member.workspace.id, "?q=ines")
    ).json();
    expect(bySnapshot.items.map((item: { id: string }) => item.id)).toEqual([
      imported.id,
    ]);

    const none = await (
      await listRequests(member.workspace.id, "?q=nothing-matches")
    ).json();
    expect(none.items).toEqual([]);
    expect(none.total).toBe(0);
    expect(none.counts.all).toBe(3);

    // `%` is searched literally instead of matching every title.
    const literal = await (
      await listRequests(member.workspace.id, "?q=%25")
    ).json();
    expect(literal.items).toEqual([]);

    // Search composes with the group filter.
    const finishedSearch = await (
      await listRequests(member.workspace.id, "?group=finished&q=dark")
    ).json();
    expect(finishedSearch.items).toEqual([]);
    expect(finishedSearch.total).toBe(0);
  });

  it("hides a guest's own requests in projects they can no longer access", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const alpha = await createProjectFixture({
      workspaceId: guest.workspace.id,
      name: "Alpha",
    });
    const beta = await createProjectFixture({
      workspaceId: guest.workspace.id,
      name: "Beta",
    });
    await createIntakeRequestRow(alpha.project.id, guest.user.id);
    const hidden = await createIntakeRequestRow(beta.project.id, guest.user.id);
    await restrictToProjects(guest.workspace.id, guest.user.id, [
      alpha.project.id,
    ]);
    mockAuthenticatedSession(guest.user);

    const response = await listRequests(guest.workspace.id);
    const body = await response.json();
    expect(
      body.items.some((item: { id: string }) => item.id === hidden.id),
    ).toBe(false);
    expect(body.counts.all).toBe(1);
  });
});

describe("intake request detail", () => {
  async function setupWithTasks() {
    const guest = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
      name: "Alpha",
    });
    await enableIntake(project.id);
    const request = await createIntakeRequestRow(project.id, guest.user.id);
    await db.insert(schema.taskTable).values([
      {
        projectId: project.id,
        title: "A",
        status: "done",
        number: 1,
        intakeRequestId: request.id,
      },
      {
        projectId: project.id,
        title: "B",
        status: "to-do",
        number: 2,
        intakeRequestId: request.id,
      },
    ]);
    return { guest, project, request };
  }

  it("shows manage actors linked tasks and progress", async () => {
    const member = await createWorkspaceMember();
    const { guest, request } = await setupWithTasks();
    await db.insert(schema.workspaceUserTable).values({
      workspaceId: guest.workspace.id,
      userId: member.user.id,
      role: "member",
      joinedAt: new Date(),
    });
    mockAuthenticatedSession(member.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.projectName).toBe("Alpha");
    expect(body.taskCount).toBe(2);
    expect(body.completedTaskCount).toBe(1);
    expect(body.linkedTasks).toEqual([
      { id: expect.any(String), number: 1, title: "A", status: "done" },
      { id: expect.any(String), number: 2, title: "B", status: "to-do" },
    ]);
  });

  it("shows guests progress only, never task internals", async () => {
    const { guest, request } = await setupWithTasks();
    mockAuthenticatedSession(guest.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.taskCount).toBe(2);
    expect(body.completedTaskCount).toBe(1);
    expect(body.linkedTasks).toBeUndefined();
  });

  it("denies a non-owner guest on every request route with 404", async () => {
    const guestA = await createWorkspaceMember({ role: "guest" });
    const guestB = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: guestA.workspace.id,
    });
    const request = await createIntakeRequestRow(project.id, guestA.user.id);
    mockAuthenticatedSession(guestB.user);

    const app = createApp().app;
    const detail = await app.request(`/api/intake/requests/${request.id}`);
    expect(detail.status).toBe(404);

    const patch = await app.request(`/api/intake/requests/${request.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "hijack" }),
    });
    expect(patch.status).toBe(404);

    const transition = await app.request(
      `/api/intake/requests/${request.id}/transition`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ to: "triaged" }),
      },
    );
    expect(transition.status).toBe(404);

    const activity = await app.request(
      `/api/intake/requests/${request.id}/activity`,
    );
    expect(activity.status).toBe(404);

    const attach = await app.request(
      `/api/intake/requests/${request.id}/tasks`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: "t" }),
      },
    );
    expect(attach.status).toBe(404);
  });
});

describe("intake request patch", () => {
  it("lets the owner edit title/description while new", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
    });
    const request = await createIntakeRequestRow(project.id, guest.user.id);
    mockAuthenticatedSession(guest.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          title: "Fixed typo",
          description: "Now clearer",
        }),
      },
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.title).toBe("Fixed typo");
    expect(body.description).toBe("Now clearer");
    const [row] = await db
      .select()
      .from(schema.intakeRequestTable)
      .where(eq(schema.intakeRequestTable.id, request.id));
    expect(row?.title).toBe("Fixed typo");
    expect(row?.description).toBe("Now clearer");
  });

  it("rejects edits once triaged with 409 REQUEST_NOT_EDITABLE", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
    });
    const request = await createIntakeRequestRow(project.id, guest.user.id);
    await db
      .update(schema.intakeRequestTable)
      .set({ status: "triaged" })
      .where(eq(schema.intakeRequestTable.id, request.id));
    mockAuthenticatedSession(guest.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: "nope" }),
      },
    );
    expect(response.status).toBe(409);
    expect((await response.json()).code).toBe("REQUEST_NOT_EDITABLE");
  });

  it("rejects non-owners with 404, even manage holders", async () => {
    const guest = await createWorkspaceMember({ role: "guest" });
    const manager = await createWorkspaceMember({
      workspaceName: "other workspace",
    });
    const { project } = await createProjectFixture({
      workspaceId: guest.workspace.id,
    });
    const request = await createIntakeRequestRow(project.id, guest.user.id);
    await db.insert(schema.workspaceUserTable).values({
      workspaceId: guest.workspace.id,
      userId: manager.user.id,
      role: "member",
      joinedAt: new Date(),
    });
    mockAuthenticatedSession(manager.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ title: "managed edit" }),
      },
    );
    expect(response.status).toBe(404);
  });
});
