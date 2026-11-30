import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";

vi.mock("react-i18next", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-i18next")>()),
  useTranslation: () => ({ t: (key: string) => key }),
}));

const { IntakeSummary } = await import("./intake-summary");

afterEach(cleanup);

const counts = { all: 4, waiting: 1, in_progress: 0, awaiting: 1, finished: 2 };

const legendRows = (container: HTMLElement) =>
  [...container.querySelectorAll("ul > li")].map((row) => row.className);

describe("IntakeSummary", () => {
  it("loading skeleton reuses the legend list structure", () => {
    const { container: loading } = render(
      <IntakeSummary selected="all" onSelect={() => {}} />,
    );
    const { container: loaded } = render(
      <IntakeSummary counts={counts} selected="all" onSelect={() => {}} />,
    );

    // Same six rows (three groups, divider, finished, all), same column spans,
    // so the skeleton cannot drift from the summary it replaces.
    expect(legendRows(loading)).toEqual(legendRows(loaded));
  });
});
