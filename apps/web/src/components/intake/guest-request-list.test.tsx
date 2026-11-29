import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import type { IntakeRequestListItem } from "@/types/intake";

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/format", () => ({
  formatRelativeTime: () => "3 days ago",
}));

const { GuestRequestList } = await import("./guest-request-list");

afterEach(cleanup);

const longTitle =
  "Broken footer link on the marketing page that points to an old pricing table";

const item: IntakeRequestListItem = {
  id: "request-1",
  projectId: "project-1",
  projectName: "Website refresh",
  number: 5,
  displayId: "REQ-5",
  title: longTitle,
  description: null,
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
  taskCount: 0,
  completedTaskCount: 0,
} as IntakeRequestListItem;

function renderList(showProject = true) {
  render(
    <GuestRequestList
      items={[item]}
      showProject={showProject}
      onRowClick={() => {}}
    />,
  );
}

describe("GuestRequestList", () => {
  it("keeps the whole title and names each stacked value", () => {
    renderList();

    const title = screen.getByText(longTitle);
    expect(title.className).not.toContain("truncate");

    const row = screen.getByRole("button");
    expect(row.textContent).toContain("intake:portal.group.awaiting");
    expect(row.textContent).toContain("3 days ago");
    expect(row.textContent).toContain("intake:list.columns.received");
    expect(row.textContent).toContain("intake:list.columns.project");
    expect(row.className).toContain("touch-hitbox");
    expect(row.className).toContain("relative");
    expect(row.className).toContain("min-h-11");
  });

  it("stacks inside its own container and switches to columns at 860px", () => {
    renderList();

    const row = screen.getByRole("button");
    expect(row.className).toContain("@min-[860px]:grid");
    expect(row.className).toContain("@min-[860px]:grid-cols-");
    expect(
      row.parentElement?.parentElement?.parentElement?.className,
    ).toContain("@container");

    const header = screen.getByText("intake:list.columns.id").parentElement;
    expect(header?.className).toContain("hidden");
    expect(header?.className).toContain("@min-[860px]:grid");
  });
});
