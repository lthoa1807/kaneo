import { client } from "@kaneo/libs";
import { HttpError } from "@/lib/http-error";

export type AssignIntakeRequestRequest = {
  requestId: string;
  /** `null` clears the assignee. */
  assigneeId: string | null;
};

async function assignIntakeRequest({
  requestId,
  assigneeId,
}: AssignIntakeRequestRequest) {
  const response = await client.intake.requests[":requestId"].assignee.$patch({
    param: { requestId },
    json: { assigneeId },
  });

  if (!response.ok) {
    throw await HttpError.fromResponse(response);
  }

  return response.json();
}

export default assignIntakeRequest;
