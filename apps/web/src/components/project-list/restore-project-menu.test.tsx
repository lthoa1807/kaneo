import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { RestoreProjectMenu } from "./restore-project-menu";

const m = vi.hoisted(() => ({
  unarchiveProject: vi.fn(),
  success: vi.fn(),
  error: vi.fn(),
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock("@/hooks/mutations/project/use-unarchive-project", () => ({
  default: () => ({ mutateAsync: m.unarchiveProject, isPending: false }),
}));
vi.mock("@/lib/toast", () => ({
  toast: { success: m.success, error: m.error },
}));

function renderMenu(onParentClick = vi.fn()) {
  // Spread so the a11y lint does not treat this test stand-in as a control.
  const row = { onClick: onParentClick };
  render(
    <div {...row}>
      <RestoreProjectMenu projectId="p1" projectName="Website" />
    </div>,
  );
  return onParentClick;
}

async function openRestoreDialog() {
  fireEvent.click(
    screen.getByRole("button", { name: "tasks:bulk.moreActions" }),
  );
  fireEvent.click(
    await screen.findByRole("menuitem", {
      name: "settings:projectGeneral.restoreProject",
    }),
  );
  return screen.findByRole("alertdialog");
}

describe("RestoreProjectMenu", () => {
  afterEach(cleanup);

  beforeEach(() => {
    vi.clearAllMocks();
    m.unarchiveProject.mockResolvedValue(undefined);
    Object.defineProperty(Element.prototype, "getAnimations", {
      configurable: true,
      value: () => [],
    });
  });

  it("restores only after the confirmation", async () => {
    renderMenu();
    const dialog = await openRestoreDialog();

    expect(m.unarchiveProject).not.toHaveBeenCalled();
    expect(dialog).toHaveAccessibleDescription(
      "settings:projectGeneral.restoreModalDescription",
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.restoreModalConfirm",
      }),
    );

    expect(m.unarchiveProject).toHaveBeenCalledWith({ id: "p1" });
    await vi.waitFor(() =>
      expect(m.success).toHaveBeenCalledWith(
        "settings:projectGeneral.toastRestored",
        { icon: expect.anything() },
      ),
    );
  });

  it("shows the server message when the restore fails", async () => {
    m.unarchiveProject.mockRejectedValue(
      new Error('This workspace already has a project using the key "WEB"'),
    );
    renderMenu();
    await openRestoreDialog();

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.restoreModalConfirm",
      }),
    );

    await vi.waitFor(() =>
      expect(m.error).toHaveBeenCalledWith(
        'This workspace already has a project using the key "WEB"',
      ),
    );
    expect(m.success).not.toHaveBeenCalled();
  });

  it("keeps every click away from the row that opens the board", async () => {
    const onParentClick = renderMenu();
    await openRestoreDialog();
    expect(onParentClick).not.toHaveBeenCalled();

    fireEvent.click(
      screen.getByRole("button", {
        name: "settings:projectGeneral.restoreModalConfirm",
      }),
    );

    await vi.waitFor(() => expect(m.unarchiveProject).toHaveBeenCalled());
    expect(onParentClick).not.toHaveBeenCalled();
  });
});
