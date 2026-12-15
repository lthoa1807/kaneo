import { readFileSync } from "node:fs";
import { describe, expect, it } from "vite-plus/test";
import { translations } from "./web/translations.js";
import definition from "./web.js";

// Every key the pack declares must resolve in each locale, or the picker and
// the banner render the raw key.
function resolve(source: Record<string, unknown>, key: string): unknown {
  return key.split(".").reduce<unknown>((node, part) => {
    if (typeof node !== "object" || node === null) return undefined;
    return (node as Record<string, unknown>)[part];
  }, source);
}

const css = readFileSync(new URL("./web.css", import.meta.url), "utf8");
const withoutKeyframes = css
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/@keyframes[^{]*\{(?:[^{}]*\{[^}]*\})*[^}]*\}/g, "");

describe("Christmas effect pack", () => {
  it("contributes one selectable pack with banner metadata", () => {
    expect(definition.effects).toHaveLength(1);
    expect(definition.effects?.[0]).toMatchObject({
      id: "christmas",
      banner: { title: "christmas.banner.title" },
    });
  });

  it("resolves every key it declares in every locale", () => {
    const effect = definition.effects?.[0];
    const keys = [
      effect?.title,
      effect?.description,
      ...Object.values(effect?.banner ?? {}),
    ].filter((key): key is string => typeof key === "string");

    for (const locale of Object.values(translations)) {
      for (const key of keys) {
        expect(resolve(locale, key)).toEqual(expect.any(String));
      }
    }
  });

  it("never declares or overrides Kaneo's palette tokens", () => {
    expect(css).not.toMatch(
      /--(background|foreground|card|primary|border|accent)\s*:/,
    );
  });

  it("scopes every rule to its own data-effects value", () => {
    const selectors = withoutKeyframes.match(/[^{}]+\{/g) ?? [];
    for (const selector of selectors) {
      if (selector.trimStart().startsWith("@")) continue;
      expect(selector).toContain('data-effects="plugin:christmas:christmas"');
    }
  });
});
