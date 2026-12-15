import { useNavigate } from "@tanstack/react-router";
import { TreePine, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useActiveEffect } from "@/hooks/use-effects";
import { usePluginLabel } from "@/lib/plugins/runtime/use-plugin-label";
import { useUserPreferencesStore } from "@/store/user-preferences";

// Dismissal lasts for the browser session; a reload clears it (UX-06).
const dismissed = new Set<string>();

export function SeasonalBanner() {
  const active = useActiveEffect();
  const bannerVisible = useUserPreferencesStore((state) => state.bannerVisible);
  const label = usePluginLabel();
  const navigate = useNavigate();
  const [, setVersion] = useState(0);

  const banner = active?.effect.banner;
  if (!active || !banner || !bannerVisible || dismissed.has(active.attribute)) {
    return null;
  }

  const pluginId = active.scope.id;

  return (
    <div className="mx-3 mt-3 shrink-0 rounded-lg bg-gradient-to-r from-red-500/70 via-emerald-500/60 to-amber-400/60 p-px">
      <div className="flex items-center gap-3 rounded-[7px] bg-card px-3 py-2.5">
        <TreePine
          aria-hidden="true"
          className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {label(pluginId, banner.title)}
          </p>
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {label(pluginId, banner.body)}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            navigate({ to: "/dashboard/settings/account/preferences" })
          }
        >
          {label(pluginId, banner.changeLabel)}
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={label(pluginId, banner.dismissLabel)}
          onClick={() => {
            dismissed.add(active.attribute);
            setVersion((version) => version + 1);
          }}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
