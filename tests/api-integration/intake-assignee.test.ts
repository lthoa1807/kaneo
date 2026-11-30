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

let sequence = 0;

async function addToWorkspace(
  workspaceId: string,
  userId: string,
  role: string,
) {
  await db.insert(schema.workspaceUserTable).values({
    workspaceId,
    userId,
    role,
    joinedAt: new Date(),
  });
}

async function triagedRequest(projectId: string, createdById: string) {
  sequence += 1;
  const [row] = await db
    .insert(schema.intakeRequestTable)
    .values({
      projectId,
      createdById,
      title: "Export invoices",
      number: sequence,
      status: "triaged",
    })
    .returning();
  if (!row) throw new Error("intake request insert failed");
  return row;
}

function assign(requestId: string, assigneeId: string | null) {
  return createApp().app.request(`/api/intake/requests/${requestId}/assignee`, {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ assigneeId }),
  });
}

async function workspaceWithProject() {
  const owner = await createWorkspaceMember({
    role: "owner",
    userName: "Owner One",
  });
  const member = await createWorkspaceMember({ userName: "Mina Okafor" });
  const guest = await createWorkspaceMember({
    role: "guest",
    userName: "Guest Gal",
  });
  const { project } = await createProjectFixture({
    workspaceId: owner.workspace.id,
  });
  for (const [person, role] of [
    [member, "member"],
    [guest, "guest"],
  ] as const) {
    await addToWorkspace(owner.workspace.id, person.user.id, role);
  }
  await restrictToProjects(owner.workspace.id, member.user.id, [project.id]);
  await restrictToProjects(owner.workspace.id, guest.user.id, [project.id]);
  return { owner, member, guest, project };
}

