import { useNavigate } from "@tanstack/react-router";
import { type ReactNode, useEffect } from "react";
import useActiveWorkspace from "@/hooks/queries/workspace/use-active-workspace";
import useGetWorkspaceMembership from "@/hooks/queries/workspace/use-get-workspace-membership";
import { authClient } from "@/lib/auth-client";

/**
 * Guards a staff-only route for guests: they hold no workspace:read, so the
 * staff screen would only render failed requests. Identity comes from the
 * membership answer, never from the capability set (a guest also holds
 * `intakeRequest:read`).
 */
export function GuestRouteGuard({
  workspaceId,
  children,
}: {
  /** Route param on workspace routes; omitted on settings, which use the active one. */
  workspaceId?: string;
  children: ReactNode;
}) {
  const { data: workspace } = useActiveWorkspace();
  const { data: session } = authClient.useSession();
  // Settings routes carry no workspace param and a guest cannot load the
  // active workspace (no workspace:read), but the session still names it.
  const targetWorkspaceId =
    workspaceId ??
    workspace?.id ??
    // The session field is `string | null`; the hook takes `string | undefined`.
    (session?.session?.activeOrganizationId || undefined);
  const membership = useGetWorkspaceMembership(targetWorkspaceId);
  const navigate = useNavigate();
  const isGuest = membership.data?.kind === "guest";

  useEffect(() => {
    if (!isGuest || !targetWorkspaceId) return;
    void navigate({
      to: "/dashboard/workspace/$workspaceId/my-requests",
      params: { workspaceId: targetWorkspaceId },
      replace: true,
    });
  }, [isGuest, navigate, targetWorkspaceId]);

  // Render nothing until the identity is known, so a guest never sees the
  // staff surface flash before the redirect.
  if (!membership.isSuccess) return null;
  return isGuest ? null : children;
}
