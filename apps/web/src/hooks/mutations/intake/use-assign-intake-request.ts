import { useMutation, useQueryClient } from "@tanstack/react-query";
import assignIntakeRequest, {
  type AssignIntakeRequestRequest,
} from "@/fetchers/intake/assign-intake-request";

export function useAssignIntakeRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: AssignIntakeRequestRequest) =>
      assignIntakeRequest(request),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["intake-requests"] });
      queryClient.invalidateQueries({
        queryKey: ["intake-request", variables.requestId],
      });
      queryClient.invalidateQueries({
        queryKey: ["intake-activity", variables.requestId],
      });
    },
  });
}
