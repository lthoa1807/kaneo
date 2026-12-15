import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { loadConfiguredPlugins } from "../../../apps/api/src/plugin-host/config/load-configured-plugins";
import { clearLoadedPlugins } from "../../../apps/api/src/plugin-host/registry";

afterEach(() => {
  clearLoadedPlugins();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("built-in plugins", () => {
  it("loads Gantt on and Christmas off through the plugin loader", async () => {
    vi.stubEnv("DISABLE_PLUGINS", "");
    vi.stubEnv("KANEO_CONFIG", "");
    vi.spyOn(console, "log").mockImplementation(() => {});

    const loaded = await loadConfiguredPlugins();
    expect(
      loaded.map(({ id, packageName, official, defaultEnabled, web }) => ({
        id,
        packageName,
        official,
        defaultEnabled,
        hasWebEntry: typeof web?.entry === "string",
      })),
    ).toEqual([
      {
        id: "gantt",
        packageName: "@kaneo/gantt",
        official: true,
        defaultEnabled: true,
        hasWebEntry: true,
      },
      {
        id: "christmas",
        packageName: "@kaneo/christmas",
        official: true,
        defaultEnabled: false,
        hasWebEntry: true,
      },
    ]);
  });
});
