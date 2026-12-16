import type { WebPluginDefinition } from "@kaneo/plugin-sdk/web";
import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";
import { PluginsContext } from "@/lib/plugins/runtime/plugins-context";
import { toRuntimePlugins } from "@/lib/plugins/runtime/select-contributions";
import { useUserPreferencesStore } from "@/store/user-preferences";
import type { InstalledPlugin } from "@/types/plugin";
import { EffectsAttribute } from "./effects-attribute";

const preview = {
  light: {
    background: "#fff",
    card: "#fff",
    text: "#222",
    accent: "#eee",
    primary: "#c33",
  },
  dark: {
    background: "#111",
    card: "#181818",
    text: "#fafafa",
    accent: "#222",
    primary: "#ef5350",
  },
};

const definition: WebPluginDefinition = {
  kind: "kaneo-web",
  apiVersion: 1,
  effects: [{ id: "christmas", title: "Christmas", preview }],
};

function installed(enabled: boolean): InstalledPlugin {
  return {
    id: "christmas",
    name: "Christmas",
    packageName: "kaneo-plugin-christmas",
    version: "1.0.0",
    description: null,
    official: false,
    settings: {},
    web: { entry: "/plugins/christmas/assets/index.js?v=1.0.0", styles: null },
    workspace: { enabled, settings: {}, configuredSecrets: [] },
  };
}

function renderAttribute({
  enabled = true,
  loaded = true,
}: { enabled?: boolean; loaded?: boolean } = {}) {
  const plugins = toRuntimePlugins([installed(enabled)], "ws-1", {
    "christmas@1.0.0": loaded
      ? { status: "loaded", definition }
      : { status: "failed", error: new Error("boom") },
  });

  return render(
    <PluginsContext.Provider
      value={{ workspaceId: "ws-1", plugins, isPending: false }}
    >
      <EffectsAttribute />
    </PluginsContext.Provider>,
  );
}

const attribute = () => document.documentElement.dataset.effects;

// The effect runs in useEffect; let it (and a late writer) run before asserting absence.
const flushEffects = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("EffectsAttribute", () => {
  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.effects;
    useUserPreferencesStore.setState({ effects: "auto" });
  });

  it("marks the document while a pack is active", async () => {
    renderAttribute();

    await waitFor(() => expect(attribute()).toBe("plugin:christmas:christmas"));
  });

  it("marks nothing when the preference is off", async () => {
    useUserPreferencesStore.setState({ effects: "off" });
    renderAttribute();

    await flushEffects();
    expect(attribute()).toBeUndefined();
  });

  it("marks nothing when the workspace disabled the plugin", async () => {
    renderAttribute({ enabled: false });

    await flushEffects();
    expect(attribute()).toBeUndefined();
  });

  it("marks nothing when the plugin failed to load", async () => {
    renderAttribute({ loaded: false });

    await flushEffects();
    expect(attribute()).toBeUndefined();
  });

  it("removes the marker when the preference turns off", async () => {
    renderAttribute();
    await waitFor(() => expect(attribute()).toBe("plugin:christmas:christmas"));

    useUserPreferencesStore.setState({ effects: "off" });

    await waitFor(() => expect(attribute()).toBeUndefined());
  });

  it("removes the marker on unmount", async () => {
    const { unmount } = renderAttribute();
    await waitFor(() => expect(attribute()).toBe("plugin:christmas:christmas"));

    unmount();

    expect(attribute()).toBeUndefined();
  });
});
