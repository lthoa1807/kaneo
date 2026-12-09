import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { expect, it, vi } from "vite-plus/test";
import unarchiveProject from "@/fetchers/project/unarchive-project";
import useUnarchiveProject from "./use-unarchive-project";

vi.mock("@/fetchers/project/unarchive-project", () => ({ default: vi.fn() }));

it("invalidates the project list, the project board, and assigned work in the workspace", async () => {
  vi.mocked(unarchiveProject).mockImplementation(async () =>
    Object.assign({} as Awaited<ReturnType<typeof unarchiveProject>>, {
      id: "project",
      workspaceId: "workspace",
    }),
  );
  const client = new QueryClient();
  const keys = [
    ["projects"],
    ["tasks", "project"],
    ["assigned-tasks", "workspace", { countOnly: false }],
    ["assigned-tasks", "workspace", { countOnly: true }],
    ["assigned-tasks", "other-workspace", { countOnly: true }],
  ];
  for (const key of keys) client.setQueryData(key, []);
  const { result, unmount } = renderHook(useUnarchiveProject, {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });

  await act(() => result.current.mutateAsync({ id: "project" }));
  expect(keys.map((key) => client.getQueryState(key)?.isInvalidated)).toEqual([
    true,
    true,
    true,
    true,
    false,
  ]);
  unmount();
  client.clear();
});
