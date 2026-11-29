import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";

const createMutate = vi.fn();
let createPending = false;

vi.mock("@/hooks/mutations/intake/use-create-intake-request", () => ({
  useCreateIntakeRequest: () => ({
    mutate: createMutate,
    isPending: createPending,
  }),
}));

vi.mock("@/hooks/queries/intake/use-get-intake-projects", () => ({
  default: () => ({ data: [] }),
}));

vi.mock("@/lib/toast", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

const { IntakeRequestFormModal } = await import("./intake-request-form-modal");

beforeEach(() => {
  createMutate.mockReset();
  createPending = false;
});

afterEach(cleanup);

function renderForm() {
  return render(
    <IntakeRequestFormModal
      workspaceId="workspace-1"
      projectId="project-1"
      open
      onOpenChange={vi.fn()}
    />,
  );
}

function titleInput() {
  return screen.getByLabelText("intake:form.titleLabel");
}

describe("IntakeRequestFormModal", () => {
  it("names the missing title on submit instead of disabling Send", () => {
    renderForm();
    const submit = screen.getByRole("button", { name: "intake:form.submit" });

    expect(submit).toHaveProperty("disabled", false);
    fireEvent.click(submit);

    expect(createMutate).not.toHaveBeenCalled();
    const error = screen.getByText("intake:form.titleRequired");
    expect(titleInput()).toHaveAttribute("aria-invalid", "true");
    expect(titleInput()).toHaveAttribute("aria-describedby", error.id);
    expect(document.activeElement).toBe(titleInput());

    fireEvent.change(titleInput(), { target: { value: "Fix the footer" } });

    expect(screen.queryByText("intake:form.titleRequired")).toBeNull();
    expect(titleInput()).not.toHaveAttribute("aria-invalid");
  });

  it("shows the pending label and blocks a second submit", () => {
    createPending = true;
    renderForm();

    const submit = screen.getByRole("button", {
      name: "intake:form.submitting",
    });

    expect(submit).toHaveProperty("disabled", true);
  });
});
