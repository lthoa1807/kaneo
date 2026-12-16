import { useEffect } from "react";
import { useActiveEffect } from "@/hooks/use-effects";

// Single writer for <html data-effects>; the effect pack styles hang off it.
export function EffectsAttribute() {
  const attribute = useActiveEffect()?.attribute;

  useEffect(() => {
    if (!attribute) return;
    const root = document.documentElement;
    root.dataset.effects = attribute;
    return () => {
      delete root.dataset.effects;
    };
  }, [attribute]);

  return null;
}
