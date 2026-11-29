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
  it("keeps the whole title, the status and the update time in the stacked row", () => {
    render(<IntakeRequestList items={[item]} onRowClick={() => {}} />);

    expect(screen.getByText(title).className).not.toContain("truncate");

    const row = screen.getByRole("button");
    expect(row.textContent).toContain("intake:status.triaged");
    expect(row.textContent).toContain("yesterday");
    expect(row.textContent).toContain("intake:list.columns.project");
    expect(row.className).toContain("touch-hitbox");
    expect(row.className).toContain("relative");
    expect(row.className).toContain("min-h-11");
    expect(row.className).toContain("@min-[860px]:flex-nowrap");
    expect(
      row.parentElement?.parentElement?.parentElement?.className,
    ).toContain("@container");
  });
});
