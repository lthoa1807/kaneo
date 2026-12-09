import { client } from "@kaneo/libs";
import type { InferRequestType } from "hono/client";
import { HttpError } from "@/lib/http-error";

export type UnarchiveProjectRequest = InferRequestType<
  (typeof client)["project"][":id"]["unarchive"]["$put"]
>["param"];

async function unarchiveProject({ id }: UnarchiveProjectRequest) {
  const response = await client.project[":id"].unarchive.$put({
    param: { id },
  });

  if (!response.ok) {
    throw await HttpError.fromResponse(response);
  }

  const data = await response.json();

  return data;
}

export default unarchiveProject;
