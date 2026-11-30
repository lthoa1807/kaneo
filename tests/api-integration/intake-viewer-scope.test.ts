import { beforeEach, describe, expect, it } from "vite-plus/test";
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

async function intakeRequest(
  projectId: string,
  createdById: string,
  status: (typeof schema.intakeRequestTable.$inferInsert)["status"] = "new",
) {
  sequence += 1;
  const [row] = await db
    .insert(schema.intakeRequestTable)
    .values({
      projectId,
      createdById,
      title: `Request ${sequence}`,
      number: sequence,
      status,
    })
    .returning();
  if (!row) throw new Error("intake request insert failed");
  return row;
}

function listRequests(workspaceId: string) {
  return createApp().app.request(
    `/api/intake/workspaces/${workspaceId}/intake-requests`,
  );
}

/** Owner and viewer share a workspace; the viewer may only read one project. */
async function workspaceWithViewer() {
  const owner = await createWorkspaceMember({ role: "owner" });
  const viewer = await createWorkspaceMember({ role: "viewer" });
  const guest = await createWorkspaceMember({ role: "guest" });
  await addToWorkspace(owner.workspace.id, viewer.user.id, "viewer");
  await addToWorkspace(owner.workspace.id, guest.user.id, "guest");

  const readable = await createProjectFixture({
    workspaceId: owner.workspace.id,
    name: "Visible",
  });
  const hidden = await createProjectFixture({
    workspaceId: owner.workspace.id,
    name: "Hidden",
  });
  await restrictToProjects(owner.workspace.id, viewer.user.id, [
    readable.project.id,
  ]);

  return {
    owner,
    viewer,
    guest,
    readable: readable.project,
    hidden: hidden.project,
  };
}

describe("intake viewer scope", () => {
  it("lists every request in the projects a viewer can access, with counts", async () => {
    const { owner, viewer, guest, readable, hidden } =
      await workspaceWithViewer();
    await intakeRequest(readable.id, guest.user.id);
    await intakeRequest(readable.id, guest.user.id, "triaged");
    await intakeRequest(hidden.id, guest.user.id);
    mockAuthenticatedSession(viewer.user);

    const response = await listRequests(owner.workspace.id);
    expect(response.status).toBe(200);
    const body = await response.json();

    expect(body.items).toHaveLength(2);
    expect(
      body.items.every(
        (item: { projectId: string }) => item.projectId === readable.id,
      ),
    ).toBe(true);
    expect(body.total).toBe(2);
    expect(body.counts.all).toBe(2);
  });

  it("opens any request in an accessible project with the staff payload", async () => {
    const { viewer, guest, readable } = await workspaceWithViewer();
    const request = await intakeRequest(readable.id, guest.user.id, "triaged");
    mockAuthenticatedSession(viewer.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.createdByName).toBe("Integration Test User");
    expect(body).not.toHaveProperty("assigneeId");
    expect(Array.isArray(body.linkedTasks)).toBe(true);
  });

  it("keeps a guest out of another guest's request", async () => {
    const { guest, readable } = await workspaceWithViewer();
    const otherGuest = await createWorkspaceMember({ role: "guest" });
    const request = await intakeRequest(readable.id, guest.user.id);
    mockAuthenticatedSession(otherGuest.user);

    const detail = await createApp().app.request(
      `/api/intake/requests/${request.id}`,
    );
    expect(detail.status).toBe(404);

    const activity = await createApp().app.request(
      `/api/intake/requests/${request.id}/activity`,
    );
    expect(activity.status).toBe(404);
  });

  it("refuses a viewer's transition with a permission error", async () => {
    const { viewer, guest, readable } = await workspaceWithViewer();
    const request = await intakeRequest(readable.id, guest.user.id);
    mockAuthenticatedSession(viewer.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}/transition`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ to: "triaged" }),
      },
    );
    expect(response.status).toBe(403);
  });

  it("refuses a viewer's assignment", async () => {
    const { viewer, guest, readable } = await workspaceWithViewer();
    const request = await intakeRequest(readable.id, guest.user.id, "triaged");
    mockAuthenticatedSession(viewer.user);

    const response = await createApp().app.request(
      `/api/intake/requests/${request.id}/assignee`,
      {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ assigneeId: viewer.user.id }),
      },
    );
    expect(response.status).toBe(403);
  });
});
