import type { EffectPreference } from "@/lib/plugins/runtime/select-contributions";

export const DEFAULT_EFFECTS: EffectPreference = "auto";
export const DEFAULT_BANNER_VISIBLE = true;

export function normalizeEffects(value: unknown): EffectPreference {
  return value === "on" || value === "off" ? value : "auto";
}
