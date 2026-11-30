import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import type { IntakeRequest } from "@/types/intake";

const transitionMutate = vi.fn();
const refetch = vi.fn();
const permissions = {
  canUpdateIntake: true,
  canManageIntake: true,
  canCreateTasks: true,
};

const request: IntakeRequest = {
  id: "request-1",
  projectId: "project-1",
  projectName: "Portal",
  projectSlug: "PE",
  number: 7,
  displayId: "REQ-7",
  title: "Export invoices",
  description: "CSV please",
  status: "new",
  createdById: "guest-1",
  createdByName: null,
  requesterName: "Guest",
  requesterEmail: "guest@example.com",
  sourceType: "web",
  sourceId: null,
  externalReference: null,
  confirmedAt: null,
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-02T10:00:00Z",
  taskCount: 1,
  completedTaskCount: 0,
  linkedTasks: [
    { id: "task-1", number: 12, title: "Build the export", status: "to-do" },
  ],
};

vi.mock("@/hooks/queries/intake/use-get-intake-request", () => ({
  default: () => ({ data: request, isLoading: false, isError: false, refetch }),
}));

vi.mock("@/hooks/queries/intake/use-get-intake-activity", () => ({
  default: () => ({ data: { items: [] } }),
}));

vi.mock("@/hooks/mutations/intake/use-transition-intake-request", () => ({
  useTransitionIntakeRequest: () => ({
    mutate: transitionMutate,
    isPending: false,
  }),
}));

vi.mock("@/hooks/mutations/intake/use-attach-intake-task", () => ({
  useAttachIntakeTask: () => ({ mutate: vi.fn(), isPending: false }),
}));

vi.mock("./intake-assignee-select", () => ({
  IntakeAssigneeSelect: () => <p>assignee-select</p>,
}));

vi.mock("@/hooks/queries/column/use-get-columns", () => ({
  useGetColumns: () => ({ data: [{ slug: "to-do", name: "To do" }] }),
}));

vi.mock("@/hooks/use-workspace-permission", () => ({
  useWorkspacePermission: () => ({
    canUpdateIntake: () => permissions.canUpdateIntake,
    canManageIntake: () => permissions.canManageIntake,
    canCreateTasks: () => permissions.canCreateTasks,
  }),
}));

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/format", () => ({
  formatRelativeTime: () => "yesterday",
}));

vi.mock("@/lib/toast", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: { useSession: () => ({ data: { user: { id: "staff-1" } } }) },
}));

vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  useNavigate: () => vi.fn(),
  Link: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

const { StaffRequestDetail } = await import("./staff-request-detail");

beforeEach(() => {
  transitionMutate.mockReset();
  request.status = "new";
  permissions.canUpdateIntake = true;
  permissions.canManageIntake = true;
  permissions.canCreateTasks = true;
});

afterEach(cleanup);

function renderDetail() {
  return render(
    <StaffRequestDetail
      workspaceId="workspace-1"
      projectId="project-1"
      requestId="request-1"
    />,
  );
}