describe("intake assignee", () => {
  it("lets an owner assign another member and records one activity entry", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(owner.user);

    const response = await assign(request.id, member.user.id);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.assignee).toEqual({ id: member.user.id, name: "Mina Okafor" });
    // Assignment never moves the request (AC-43).
    expect(body.status).toBe("triaged");

    const [row] = await db
      .select()
      .from(schema.intakeRequestTable)
      .where(eq(schema.intakeRequestTable.id, request.id));
    expect(row?.assigneeId).toBe(member.user.id);

    const activity = await createApp().app.request(
      `/api/intake/requests/${request.id}/activity`,
    );
    const trail = await activity.json();
    const entries = trail.items.filter(
      (item: { type: string }) => item.type === "assignee_changed",
    );
    expect(entries).toHaveLength(1);
    expect(entries[0].userId).toBe(owner.user.id);
    expect(entries[0].eventData).toEqual({
      from: null,
      to: member.user.id,
      fromName: null,
      toName: "Mina Okafor",
    });
  });

  it("lets a member take the request themselves", async () => {
    const { member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(member.user);

    const response = await assign(request.id, member.user.id);
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.assignee.id).toBe(member.user.id);
  });

  it("lets a member clear their own assignment", async () => {
    const { member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    await db
      .update(schema.intakeRequestTable)
      .set({ assigneeId: member.user.id })
      .where(eq(schema.intakeRequestTable.id, request.id));
    mockAuthenticatedSession(member.user);

    const response = await assign(request.id, null);
    expect(response.status).toBe(200);
    expect((await response.json()).assignee).toBeNull();

    const [row] = await db
      .select()
      .from(schema.intakeRequestTable)
      .where(eq(schema.intakeRequestTable.id, request.id));
    expect(row?.assigneeId).toBeNull();

    const trail = await (
      await createApp().app.request(
        `/api/intake/requests/${request.id}/activity`,
      )
    ).json();
    const entries = trail.items.filter(
      (item: { type: string }) => item.type === "assignee_changed",
    );
    expect(entries).toHaveLength(1);
    expect(entries[0].eventData).toEqual({
      from: member.user.id,
      to: null,
      fromName: "Mina Okafor",
      toName: null,
    });
  });

  it("writes no second activity entry when the holder is unchanged", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(owner.user);

    expect((await assign(request.id, member.user.id)).status).toBe(200);
    const again = await assign(request.id, member.user.id);
    expect(again.status).toBe(200);
    expect((await again.json()).assignee.id).toBe(member.user.id);

    const trail = await (
      await createApp().app.request(
        `/api/intake/requests/${request.id}/activity`,
      )
    ).json();
    expect(
      trail.items.filter(
        (item: { type: string }) => item.type === "assignee_changed",
      ),
    ).toHaveLength(1);
  });

  it("refuses a member assigning someone else", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(member.user);

    const response = await assign(request.id, owner.user.id);
    expect(response.status).toBe(403);
    expect((await response.json()).code).toBe("ASSIGNEE_SELF_ONLY");
  });

  it("refuses a member clearing someone else's assignment", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    await db
      .update(schema.intakeRequestTable)
      .set({ assigneeId: owner.user.id })
      .where(eq(schema.intakeRequestTable.id, request.id));
    mockAuthenticatedSession(member.user);

    const response = await assign(request.id, null);
    expect(response.status).toBe(403);
    expect((await response.json()).code).toBe("ASSIGNEE_SELF_ONLY");
  });

  it("refuses a viewer", async () => {
    const { owner, guest, project } = await workspaceWithProject();
    const viewer = await createWorkspaceMember({
      role: "viewer",
      userName: "Vic Viewer",
    });
    await addToWorkspace(owner.workspace.id, viewer.user.id, "viewer");
    await restrictToProjects(owner.workspace.id, viewer.user.id, [project.id]);
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(viewer.user);

    const response = await assign(request.id, viewer.user.id);
    expect(response.status).toBe(403);
  });

  it("refuses any status other than triaged", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    await db
      .update(schema.intakeRequestTable)
      .set({ status: "approved" })
      .where(eq(schema.intakeRequestTable.id, request.id));
    mockAuthenticatedSession(owner.user);

    const response = await assign(request.id, member.user.id);
    expect(response.status).toBe(409);
    expect((await response.json()).code).toBe("REQUEST_NOT_TRIAGED");
  });

  it("clears the assignee with null", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    await db
      .update(schema.intakeRequestTable)
      .set({ assigneeId: member.user.id })
      .where(eq(schema.intakeRequestTable.id, request.id));
    mockAuthenticatedSession(owner.user);

    const response = await assign(request.id, null);
    expect(response.status).toBe(200);
    expect((await response.json()).assignee).toBeNull();
  });

  it("refuses a guest or a member without project access as the target", async () => {
    const { owner, guest, project } = await workspaceWithProject();
    const outsider = await createWorkspaceMember({ userName: "Out Side" });
    await addToWorkspace(owner.workspace.id, outsider.user.id, "member");
    const { project: otherProject } = await createProjectFixture({
      workspaceId: owner.workspace.id,
    });
    await restrictToProjects(owner.workspace.id, outsider.user.id, [
      otherProject.id,
    ]);
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(owner.user);

    const asGuest = await assign(request.id, guest.user.id);
    expect(asGuest.status).toBe(403);

    const withoutProject = await assign(request.id, outsider.user.id);
    expect(withoutProject.status).toBe(403);
  });

  it("keeps the assignee out of guest list and detail responses", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(owner.user);
    expect((await assign(request.id, member.user.id)).status).toBe(200);

    mockAuthenticatedSession(guest.user);
    const detail = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    const detailBody = await detail.json();
    expect(detailBody.createdByName).toBe("Guest Gal");
    expect(detailBody).not.toHaveProperty("assignee");
    expect(detailBody).not.toHaveProperty("assigneeId");

    const list = await createApp().app.request(
      `/api/intake/workspaces/${owner.workspace.id}/intake-requests`,
    );
    const listBody = await list.json();
    expect(listBody.items).toHaveLength(1);
    expect(listBody.items[0]).not.toHaveProperty("assignee");
    expect(listBody.items[0]).not.toHaveProperty("assigneeId");
  });

  it("shows the assignee in the staff queue and on the staff detail", async () => {
    const { owner, member, guest, project } = await workspaceWithProject();
    const request = await triagedRequest(project.id, guest.user.id);
    mockAuthenticatedSession(owner.user);
    expect((await assign(request.id, member.user.id)).status).toBe(200);

    const list = await createApp().app.request(
      `/api/intake/workspaces/${owner.workspace.id}/intake-requests`,
    );
    const listBody = await list.json();
    expect(listBody.items[0].assignee).toEqual({
      id: member.user.id,
      name: "Mina Okafor",
    });

    const detail = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    expect((await detail.json()).assignee.name).toBe("Mina Okafor");
  });
});
