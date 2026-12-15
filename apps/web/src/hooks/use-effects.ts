import { usePlugins } from "@/lib/plugins/runtime/plugins-context";
import {
  resolveEffect,
  selectEffectPacks,
} from "@/lib/plugins/runtime/select-contributions";
import { useUserPreferencesStore } from "@/store/user-preferences";

export function useAvailableEffects() {
  const { plugins } = usePlugins();
  return selectEffectPacks(plugins);
}

export function useActiveEffect() {
  const packs = useAvailableEffects();
  const effects = useUserPreferencesStore((state) => state.effects);
  return resolveEffect(packs, effects);
}
