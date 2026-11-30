import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import type { IntakeRequestListItem } from "@/types/intake";

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/format", () => ({
  formatRelativeTime: () => "yesterday",
}));

const { IntakeRequestList } = await import("./intake-request-list");

afterEach(cleanup);

const title =
  "Broken footer link on the marketing page that points to an old pricing table";

const item: IntakeRequestListItem = {
  id: "request-1",
  projectId: "project-1",
  projectName: "Website refresh",
  number: 5,
  displayId: "REQ-5",
  title,
  description: null,
  status: "triaged",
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
  taskCount: 0,
  completedTaskCount: 0,
} as IntakeRequestListItem;

describe("IntakeRequestList", () => {
  it("keeps the whole title, the requester, the status and the update time in the stacked row", () => {
    render(<IntakeRequestList items={[item]} onRowClick={() => {}} />);

    expect(screen.getByText(title).className).not.toContain("truncate");
    expect(screen.getByText("REQ-5")).toBeTruthy();

    const row = screen.getByRole("button");
    expect(row.textContent).toContain("Guest");
    expect(row.textContent).toContain("intake:status.triaged");
    expect(row.textContent).toContain("yesterday");
    expect(row.textContent).toContain("intake:list.columns.project");
    expect(row.textContent).toContain("intake:list.columns.updated");
    expect(row.textContent).toContain("intake:staff.unassigned");
    expect(row.textContent).toContain("intake:staff.assignee");
    expect(row.className).toContain("touch-hitbox");
    expect(row.className).toContain("min-h-11");
    expect(row.className).toContain("@min-[860px]:grid");
    expect(
      row.parentElement?.parentElement?.parentElement?.className,
    ).toContain("@container");
  });

  it("heads every rendered column, in row order", () => {
    render(<IntakeRequestList items={[item]} onRowClick={() => {}} />);

    const headers = ["request", "project", "updated", "status"].map(
      (column) => screen.getAllByText(`intake:list.columns.${column}`).length,
    );
    expect(headers).toEqual([1, 2, 2, 1]);
    expect(screen.getAllByText("intake:staff.assignee")).toHaveLength(2);
  });

  it("names the assignee, and Unassigned when nobody has it", () => {
    render(
      <IntakeRequestList
        items={[
          { ...item, assignee: { id: "member-1", name: "Sam Rivera" } },
          { ...item, id: "request-2", assignee: null },
        ]}
        onRowClick={() => {}}
      />,
    );

    expect(screen.getByText("Sam Rivera")).toBeTruthy();
    expect(
      screen.getAllByText("intake:staff.unassigned").length,
    ).toBeGreaterThan(0);
  });

  it("swaps the requester name for the linked-task progress", () => {
    render(
      <IntakeRequestList
        items={[{ ...item, taskCount: 2, completedTaskCount: 1 }]}
        onRowClick={() => {}}
      />,
    );

    expect(screen.getByText("intake:staff.requestedWithProgress")).toBeTruthy();
    expect(screen.queryByText("Guest")).toBeNull();
  });

  it("states that nothing matched instead of rendering an empty list", () => {
    render(
      <IntakeRequestList
        items={[]}
        emptyLabel="intake:staff.noMatch"
        onRowClick={() => {}}
      />,
    );

    expect(screen.getByText("intake:staff.noMatch")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
