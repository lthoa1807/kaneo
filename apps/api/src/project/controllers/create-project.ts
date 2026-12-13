import db from "../../database";
import { insertProject, type NewProject } from "./insert-project";

async function createProject(
  workspaceId: string,
  name: string,
  icon: string,
  slug: string,
  userId: string,
  fields?: NewProject["fields"],
) {
  return db.transaction((tx) =>
    insertProject(tx, { workspaceId, name, icon, slug, userId, fields }),
  );
}

export default createProject;
