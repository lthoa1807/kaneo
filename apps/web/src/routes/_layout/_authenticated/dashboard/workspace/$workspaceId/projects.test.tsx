import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { Route } from "./projects";

const m = vi.hoisted(() => ({
  search: {} as Record<string, unknown>,
  navigate: vi.fn(),
  useGetProjects: vi.fn(),
  sortableRow: vi.fn(),
  projects: [] as {
    id: string;
    name: string;
    icon: string;
    archivedAt?: string | null;
    statistics: {
      totalTasks: number;
      completedTasks: number;
      completionPercentage: number;
      dueDate: string | null;
    };
  }[],
  canCreate: true,
  canUpdate: true,
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/format", () => ({
  formatDateMedium: (value: string) => value,
}));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({
    options,
    useParams: () => ({ workspaceId: "workspace" }),
    useSearch: () => m.search,
  }),
  useNavigate: () => m.navigate,
  Link: ({ children, ...props }: { children?: ReactNode }) => (
    <a {...props}>{children}</a>
  ),
}));
vi.mock("@dnd-kit/core", () => ({
  DndContext: ({ children }: { children?: ReactNode }) => <>{children}</>,
  closestCenter: vi.fn(),
  MouseSensor: vi.fn(),
  TouchSensor: vi.fn(),
  useSensor: vi.fn(),
  useSensors: () => [],
}));
vi.mock("@dnd-kit/modifiers", () => ({
  restrictToParentElement: vi.fn(),
  restrictToVerticalAxis: vi.fn(),
}));
vi.mock("@dnd-kit/sortable", () => ({
  arrayMove: (items: unknown[]) => items,
  SortableContext: ({ children }: { children?: ReactNode }) => <>{children}</>,
  verticalListSortingStrategy: vi.fn(),
}));
vi.mock("@/components/project-list/sortable-project-row", () => ({
  SortableProjectRow: m.sortableRow,
}));
// The menu owns its mutation, dialog and toast; it is tested separately.
vi.mock("@/components/project-list/restore-project-menu", () => ({
  RestoreProjectMenu: ({ projectId }: { projectId: string }) => (
    <button type="button">restore {projectId}</button>
  ),
}));
vi.mock("@/components/project-table/project-fields-table", () => ({
  ProjectFieldsTable: () => <div>fields table</div>,
}));
vi.mock("@/components/project-table/projects-view-switch", () => ({
  ProjectsViewSwitch: ({
    onChange,
  }: {
    onChange: (view: "overview" | "fields") => void;
  }) => (
    <button type="button" onClick={() => onChange("fields")}>
      switch fields
    </button>
  ),
}));
vi.mock("@/components/common/workspace-layout", () => ({
  default: ({
    headerActions,
    children,
  }: {
    headerActions?: ReactNode;
    children?: ReactNode;
  }) => (
    <div>
      {headerActions}
      {children}
    </div>
  ),
}));
vi.mock("@/components/page-title", () => ({ default: () => null }));
vi.mock("@/components/billing/trial-expired-callout", () => ({
  TrialExpiredCallout: () => null,
}));
vi.mock("@/components/shared/modals/create-project-modal", () => ({
  default: () => null,
}));
vi.mock("@/hooks/queries/project/use-get-projects", () => ({
  default: m.useGetProjects,
}));
vi.mock("@/hooks/mutations/project/use-reorder-projects", () => ({
  default: () => vi.fn(),
}));
vi.mock("@/hooks/queries/project-field/use-project-fields", () => ({
  default: () => ({ data: [] }),
}));
vi.mock("@/hooks/use-workspace-permission", () => ({
  useWorkspacePermission: () => ({
    canCreateProjects: () => m.canCreate,
    canUpdateProjects: () => m.canUpdate,
  }),
}));
vi.mock("@/hooks/use-can-import", () => ({
  useCanImport: () => ({ canImport: false }),
}));
vi.mock("@/lib/shortcuts/use-shortcut", () => ({ useShortcut: vi.fn() }));

const RouteComponent = (
  Route as unknown as {
    options: { component: () => ReactNode };
  }
).options.component;

