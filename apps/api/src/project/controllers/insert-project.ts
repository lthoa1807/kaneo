import { eq } from "drizzle-orm";
import type db from "../../database";
import { columnTable, projectTable } from "../../database/schema";
import { grantProjectToRestrictedMember } from "../../project-access/grant-project-to-restricted-member";
import setProjectFieldValue from "../../project-field/controllers/set-project-field-value";
import { seedProjectFieldDefaults } from "../../project-field/project-field-defaults";
import {
  assertProjectKeyAvailable,
  lockProjectOrdering,
  nextProjectPosition,
} from "./project-placement";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export type NewProject = {
  workspaceId: string;
  name: string;
  icon: string;
  slug: string;
  userId: string;
  fields?: { fieldId: string; value: string | null }[];
};

export type ProjectPlacement = {
  workspaceId: string;
  projectId: string;
  slug: string;
};

export const DEFAULT_PROJECT_COLUMNS = [
  { name: "To Do", slug: "to-do", position: 0, isFinal: false },
  { name: "In Progress", slug: "in-progress", position: 1, isFinal: false },
  { name: "In Review", slug: "in-review", position: 2, isFinal: false },
  { name: "Done", slug: "done", position: 3, isFinal: true },
] as const;

async function seedDefaultColumns(tx: Transaction, projectId: string) {
  for (const col of DEFAULT_PROJECT_COLUMNS) {
    await tx.insert(columnTable).values({
      projectId,
      name: col.name,
      slug: col.slug,
      position: col.position,
      isFinal: col.isFinal,
    });
  }
}

export async function insertProject(
  tx: Transaction,
  { workspaceId, name, icon, slug, userId, fields }: NewProject,
) {
  // Serialize ordering writes per workspace: without this, two concurrent
  // creates can read the same max(position) and land on the same slot, and a
  // create can interleave with a reorder's renumber. `reorderProjects` takes
  // the same lock with the same key.
  await lockProjectOrdering(tx, workspaceId);
  await assertProjectKeyAvailable(tx, workspaceId, slug);

  // New projects go to the bottom of the workspace's ordering.
  const position = await nextProjectPosition(tx, workspaceId);

  const [createdProject] = await tx
    .insert(projectTable)
    .values({ workspaceId, name, icon, slug, position })
    .returning();

  if (createdProject) {
    await seedDefaultColumns(tx, createdProject.id);
    await grantProjectToRestrictedMember(tx, {
      workspaceId,
      userId,
      projectId: createdProject.id,
    });
    await seedProjectFieldDefaults(tx, {
      workspaceId,
      projectId: createdProject.id,
    });
    // Defaults are seeded first, so a caller value for the same field wins
    // through the value upsert. Nothing is published mid-transaction.
    for (const field of fields ?? []) {
      await setProjectFieldValue(
        { ...field, projectId: createdProject.id },
        async () => {},
        tx,
      );
    }
  }

  return createdProject;
}

export async function insertUnplacedProject(
  tx: Transaction,
  { workspaceId, name, icon, slug, userId }: NewProject,
) {
  // Imported projects join the same lock as create/reorder so a definition
  // backfill running concurrently can't miss this project's defaults.
  await lockProjectOrdering(tx, workspaceId);

  const [createdProject] = await tx
    .insert(projectTable)
    .values({ workspaceId, name, icon, slug, position: 0 })
    .returning();

  if (createdProject) {
    await seedDefaultColumns(tx, createdProject.id);
    await grantProjectToRestrictedMember(tx, {
      workspaceId,
      userId,
      projectId: createdProject.id,
    });
    await seedProjectFieldDefaults(tx, {
      workspaceId,
      projectId: createdProject.id,
    });
  }

  return createdProject;
}

export async function placeProject(
  tx: Transaction,
  { workspaceId, projectId, slug }: ProjectPlacement,
) {
  await lockProjectOrdering(tx, workspaceId);
  await assertProjectKeyAvailable(tx, workspaceId, slug, projectId);
  const position = await nextProjectPosition(tx, workspaceId, projectId);

  await tx
    .update(projectTable)
    .set({ position })
    .where(eq(projectTable.id, projectId));
}
