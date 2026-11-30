import { cleanup, render, screen, waitFor } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { GuestRouteGuard } from "./guest-route-guard";

const navigate = vi.fn();
const membership: {
  data: { kind: "guest" | "staff" } | undefined;
  isSuccess: boolean;
} = { data: undefined, isSuccess: false };
const activeWorkspace: { data: { id: string } | undefined } = {
  data: { id: "workspace-1" },
};

vi.mock("@tanstack/react-router", () => ({ useNavigate: () => navigate }));

vi.mock("@/hooks/queries/workspace/use-active-workspace", () => ({
  default: () => activeWorkspace,
}));

vi.mock("@/hooks/queries/workspace/use-get-workspace-membership", () => ({
  default: () => membership,
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    useSession: () => ({
      data: { session: { activeOrganizationId: "workspace-from-session" } },
    }),
  },
}));

beforeEach(() => {
  navigate.mockReset();
  membership.data = { kind: "staff" };
  membership.isSuccess = true;
  activeWorkspace.data = { id: "workspace-1" };
});

afterEach(cleanup);

describe("GuestRouteGuard", () => {
  it("renders the staff screen for a staff member", () => {
    render(
      <GuestRouteGuard workspaceId="workspace-1">
        <p>staff screen</p>
      </GuestRouteGuard>,
    );

    expect(screen.queryByText("staff screen")).not.toBeNull();
    expect(navigate).not.toHaveBeenCalled();
  });

  it("sends a guest to My requests and renders nothing", async () => {
    membership.data = { kind: "guest" };

    render(
      <GuestRouteGuard workspaceId="workspace-1">
        <p>staff screen</p>
      </GuestRouteGuard>,
    );

    expect(screen.queryByText("staff screen")).toBeNull();
    await waitFor(() =>
      expect(navigate).toHaveBeenCalledWith({
        to: "/dashboard/workspace/$workspaceId/my-requests",
        params: { workspaceId: "workspace-1" },
        replace: true,
      }),
    );
  });

  it("falls back to the active workspace when no param is given", async () => {
    membership.data = { kind: "guest" };

    render(
      <GuestRouteGuard>
        <p>staff screen</p>
      </GuestRouteGuard>,
    );

    await waitFor(() =>
      expect(navigate).toHaveBeenCalledWith({
        to: "/dashboard/workspace/$workspaceId/my-requests",
        params: { workspaceId: "workspace-1" },
        replace: true,
      }),
    );
  });

  it("uses the session's active organization when the workspace cannot load", async () => {
    membership.data = { kind: "guest" };
    activeWorkspace.data = undefined;

    render(
      <GuestRouteGuard>
        <p>staff screen</p>
      </GuestRouteGuard>,
    );

    await waitFor(() =>
      expect(navigate).toHaveBeenCalledWith({
        to: "/dashboard/workspace/$workspaceId/my-requests",
        params: { workspaceId: "workspace-from-session" },
        replace: true,
      }),
    );
  });

  it("renders nothing until the identity is known", () => {
    membership.isSuccess = false;
    membership.data = undefined;

    render(
      <GuestRouteGuard workspaceId="workspace-1">
        <p>staff screen</p>
      </GuestRouteGuard>,
    );

    expect(screen.queryByText("staff screen")).toBeNull();
    expect(navigate).not.toHaveBeenCalled();
  });
});
