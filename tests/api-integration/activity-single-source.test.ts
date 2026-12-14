import { eq } from "drizzle-orm";
import { beforeEach, expect, it } from "vite-plus/test";
import db, { schema } from "../../apps/api/src/database";
import { drainEventWork } from "../../apps/api/src/events/pending";
import { createApp } from "../../apps/api/src/index";
import { mockAuthenticatedSession } from "./helpers/auth";
import { resetTestDatabase } from "./helpers/database";
import {
  createProjectFixture,
  createWorkspaceMember,
} from "./helpers/fixtures";

beforeEach(resetTestDatabase);

// Upstream moved every activity write into the mutation transaction and removed
// the event subscribers that used to write a second row (#2346). One mutation
// must therefore leave exactly one row: a missing write loses history, a
// leftover subscriber doubles it.
it("records exactly one activity row for create, status, move and comment", async () => {
  const member = await createWorkspaceMember();
  const source = await createProjectFixture({
    workspaceId: member.workspace.id,
  });
  const destination = await createProjectFixture({
    workspaceId: member.workspace.id,
  });
  mockAuthenticatedSession(member.user);
  const { app } = createApp();

  const activityTypes = async (taskId: string) => {
    // Subscriber writes used to run as tracked event work, so drain it before
    // reading or a duplicate row could land after the assertion.
    await drainEventWork();
    const rows = await db
      .select({ type: schema.activityTable.type })
      .from(schema.activityTable)
      .where(eq(schema.activityTable.taskId, taskId));
    return rows.map((row) => row.type).sort();
  };

  const created = await app.request(`/api/task/${source.project.id}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      title: "Single source",
      description: "Recorded once",
      priority: "low",
      status: source.columns.todo.slug,
    }),
  });
  expect(created.status).toBe(200);
  const task = (await created.json()) as { id: string };
  expect(await activityTypes(task.id)).toEqual(["created"]);

  const status = await app.request(`/api/task/status/${task.id}`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: source.columns.inProgress.slug }),
  });
  expect(status.status).toBe(200);
  expect(await activityTypes(task.id)).toEqual(["created", "status_changed"]);

  const moved = await app.request(`/api/task/move/${task.id}`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ destinationProjectId: destination.project.id }),
  });
  expect(moved.status).toBe(200);
  expect(await activityTypes(task.id)).toEqual([
    "created",
    "moved",
    "status_changed",
  ]);

  const comment = await app.request(`/api/comment/${task.id}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content: "One comment, one row" }),
  });
  expect(comment.status).toBe(200);
  expect(await activityTypes(task.id)).toEqual([
    "comment",
    "created",
    "moved",
    "status_changed",
  ]);
});
