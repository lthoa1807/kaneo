import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import type { ProjectFieldDefinition } from "@/components/project-fields/types";
import { ProjectFieldDialog } from "./project-field-dialog";

const m = vi.hoisted(() => ({
  createField: vi.fn(),
  updateField: vi.fn(),
}));

vi.mock("@/lib/i18n", () => ({ i18n: { t: (key: string) => key } }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/toast", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/hooks/mutations/project-field/use-create-project-field", () => ({
  default: () => ({ mutateAsync: m.createField, isPending: false }),
}));
vi.mock("@/hooks/mutations/project-field/use-update-project-field", () => ({
  default: () => ({ mutateAsync: m.updateField, isPending: false }),
}));

const existing: ProjectFieldDefinition = {
  id: "field-1",
  workspaceId: "workspace-1",
  name: "CONTRACT_NUMBER",
  label: "Số hợp đồng",
  description: null,
  type: "text",
  required: false,
  defaultValue: null,
  options: null,
  hiddenOptions: [],
  formula: null,
  position: 0,
  createdAt: "",
  updatedAt: "",
};

function renderDialog(field: ProjectFieldDefinition | null = null) {
  render(
    <ProjectFieldDialog
      open
      workspaceId="workspace-1"
      fields={field ? [field] : []}
      field={field}
      onClose={() => {}}
    />,
  );
  return within(screen.getByRole("dialog"));
}

function textbox(dialog: ReturnType<typeof within>, name: string) {
  return dialog.getByRole("textbox", {
    name: `settings:workspaceProjectFields.${name}`,
  });
}

describe("ProjectFieldDialog display name", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    m.createField.mockResolvedValue({});
    m.updateField.mockResolvedValue({});
    Object.defineProperty(Element.prototype, "getAnimations", {
      configurable: true,
      value: () => [],
    });
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("derives the key from the display name until the key is edited", async () => {
    const dialog = renderDialog();
    const label = textbox(dialog, "labelLabel");
    const key = textbox(dialog, "nameLabel");

    fireEvent.click(
      dialog.getByRole("button", {
        name: "settings:workspaceProjectFields.createField",
      }),
    );
    expect(
      dialog.getByText("settings:workspaceProjectFields.labelRequired"),
    ).toBeInTheDocument();

    fireEvent.change(label, { target: { value: "Số hợp đồng" } });
    expect(key).toHaveValue("SO_HOP_DONG");

    fireEvent.change(key, { target: { value: "CONTRACT" } });
    fireEvent.change(label, { target: { value: "Số hợp đồng mới" } });
    expect(key).toHaveValue("CONTRACT");

    fireEvent.click(
      dialog.getByRole("button", {
        name: "settings:workspaceProjectFields.createField",
      }),
    );
    await waitFor(() =>
      expect(m.createField).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "CONTRACT",
          label: "Số hợp đồng mới",
        }),
      ),
    );
  });

  it("never rewrites the key of an existing field", () => {
    const dialog = renderDialog(existing);
    const label = textbox(dialog, "labelLabel");
    expect(label).toHaveValue("Số hợp đồng");

    fireEvent.change(label, { target: { value: "Hợp đồng" } });
    expect(textbox(dialog, "nameLabel")).toHaveValue("CONTRACT_NUMBER");
  });
});
