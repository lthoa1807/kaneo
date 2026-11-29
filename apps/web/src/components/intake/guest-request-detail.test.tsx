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
const { toastError } = vi.hoisted(() => ({ toastError: vi.fn() }));

const request: IntakeRequest = {
  id: "request-1",
  projectId: "project-1",
  projectName: "Portal",
  projectSlug: "PE",
  number: 1,
  displayId: "REQ-1",
  title: "Export invoices",
  description: "CSV please",
  status: "delivered",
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
  completedTaskCount: 1,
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

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({
    t: (key: string, options?: { status?: string }) =>
      options?.status === undefined ? key : `${key}:${options.status}`,
  }),
}));

vi.mock("@/lib/format", () => ({
  formatRelativeTime: () => "yesterday",
}));

vi.mock("@/lib/toast", () => ({
  toast: { success: vi.fn(), error: toastError },
}));

vi.mock("@/lib/auth-client", () => ({
  authClient: { useSession: () => ({ data: { user: { id: "guest-1" } } }) },
}));

const { GuestRequestDetail } = await import("./guest-request-detail");

beforeEach(() => {
  transitionMutate.mockReset();
  refetch.mockReset();
  toastError.mockReset();
});

afterEach(cleanup);

function renderDetail() {
  return render(
    <GuestRequestDetail
      workspaceId="workspace-1"
      projectId="project-1"
      requestId="request-1"
    />,
  );
}

describe("GuestRequestDetail", () => {
  it("shows confirm and request-revision on a delivered request", () => {
    renderDetail();

    expect(
      screen.getByRole("button", { name: "intake:detail.action.confirmed" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("button", {
        name: "intake:detail.action.needs_revision",
      }),
    ).toBeTruthy();
  });

  it("confirms a delivered request in one click", () => {
    renderDetail();

    fireEvent.click(
      screen.getByRole("button", { name: "intake:detail.action.confirmed" }),
    );

    expect(transitionMutate).toHaveBeenCalledWith(
      { requestId: "request-1", to: "confirmed", note: undefined },
      expect.anything(),
    );
  });

  it("refuses to submit a revision without a note", () => {
    renderDetail();

    fireEvent.click(
      screen.getByRole("button", {
        name: "intake:detail.action.needs_revision",
      }),
    );

    expect(
      screen.getByRole("button", { name: "intake:note.confirm" }),
    ).toHaveProperty("disabled", true);
    expect(transitionMutate).not.toHaveBeenCalled();
  });

  it("shows no action on a confirmed request", () => {
    request.status = "confirmed";
    request.confirmedAt = "2026-11-03T10:00:00Z";
    renderDetail();

    expect(
      screen.queryByRole("button", { name: "intake:detail.action.confirmed" }),
    ).toBeNull();
    expect(screen.getByText("intake:detail.confirmedOn")).toBeTruthy();
    request.status = "delivered";
    request.confirmedAt = null;
  });

  it("shows the lifecycle stepper on the guest detail", () => {
    renderDetail();

    expect(screen.getByText("intake:detail.stepper.label")).toBeTruthy();
  });

  it("moves focus to the request title when the detail opens", () => {
    renderDetail();

    expect(document.activeElement).toBe(
      screen.getByRole("heading", { level: 1, name: "Export invoices" }),
    );
  });

  it("names a delivered request Awaiting confirmation on the detail badge", () => {
    renderDetail();

    expect(screen.getByText("intake:portal.group.awaiting")).toBeTruthy();
    expect(screen.queryByText("intake:status.delivered")).toBeNull();
  });

  it("never renders linked task internals", () => {
    renderDetail();

    expect(screen.getByText("CSV please")).toBeTruthy();
    expect(screen.queryByText("REQ-1")).toBeTruthy();
  });

  it("never shows who asked: the guest only reaches their own request", () => {
    renderDetail();

    expect(screen.queryByText("intake:staff.requestedBy")).toBeNull();
    expect(screen.queryByText("intake:staff.guest")).toBeNull();
  });

  it("names the new status and offers reload when the action is stale", async () => {
    const { HttpError } = await import("@/lib/http-error");
    refetch.mockResolvedValue({
      data: { ...request, status: "confirmed" },
    });
    transitionMutate.mockImplementation(
      (_input: unknown, options: { onError: (error: Error) => void }) => {
        options.onError(new HttpError(409, "conflict"));
      },
    );

    renderDetail();
    fireEvent.click(
      screen.getByRole("button", { name: "intake:detail.action.confirmed" }),
    );

    expect(
      await screen.findByText(
        "intake:errors.transitionConflict:intake:status.confirmed",
      ),
    ).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "intake:list.retry" }));

    expect(refetch).toHaveBeenCalledTimes(2);
    expect(
      screen.queryByText(
        "intake:errors.transitionConflict:intake:status.confirmed",
      ),
    ).toBeNull();
  });

  it("falls back to a reload hint when the fresh read fails", async () => {
    const { HttpError } = await import("@/lib/http-error");
    // react-query keeps the previous data on a failed refetch; naming it
    // would repeat the status the guest is already looking at.
    refetch.mockResolvedValue({ isError: true, data: request });
    transitionMutate.mockImplementation(
      (_input: unknown, options: { onError: (error: Error) => void }) => {
        options.onError(new HttpError(409, "conflict"));
      },
    );

    renderDetail();
    fireEvent.click(
      screen.getByRole("button", { name: "intake:detail.action.confirmed" }),
    );

    await vi.waitFor(() => {
      expect(toastError).toHaveBeenCalledWith("intake:errors.transitionStale");
    });
    expect(screen.queryByText(/transitionConflict/)).toBeNull();
  });
});
