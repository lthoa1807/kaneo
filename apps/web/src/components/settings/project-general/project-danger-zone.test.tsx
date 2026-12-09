import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import type { ProjectWithTasks } from "@/types/project";
import { ProjectDangerZone } from "./project-danger-zone";

const m = vi.hoisted(() => ({
  deleteProject: vi.fn(),
  archiveProject: vi.fn(),
  unarchiveProject: vi.fn(),
  navigate: vi.fn(),
  invalidate: vi.fn(),
  success: vi.fn(),
  error: vi.fn(),
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => m.navigate,
}));
vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: m.invalidate }),
}));
vi.mock("@/hooks/mutations/project/use-delete-project", () => ({
  default: () => ({ mutateAsync: m.deleteProject, isPending: false }),
}));
vi.mock("@/hooks/mutations/project/use-archive-project", () => ({
  default: () => ({ mutateAsync: m.archiveProject, isPending: false }),
}));
vi.mock("@/hooks/mutations/project/use-unarchive-project", () => ({
  default: () => ({ mutateAsync: m.unarchiveProject, isPending: false }),
}));
vi.mock("@/lib/toast", () => ({
  toast: { success: m.success, error: m.error },
}));

const project = { id: "p1", name: "Website" } as ProjectWithTasks;

describe("ProjectDangerZone", () => {
  afterEach(cleanup);

  beforeEach(() => {
    vi.clearAllMocks();
    m.deleteProject.mockResolvedValue(undefined);
    m.archiveProject.mockResolvedValue(undefined);
    m.unarchiveProject.mockResolvedValue(undefined);
    Object.defineProperty(Element.prototype, "getAnimations", {
      configurable: true,
      value: () => [],
    });
  });

  it("asks before deleting and deletes on confirm", async () => {
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.deleteProject",
      }),
    );
    expect(m.deleteProject).not.toHaveBeenCalled();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "settings:projectGeneral.deleteModalConfirm",
      }),
    );

    await waitFor(() =>
      expect(m.deleteProject).toHaveBeenCalledWith({ id: "p1" }),
    );
    await waitFor(() =>
      expect(m.navigate).toHaveBeenCalledWith({
        to: "/dashboard/workspace/$workspaceId",
        params: { workspaceId: "w1" },
      }),
    );
  });

  it("keeps the delete button disabled while the store holds another project", () => {
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject={false}
        workspaceId="w1"
        canArchive
        canDelete
      />,
    );

    expect(
      screen.getByRole("button", {
        name: "settings:projectGeneral.deleteProject",
      }),
    ).toBeDisabled();
  });

  it("shows the error and does not navigate when deleting fails", async () => {
    m.deleteProject.mockRejectedValue(new Error("Nope"));
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.deleteProject",
      }),
    );
    fireEvent.click(
      await screen.findByRole("button", {
        name: "settings:projectGeneral.deleteModalConfirm",
      }),
    );

    await waitFor(() => expect(m.error).toHaveBeenCalledWith("Nope"));
    expect(m.navigate).not.toHaveBeenCalled();
  });

  it("asks before archiving and archives on confirm", async () => {
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.archiveProject",
      }),
    );
    expect(m.archiveProject).not.toHaveBeenCalled();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "settings:projectGeneral.archiveModalConfirm",
      }),
    );

    await waitFor(() =>
      expect(m.archiveProject).toHaveBeenCalledWith({ id: "p1" }),
    );
    await waitFor(() => expect(m.navigate).toHaveBeenCalled());
  });

  it("shows only the actions the user is allowed to run", () => {
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete={false}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: "settings:projectGeneral.archiveProject",
      }),
    ).toBeEnabled();
    expect(
      screen.queryByRole("button", {
        name: "settings:projectGeneral.deleteProject",
      }),
    ).toBeNull();
  });

  it("does not offer restore while the project is active", () => {
    render(
      <ProjectDangerZone
        project={project}
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete={false}
      />,
    );

    expect(
      screen.getByRole("button", {
        name: "settings:projectGeneral.archiveProject",
      }),
    ).toBeEnabled();
    expect(
      screen.queryByRole("button", {
        name: "settings:projectGeneral.restoreProject",
      }),
    ).toBeNull();
  });

  it("asks before restoring an archived project and stays on the page", async () => {
    render(
      <ProjectDangerZone
        project={project}
        isArchived
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete={false}
      />,
    );

    expect(
      screen.queryByRole("button", {
        name: "settings:projectGeneral.archiveProject",
      }),
    ).toBeNull();

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.restoreProject",
      }),
    );
    expect(m.unarchiveProject).not.toHaveBeenCalled();

    fireEvent.click(
      await screen.findByRole("button", {
        name: "settings:projectGeneral.restoreModalConfirm",
      }),
    );

    await waitFor(() =>
      expect(m.unarchiveProject).toHaveBeenCalledWith({ id: "p1" }),
    );
    await waitFor(() => expect(m.success).toHaveBeenCalled());
    expect(m.navigate).not.toHaveBeenCalled();
  });

  it("shows the api error and does not navigate when restoring is refused", async () => {
    m.unarchiveProject.mockRejectedValue(
      new Error("Another project in the workspace uses this key"),
    );
    render(
      <ProjectDangerZone
        project={project}
        isArchived
        isCurrentProject
        workspaceId="w1"
        canArchive
        canDelete={false}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.restoreProject",
      }),
    );
    fireEvent.click(
      await screen.findByRole("button", {
        name: "settings:projectGeneral.restoreModalConfirm",
      }),
    );

    await waitFor(() =>
      expect(m.error).toHaveBeenCalledWith(
        "Another project in the workspace uses this key",
      ),
    );
    expect(m.navigate).not.toHaveBeenCalled();
  });
});
