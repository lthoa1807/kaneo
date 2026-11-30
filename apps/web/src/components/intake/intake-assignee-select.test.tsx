import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import { HttpError } from "@/lib/http-error";

const mutate = vi.fn();
const members = [
  { id: "member-1", name: "Sam Rivera" },
  { id: "member-2", name: "Mina Okafor" },
];
let role = "member";
let sessionUserId = "member-1";
let isPending = false;
let assignee: { id: string; name: string } | null = null;
let error: unknown = null;

vi.mock("@/lib/auth-client", () => ({
  authClient: {
    useSession: () => ({ data: { user: { id: sessionUserId } } }),
  },
}));

vi.mock("@/hooks/queries/workspace-users/use-get-project-members", () => ({
  default: () => ({ data: members }),
}));

vi.mock("@/hooks/use-workspace-permission", () => ({
  useWorkspacePermission: () => ({ role }),
}));

vi.mock("@/hooks/mutations/intake/use-assign-intake-request", () => ({
  useAssignIntakeRequest: () => ({
    mutate: (
      input: unknown,
      options?: { onError?: (mutationError: unknown) => void },
    ) => {
      mutate(input);
      if (error) options?.onError?.(error);
    },
    isPending,
  }),
}));

// Radix's portal needs layout APIs jsdom lacks; the native select keeps the
// component's option filtering and change handler under test.
vi.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    disabled,
    children,
  }: {
    value: string;
    onValueChange: (next: string) => void;
    disabled?: boolean;
    children: React.ReactNode;
  }) => (
    <select
      aria-label="assignee-select"
      value={value}
      disabled={disabled}
      onChange={(event) => onValueChange(event.target.value)}
    >
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }: { children: React.ReactNode }) => children,
  SelectItem: ({
    value,
    disabled,
    children,
  }: {
    value: string;
    disabled?: boolean;
    children: React.ReactNode;
  }) => (
    <option value={value} disabled={disabled}>
      {children}
    </option>
  ),
}));

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

const { IntakeAssigneeSelect } = await import("./intake-assignee-select");

afterEach(cleanup);

beforeEach(() => {
  mutate.mockReset();
  role = "member";
  sessionUserId = "member-1";
  isPending = false;
  assignee = null;
  error = null;
});

function renderSelect() {
  return render(
    <IntakeAssigneeSelect
      workspaceId="workspace-1"
      projectId="project-1"
      requestId="request-1"
      assignee={assignee}
    />,
  );
}

describe("IntakeAssigneeSelect", () => {
  it("lets a member take the request themselves", () => {
    renderSelect();

    const select = screen.getByLabelText(
      "assignee-select",
    ) as HTMLSelectElement;
    expect(
      Array.from(select.options).map((option) => option.textContent),
    ).toEqual(["intake:staff.unassigned", "Sam Rivera"]);

    fireEvent.change(select, { target: { value: "member-1" } });
    expect(mutate).toHaveBeenCalledWith({
      requestId: "request-1",
      assigneeId: "member-1",
    });
  });

  it("offers every project member to an owner and assigns them", () => {
    role = "owner";
    renderSelect();

    const select = screen.getByLabelText(
      "assignee-select",
    ) as HTMLSelectElement;
    expect(
      Array.from(select.options).map((option) => option.textContent),
    ).toEqual(["intake:staff.unassigned", "Sam Rivera", "Mina Okafor"]);

    fireEvent.change(select, { target: { value: "member-2" } });
    expect(mutate).toHaveBeenCalledWith({
      requestId: "request-1",
      assigneeId: "member-2",
    });
  });

  it("clears the assignee by sending null", () => {
    role = "owner";
    assignee = { id: "member-2", name: "Mina Okafor" };
    renderSelect();

    fireEvent.change(screen.getByLabelText("assignee-select"), {
      target: { value: "unassigned" },
    });
    expect(mutate).toHaveBeenCalledWith({
      requestId: "request-1",
      assigneeId: null,
    });
  });

  it("keeps a member from clearing someone else's name", () => {
    assignee = { id: "member-2", name: "Mina Okafor" };
    renderSelect();

    const unassigned = screen.getByRole("option", {
      name: "intake:staff.unassigned",
    }) as HTMLOptionElement;
    expect(unassigned.disabled).toBe(true);
  });

  it("shows the permission reason when the API refuses the change", () => {
    role = "owner";
    error = new HttpError(403, "Members can only assign themselves");
    renderSelect();

    fireEvent.change(screen.getByLabelText("assignee-select"), {
      target: { value: "member-2" },
    });

    expect(screen.getByRole("alert").textContent).toBe(
      "intake:staff.assigneeNotAllowed",
    );
  });

  it("shows a generic message for any other failure", () => {
    role = "owner";
    error = new Error("network");
    renderSelect();

    fireEvent.change(screen.getByLabelText("assignee-select"), {
      target: { value: "member-2" },
    });

    expect(screen.getByRole("alert").textContent).toBe(
      "intake:staff.assigneeFailed",
    );
  });

  it("is disabled while the change is saving", () => {
    isPending = true;
    renderSelect();

    expect(
      (screen.getByLabelText("assignee-select") as HTMLSelectElement).disabled,
    ).toBe(true);
  });
});
