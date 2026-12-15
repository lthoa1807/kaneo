import type { WebPluginDefinition } from "@kaneo/plugin-sdk/web";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { PluginsContext } from "@/lib/plugins/runtime/plugins-context";
import { toRuntimePlugins } from "@/lib/plugins/runtime/select-contributions";
import { useUserPreferencesStore } from "@/store/user-preferences";
import type { InstalledPlugin } from "@/types/plugin";
import { EffectsRow } from "./effects-row";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, options?: { state?: string }) =>
      options?.state ? `${key}:${options.state}` : key,
  }),
}));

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

function definition(): WebPluginDefinition {
  return {
    kind: "kaneo-web",
    apiVersion: 1,
    effects: [{ id: "christmas", title: "Christmas", preview }],
  };
}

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

function renderRow(enabled = true) {
  const plugins = toRuntimePlugins([installed(enabled)], "ws-1", {
    "christmas@1.0.0": { status: "loaded", definition: definition() },
  });

  return render(
    <PluginsContext.Provider
      value={{ workspaceId: "ws-1", plugins, isPending: false }}
    >
      <EffectsRow />
    </PluginsContext.Provider>,
  );
}

describe("EffectsRow", () => {
  afterEach(() => {
    cleanup();
    useUserPreferencesStore.setState({ effects: "auto", bannerVisible: true });
  });

  it("renders nothing while no pack is available", () => {
    const { container } = renderRow(false);

    expect(container).toBeEmptyDOMElement();
  });

  it("offers the three effects choices", () => {
    renderRow();

    expect(
      screen.getByRole("radio", {
        name: "settings:preferencesPage.effectsFollow",
      }),
    ).toBeChecked();
    expect(
      screen.getByRole("radio", { name: "settings:preferencesPage.effectsOn" }),
    ).not.toBeChecked();
    expect(
      screen.getByRole("radio", {
        name: "settings:preferencesPage.effectsOff",
      }),
    ).not.toBeChecked();
    expect(
      screen.getByText(
        "settings:preferencesPage.effectsCurrently:settings:preferencesPage.effectsOn",
      ),
    ).toBeInTheDocument();
  });

  it("persists the chosen effect without writing the DOM attribute", () => {
    renderRow();

    fireEvent.click(
      screen.getByRole("radio", { name: "settings:preferencesPage.effectsOn" }),
    );
    expect(useUserPreferencesStore.getState().effects).toBe("on");
    expect(useUserPreferencesStore.getState().palette).toBe("kaneo");

    fireEvent.click(
      screen.getByRole("radio", {
        name: "settings:preferencesPage.effectsOff",
      }),
    );
    expect(useUserPreferencesStore.getState().effects).toBe("off");
    expect(document.documentElement.dataset.effects).toBeUndefined();
  });

  it("disables the banner control with a reason when no effect is active", () => {
    useUserPreferencesStore.setState({ effects: "off" });
    renderRow();

    const checkbox = screen.getByRole("checkbox", {
      name: "settings:preferencesPage.effectsBanner",
    });
    const reason = screen.getByText(
      "settings:preferencesPage.effectsBannerNeedsActive",
    );
    expect(checkbox).toHaveAttribute("aria-disabled", "true");
    expect(checkbox).toHaveAttribute("aria-describedby", reason.id);
    expect(
      screen.getByText(
        "settings:preferencesPage.effectsCurrently:settings:preferencesPage.effectsOff",
      ),
    ).toBeInTheDocument();
  });

  it("toggles banner visibility while an effect is active", () => {
    renderRow();

    const checkbox = screen.getByRole("checkbox", {
      name: "settings:preferencesPage.effectsBanner",
    });
    expect(checkbox).not.toHaveAttribute("aria-disabled", "true");
    expect(checkbox).toBeChecked();

    fireEvent.click(checkbox);
    expect(useUserPreferencesStore.getState().bannerVisible).toBe(false);
  });
});