beforeEach(() => {
  m.search = {};
  m.canCreate = true;
  m.canUpdate = true;
  m.projects = [];
  m.useGetProjects.mockImplementation(() => ({
    data: m.projects,
    isLoading: false,
  }));
  m.sortableRow.mockImplementation(({ children }: { children?: ReactNode }) => (
    <tr>{children}</tr>
  ));
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("projects route views", () => {
  it("shows the fields table from the URL and hides the overview", () => {
    m.search = { view: "fields" };
    render(<RouteComponent />);
    expect(screen.getByText("fields table")).toBeTruthy();
    expect(screen.queryByText("workspace:projects.emptyTitle")).toBeNull();
  });

  it("switches to the fields view", () => {
    render(<RouteComponent />);
    fireEvent.click(screen.getByText("switch fields"));
    const updater = m.navigate.mock.calls[0]?.[0]?.search as (
      previous: Record<string, unknown>,
    ) => Record<string, unknown>;
    expect(updater({ filters: "keep" })).toEqual({
      filters: "keep",
      view: "fields",
    });
  });

  it("lists projects in the overview", () => {
    m.projects = [
      {
        id: "project",
        name: "Alpha",
        icon: "Layout",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    expect(screen.getByText("Alpha")).toBeTruthy();
  });

  it("defaults to excluding archived projects", () => {
    render(<RouteComponent />);
    expect(m.useGetProjects).toHaveBeenCalledWith(
      expect.objectContaining({ includeArchived: false }),
    );
  });

  it("passes includeArchived from the URL to the projects query", () => {
    m.search = { includeArchived: true };
    render(<RouteComponent />);
    expect(m.useGetProjects).toHaveBeenCalledWith(
      expect.objectContaining({ includeArchived: true }),
    );
  });

  it("toggles includeArchived in the URL", () => {
    render(<RouteComponent />);
    fireEvent.click(screen.getByRole("checkbox"));
    const updater = m.navigate.mock.calls[0]?.[0]?.search as (
      previous: Record<string, unknown>,
    ) => Record<string, unknown>;
    expect(updater({})).toEqual({ includeArchived: true });
  });

  it("clears includeArchived when the toggle is switched off", () => {
    m.search = { includeArchived: true };
    render(<RouteComponent />);
    fireEvent.click(screen.getByRole("checkbox"));
    const updater = m.navigate.mock.calls[0]?.[0]?.search as (
      previous: Record<string, unknown>,
    ) => Record<string, unknown>;
    expect(updater({ includeArchived: true })).toEqual({});
  });

  it("marks archived rows with the archived badge", () => {
    m.projects = [
      {
        id: "active",
        name: "Alpha",
        icon: "Layout",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
      {
        id: "archived",
        name: "Beta",
        icon: "Layout",
        archivedAt: "2026-12-01T00:00:00.000Z",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    expect(screen.getByText("Alpha")).toBeTruthy();
    expect(screen.getByText("workspace:projects.table.archived")).toBeTruthy();
  });

  it("offers restore on archived rows only", () => {
    m.projects = [
      {
        id: "active",
        name: "Alpha",
        icon: "Layout",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
      {
        id: "archived",
        name: "Beta",
        icon: "Layout",
        archivedAt: "2026-12-01T00:00:00.000Z",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    expect(screen.getByText("restore archived")).toBeTruthy();
    expect(screen.queryByText("restore active")).toBeNull();
  });

  it("hides restore without project update permission", () => {
    m.canUpdate = false;
    m.projects = [
      {
        id: "archived",
        name: "Beta",
        icon: "Layout",
        archivedAt: "2026-12-01T00:00:00.000Z",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    expect(screen.queryByText("restore archived")).toBeNull();
  });

  it("disables reordering while archived rows are shown", () => {
    m.search = { includeArchived: true };
    m.projects = [
      {
        id: "project",
        name: "Alpha",
        icon: "Layout",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    const rowProps = m.sortableRow.mock.calls[0]?.[0] as {
      canReorder: boolean;
    };
    expect(rowProps.canReorder).toBe(false);
  });

  it("keeps reordering enabled for the active list", () => {
    m.projects = [
      {
        id: "project",
        name: "Alpha",
        icon: "Layout",
        statistics: {
          totalTasks: 1,
          completedTasks: 1,
          completionPercentage: 100,
          dueDate: null,
        },
      },
    ];
    render(<RouteComponent />);
    const rowProps = m.sortableRow.mock.calls[0]?.[0] as {
      canReorder: boolean;
    };
    expect(rowProps.canReorder).toBe(true);
  });
});
