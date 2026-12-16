import { useId } from "react";
import { useTranslation } from "react-i18next";
import { SettingsCard } from "@/components/settings/settings-card";
import { SettingsRow } from "@/components/settings/settings-row";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import { useAvailableEffects } from "@/hooks/use-effects";
import {
  type EffectPreference,
  resolveEffect,
} from "@/lib/plugins/runtime/select-contributions";
import type { EffectPreview } from "@kaneo/plugin-sdk/web";
import { normalizeEffects } from "@/store/effects-preference";
import { useUserPreferencesStore } from "@/store/user-preferences";

const EFFECTS_OPTIONS: { value: EffectPreference; labelKey: string }[] = [
  {
    value: "auto",
    labelKey: "settings:preferencesPage.effectsFollow",
  },
  { value: "on", labelKey: "settings:preferencesPage.effectsOn" },
  { value: "off", labelKey: "settings:preferencesPage.effectsOff" },
];

function EffectsSwatch({ preview }: { preview: EffectPreview }) {
  return (
    <span aria-hidden="true" className="flex items-center gap-1">
      {Object.entries(preview).map(([token, color]) => (
        <span
          key={token}
          className="size-2.5 rounded-full ring-1 ring-black/10 ring-inset dark:ring-white/15"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}

export function EffectsRow() {
  const { t } = useTranslation();
  const bannerId = useId();
  const bannerReasonId = useId();
  const effects = useUserPreferencesStore((state) => state.effects);
  const setEffects = useUserPreferencesStore((state) => state.setEffects);
  const bannerVisible = useUserPreferencesStore((state) => state.bannerVisible);
  const setBannerVisible = useUserPreferencesStore(
    (state) => state.setBannerVisible,
  );
  const packs = useAvailableEffects();
  const pack = packs[0];
  const active = resolveEffect(packs, effects);

  if (!pack) return null;

  const bannerReason = active
    ? undefined
    : t("settings:preferencesPage.effectsBannerNeedsActive");

  return (
    <SettingsCard>
      <SettingsRow
        stack
        title={t("settings:preferencesPage.effects")}
        description={t("settings:preferencesPage.effectsDescription")}
      >
        <div className="flex w-full flex-col gap-2">
          <RadioGroup
            value={effects}
            onValueChange={(next) => setEffects(normalizeEffects(next))}
            aria-label={t("settings:preferencesPage.selectEffects")}
            className="flex flex-row flex-wrap gap-x-4 gap-y-2"
          >
            {EFFECTS_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="flex cursor-pointer items-center gap-2"
              >
                <Radio value={option.value} />
                <span className="text-sm">{t(option.labelKey)}</span>
                {option.value === "auto" ? (
                  <EffectsSwatch preview={pack.item.preview.light} />
                ) : null}
              </label>
            ))}
          </RadioGroup>
          <p className="text-xs text-muted-foreground">
            {t("settings:preferencesPage.effectsCurrently", {
              state: t(
                active
                  ? "settings:preferencesPage.effectsOn"
                  : "settings:preferencesPage.effectsOff",
              ),
            })}
          </p>
        </div>
      </SettingsRow>
      <SettingsRow
        title={
          <Label htmlFor={bannerId}>
            {t("settings:preferencesPage.effectsBanner")}
          </Label>
        }
        description={
          bannerReason ? (
            <span id={bannerReasonId}>{bannerReason}</span>
          ) : undefined
        }
      >
        <Checkbox
          id={bannerId}
          checked={bannerVisible}
          disabled={!active}
          aria-describedby={bannerReason ? bannerReasonId : undefined}
          title={bannerReason}
          onCheckedChange={setBannerVisible}
        />
      </SettingsRow>
    </SettingsCard>
  );
}
