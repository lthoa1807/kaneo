import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import type { IntakeRequestListItem } from "@/types/intake";

const mockGetIntakeRequests = vi.fn();
const mockGetProjects = vi.fn();
const navigate = vi.fn();

vi.mock("@tanstack/react-router", () => ({ useNavigate: () => navigate }));

vi.mock("@/hooks/queries/intake/use-get-intake-requests", () => ({
  default: (args: unknown) => mockGetIntakeRequests(args),
}));

vi.mock("@/hooks/queries/project/use-get-projects", () => ({
  default: () => mockGetProjects(),
}));

const permissions = { canUpdateIntake: true, isCheckingPermissions: false };

vi.mock("@/hooks/use-workspace-permission", () => ({
  useWorkspacePermission: () => ({
    canUpdateIntake: () => permissions.canUpdateIntake,
    isCheckingPermissions: permissions.isCheckingPermissions,
  }),
}));

// The toolbar's own behaviour is covered next door; here it only drives the
// page: type to search, pick a project, anything the page must react to.
vi.mock("./staff-queue-toolbar", () => ({
  StaffQueueToolbar: (props: {
    search: string;
    onSearchChange: (value: string) => void;
    onProjectChange?: (projectId: string | undefined) => void;
  }) => (
    <div>
      <input
        aria-label="queue-search"
        value={props.search}
        onChange={(event) => props.onSearchChange(event.target.value)}
      />
      <button
        type="button"
        onClick={() => props.onProjectChange?.("project-2")}
      >
        pick-project
      </button>
    </div>
  ),
}));

vi.mock("@/lib/format", () => ({
  formatRelativeTime: () => "yesterday",
}));

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

const { StaffIntakePage } = await import("./staff-intake-page");

const item: IntakeRequestListItem = {
  id: "request-1",
  projectId: "project-1",
  projectName: "Website refresh",
  number: 5,
  displayId: "REQ-5",
  title: "Export invoices",
  description: null,
  status: "new",
  createdById: "guest-1",
  createdByName: "Ada Guest",
  requesterName: null,
  requesterEmail: null,
  sourceType: "web",
  sourceId: null,
  externalReference: null,
  confirmedAt: null,
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-02T10:00:00Z",
  taskCount: 0,
  completedTaskCount: 0,
} as IntakeRequestListItem;

const counts = { all: 3, waiting: 1, in_progress: 0, awaiting: 0, finished: 2 };

function page(overrides: Record<string, unknown> = {}) {
  return {
    items: [item],
    total: 3,
    counts,
    page: 1,
    pageSize: 20,
    totalPages: 1,
    ...overrides,
  };
}

function usePage(overrides: Record<string, unknown> = {}) {
  mockGetIntakeRequests.mockReturnValue({
    data: page(overrides),
    isLoading: false,
    isError: false,
    isPlaceholderData: false,
    refetch: vi.fn(),
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  permissions.canUpdateIntake = true;
  permissions.isCheckingPermissions = false;
  mockGetIntakeRequests.mockReset();
  mockGetProjects.mockReset();
  navigate.mockReset();
  mockGetProjects.mockReturnValue({
    data: [
      { id: "project-1", name: "Website refresh" },
      { id: "project-2", name: "Client portal" },
    ],
  });
  usePage();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function renderQueue(projectId?: string) {
  return render(
    <StaffIntakePage workspaceId="workspace-1" projectId={projectId} />,
  );
}

describe("StaffIntakePage", () => {
  it("shows the overview with finished work and the queue rows", () => {
    renderQueue("project-1");

    expect(screen.getByText("intake:portal.group.finished")).toBeTruthy();
    expect(screen.getByText("intake:staff.title")).toBeTruthy();
    expect(screen.getByText("Export invoices")).toBeTruthy();
    expect(screen.getByText("Ada Guest")).toBeTruthy();
    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({
        projectId: "project-1",
        group: "all",
        q: undefined,
        page: 1,
        limit: 20,
      }),
    );
  });

  it("searches after the typing pause, not on every keystroke", () => {
    renderQueue("project-1");
    const search = screen.getByLabelText("queue-search");

    fireEvent.change(search, { target: { value: "inv" } });
    act(() => vi.advanceTimersByTime(100));
    fireEvent.change(search, { target: { value: "invoice" } });
    act(() => vi.advanceTimersByTime(300));

    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({ q: "invoice", page: 1 }),
    );
    expect(
      mockGetIntakeRequests.mock.calls.some(
        ([args]) => (args as { q?: string }).q === "inv",
      ),
    ).toBe(false);
  });

  it("filters by the finished group and resets to page 1", () => {
    usePage({ totalPages: 3 });
    renderQueue("project-1");

    fireEvent.click(
      screen
        .getByText("intake:portal.group.finished")
        .closest("button") as HTMLElement,
    );

    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({ group: "finished", page: 1 }),
    );
  });

  it("says when a search matches nothing", () => {
    usePage({ items: [], total: 0 });
    renderQueue("project-1");

    fireEvent.change(screen.getByLabelText("queue-search"), {
      target: { value: "nothing" },
    });
    act(() => vi.advanceTimersByTime(300));

    expect(screen.getByText("intake:staff.noMatch")).toBeTruthy();
    expect(screen.queryByText("intake:list.empty")).toBeNull();
  });

  it("pages forward and back on the same filters", () => {
    mockGetIntakeRequests.mockImplementation((args: { page?: number }) => ({
      data: page({ page: args.page ?? 1, totalPages: 3 }),
      isLoading: false,
      isError: false,
      isPlaceholderData: false,
      refetch: vi.fn(),
    }));
    renderQueue("project-1");

    fireEvent.click(screen.getByText("intake:staff.next"));
    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 2, group: "all" }),
    );

    fireEvent.click(screen.getByText("intake:staff.previous"));
    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({ page: 1 }),
    );
  });

  it("narrows to a project only on the workspace-wide queue", () => {
    renderQueue();
    expect(screen.getAllByText("Website refresh").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText("pick-project"));
    expect(mockGetIntakeRequests).toHaveBeenLastCalledWith(
      expect.objectContaining({ projectId: "project-2", page: 1 }),
    );
  });

  it("shows no queue and no toolbar when the workspace has no requests", () => {
    usePage({
      items: [],
      total: 0,
      counts: { all: 0, waiting: 0, in_progress: 0, awaiting: 0, finished: 0 },
    });
    renderQueue("project-1");

    expect(screen.getByText("intake:list.empty")).toBeTruthy();
    expect(screen.queryByLabelText("queue-search")).toBeNull();
  });

  it("marks the queue read-only for a viewer", () => {
    permissions.canUpdateIntake = false;
    renderQueue("project-1");

    expect(screen.getByText("intake:staff.readOnly")).toBeTruthy();
  });

  it("has no read-only note for staff who may act", () => {
    renderQueue("project-1");

    expect(screen.queryByText("intake:staff.readOnly")).toBeNull();
  });

  it("waits for the capability check before claiming read-only", () => {
    permissions.canUpdateIntake = false;
    permissions.isCheckingPermissions = true;
    renderQueue("project-1");

    expect(screen.queryByText("intake:staff.readOnly")).toBeNull();
  });
});
