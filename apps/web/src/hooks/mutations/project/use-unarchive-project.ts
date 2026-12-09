import { useMutation, useQueryClient } from "@tanstack/react-query";
import unarchiveProject from "@/fetchers/project/unarchive-project";

function useUnarchiveProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: unarchiveProject,
    onSuccess: ({ id, workspaceId }) => {
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      // The settings page reads the project from the board query.
      void queryClient.invalidateQueries({ queryKey: ["tasks", id] });
      void queryClient.invalidateQueries({
        queryKey: ["assigned-tasks", workspaceId],
      });
    },
  });
}

export default useUnarchiveProject;