describe("StaffRequestDetail", () => {
  it("offers the assignee picker only while reviewed", () => {
    request.status = "triaged";
    renderDetail();
    expect(screen.getByText("assignee-select")).toBeTruthy();
    cleanup();

    for (const status of [
      "new",
      "approved",
      "in_progress",
      "delivered",
    ] as const) {
      request.status = status;
      renderDetail();
      expect(screen.queryByText("assignee-select")).toBeNull();
      cleanup();
    }
  });

  it("hides the assignee picker from a viewer", () => {
    request.status = "triaged";
    permissions.canManageIntake = false;
    renderDetail();

    expect(screen.queryByText("assignee-select")).toBeNull();
  });

  it("offers triage actions on a new request and hides attach-task", () => {
    renderDetail();

    expect(
      screen.getByRole("button", { name: "intake:detail.action.triaged" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "intake:detail.action.rejected" }),
    ).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: "intake:staff.attachTask" }),
    ).toBeNull();
  });

  it("offers attach-task inside the attach window only", () => {
    request.status = "approved";
    renderDetail();
    expect(
      screen.getByRole("button", { name: "intake:staff.attachTask" }),
    ).toBeTruthy();
    cleanup();

    request.status = "delivered";
    renderDetail();
    expect(
      screen.queryByRole("button", { name: "intake:staff.attachTask" }),
    ).toBeNull();
  });

  it("offers no transition on confirmed or rejected", () => {
    request.status = "confirmed";
    renderDetail();
    expect(
      screen.queryByRole("button", { name: "intake:detail.action.approved" }),
    ).toBeNull();
    expect(
      screen.queryByRole("button", {
        name: "intake:detail.action.in_progress",
      }),
    ).toBeNull();
    cleanup();

    request.status = "rejected";
    renderDetail();
    expect(screen.queryAllByRole("button").length).toBe(0);
  });

  it("delivers through a dialog whose note is optional", () => {
    request.status = "in_progress";
    renderDetail();

    fireEvent.click(
      screen.getByRole("button", { name: "intake:detail.action.delivered" }),
    );

    expect(transitionMutate).not.toHaveBeenCalled();
    expect(screen.getByText("intake:staff.deliverTitle")).toBeTruthy();
    const confirm = screen.getByRole("button", { name: "intake:note.confirm" });
    expect(confirm).toHaveProperty("disabled", false);
    fireEvent.click(confirm);
    expect(transitionMutate).toHaveBeenCalledWith(
      { requestId: "request-1", to: "delivered", note: undefined },
      expect.anything(),
    );
  });

  it("still requires a reason to reject", () => {
    request.status = "new";
    renderDetail();

    fireEvent.click(
      screen.getByRole("button", { name: "intake:detail.action.rejected" }),
    );

    expect(
      screen.getByRole("button", { name: "intake:note.confirm" }),
    ).toHaveProperty("disabled", true);
    expect(transitionMutate).not.toHaveBeenCalled();
  });

  it("hides every transition from a viewer who can only read intake", () => {
    permissions.canUpdateIntake = false;
    request.status = "new";
    renderDetail();

    expect(screen.queryAllByRole("button").length).toBe(0);
  });

  it("shows linked tasks for staff", () => {
    renderDetail();

    expect(screen.getByText("intake:staff.linkedTasks")).toBeTruthy();
    expect(screen.getByText("PE-12 · Build the export")).toBeTruthy();
  });

  it("shows each linked task's state next to the progress", () => {
    renderDetail();

    // The header bar is guest-only, so the count appears once, in the heading.
    expect(screen.getAllByText("intake:detail.tasksProgress")).toHaveLength(1);
    expect(screen.getByText("To do")).toBeTruthy();
  });

  it("names the requester on staff detail", () => {
    renderDetail();

    expect(screen.getByText("intake:staff.requestedBy")).toBeTruthy();
    expect(screen.getByText("intake:staff.guest")).toBeTruthy();
  });

  it("says the guest is awaited and offers nothing on a delivered request", () => {
    request.status = "delivered";
    renderDetail();

    expect(screen.getByText("intake:staff.waitingForGuest")).toBeTruthy();
    for (const action of [
      "intake:detail.action.triaged",
      "intake:detail.action.approved",
      "intake:detail.action.rejected",
      "intake:staff.attachTask",
    ]) {
      expect(screen.queryByRole("button", { name: action })).toBeNull();
    }
  });

  it("tells a viewer the guest is awaited, with no actions", () => {
    permissions.canUpdateIntake = false;
    permissions.canManageIntake = false;
    request.status = "delivered";
    renderDetail();

    expect(screen.getByText("intake:staff.waitingForGuestViewer")).toBeTruthy();
    expect(screen.queryAllByRole("button").length).toBe(0);
  });
});
