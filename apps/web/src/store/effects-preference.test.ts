import { describe, expect, it } from "vite-plus/test";
import { normalizeEffects } from "./effects-preference";

describe("normalizeEffects", () => {
  it("keeps explicit choices and falls back to auto", () => {
    expect(normalizeEffects("on")).toBe("on");
    expect(normalizeEffects("off")).toBe("off");
    expect(normalizeEffects("auto")).toBe("auto");
    expect(normalizeEffects(undefined)).toBe("auto");
    expect(normalizeEffects(null)).toBe("auto");
    expect(normalizeEffects("christmas")).toBe("auto");
    expect(normalizeEffects(1)).toBe("auto");
  });
});
