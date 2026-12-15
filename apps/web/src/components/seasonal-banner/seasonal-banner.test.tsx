import type { WebPluginDefinition } from "@kaneo/plugin-sdk/web";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { PluginsContext } from "@/lib/plugins/runtime/plugins-context";
import { toRuntimePlugins } from "@/lib/plugins/runtime/select-contributions";
import { useUserPreferencesStore } from "@/store/user-preferences";
import type { InstalledPlugin } from "@/types/plugin";
import { SeasonalBanner } from "./seasonal-banner";

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock("@tanstack/react-router", () => ({
  useNavigate: () => navigate,
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, options?: { defaultValue?: string }) =>
      options?.defaultValue ?? key,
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

const banner = {
  title: "Happy holidays!",
  body: "Your workspace enabled decorations. Your colors are unchanged.",
  changeLabel: "Change effects",
  dismissLabel: "Dismiss",
};

function definition(withBanner: boolean): WebPluginDefinition {
  return {
    kind: "kaneo-web",
    apiVersion: 1,
    effects: [
      {
        id: "christmas",
        title: "Christmas",
        preview,
        ...(withBanner ? { banner } : {}),
      },
    ],
  };
}

function installed(id: string): InstalledPlugin {
  return {
    id,
    name: id,
    packageName: id,
    version: "1.0.0",
    description: null,
    official: false,
    settings: {},
    web: { entry: `/plugins/${id}/assets/index.js?v=1.0.0`, styles: null },
    workspace: { enabled: true, settings: {}, configuredSecrets: [] },
  };
}

function renderBanner(id: string, withBanner = true) {
  const plugins = toRuntimePlugins([installed(id)], "ws-1", {
    [`${id}@1.0.0`]: { status: "loaded", definition: definition(withBanner) },
  });

  return render(
    <PluginsContext.Provider
      value={{ workspaceId: "ws-1", plugins, isPending: false }}
    >
      <SeasonalBanner />
    </PluginsContext.Provider>,
  );
}

describe("SeasonalBanner", () => {
  afterEach(() => {
    cleanup();
    navigate.mockClear();
    useUserPreferencesStore.setState({ effects: "auto", bannerVisible: true });
  });

  it("renders the pack banner and opens preferences from its action", () => {
    renderBanner("banner-actions");

    expect(screen.getByText("Happy holidays!")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Your workspace enabled decorations. Your colors are unchanged.",
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Change effects" }));
    expect(navigate).toHaveBeenCalledWith({
      to: "/dashboard/settings/account/preferences",
    });
  });

  it("renders nothing without banner metadata", () => {
    const { container } = renderBanner("banner-empty", false);

    expect(container).toBeEmptyDOMElement();
  });

  it("stays hidden when effects are off", () => {
    useUserPreferencesStore.setState({ effects: "off" });
    const { container } = renderBanner("banner-off");

    expect(container).toBeEmptyDOMElement();
  });

  it("stays hidden when the banner preference is off", () => {
    useUserPreferencesStore.setState({ bannerVisible: false });
    const { container } = renderBanner("banner-hidden");

    expect(container).toBeEmptyDOMElement();
  });

  it("dismisses for the rest of the session", () => {
    const first = renderBanner("banner-dismiss");

    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("Happy holidays!")).not.toBeInTheDocument();

    first.unmount();
    renderBanner("banner-dismiss");
    expect(screen.queryByText("Happy holidays!")).not.toBeInTheDocument();

    cleanup();
    renderBanner("banner-other");
    expect(screen.getByText("Happy holidays!")).toBeInTheDocument();
  });
});
