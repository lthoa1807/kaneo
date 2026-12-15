# Implementation Plan: plugin-theme-christmas
Version: 2 | Status: DRAFT

## Technical solution overview

- **Model**: Christmas is a web-plugin **effect pack**. The core gets one new contribution kind (`effects`) and one per-user preference (`effects`: `auto` | `on` | `off`, plus a `bannerVisible` flag). Palette and color tokens are never touched; the pack styles only decorations.
- **Resolution**: `data-effects = plugin:<pluginId>:<effectId>` on `<html>`, set from one 0-render component mounted in `_layout` (covers every signed-in page, including Settings) only while a loaded, workspace-enabled pack is available and the resolved preference is on. `auto` → on when a pack exists; `off` → never; pack unloaded/failed → no attribute, no decorations.
- **Persistence**: `localStorage` `user-preferences` (`effects`, `bannerVisible`); unknown `effects` values normalize to `auto`. No DB, no API.
- **SDK shape** (the design's `label` is `title`, matching every other contribution; no `defaultForWorkspace` — enablement is already per workspace and one pack is active):

```ts
type EffectPreview = { background: string; card: string; text: string; accent: string; primary: string };
type PluginEffect = {
  id: string;
  title: string;                 // plugin translation key
  description?: string;
  preview: { light: EffectPreview; dark: EffectPreview };
  banner?: { title: string; body: string; changeLabel: string; dismissLabel: string };
};
// WebPluginConfig gains: effects?: PluginEffect[]
```

- **Shipping (decision A)**: `@kaneo/christmas` is an **official built-in** plugin, but built-ins gain an explicit `defaultEnabled` flag; Christmas declares `defaultEnabled: false`, so an upgrade never turns decorations on by itself and `BR-03` behaviour (admin enables first) is preserved. `resolvePluginEnabled` switches from `stored ?? plugin.official` to `stored ?? plugin.defaultEnabled`. This is a mechanism change to an approved spec line; G3 is the approval for it.
- **Decoration hooks**: three attribute-only slots — `data-effects-slot="workspace" | "header" | "content"` — present in the app shell (`layout.tsx`), Settings shell (`settings-shell.tsx`, `settings-header.tsx`) and the workspace switcher. The plugin stylesheet owns everything visual under `html[data-effects="plugin:christmas:christmas"]`. Effects off ⇒ no attribute ⇒ zero visual change.
- **No DB migration.** Rollback = remove the plugin entry + attributes; no stored data.

**Component budget**: 3 new components (`EffectsRow`, `SeasonalBanner`, `EffectsAttribute`), 6 existing components touched with one attribute or mount each, 1 new store module, 1 new hook file, 1 existing hook untouched. Backend: built-in enablement plumbing only (~5 files + test).

## Phase list (execution order)

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | SDK `effects` contribution and runtime selection | - | Plugins can declare effect packs; tests prove normalization and active-pack resolution. No UI change. |
| P2 | Preferences `effects` + picker + banner | P1 | User picks Follow workspace / On / Off and can hide the banner; banner renders on app-shell pages. No decorations yet (attribute lands in P4). |
| P4 | Effects on every signed-in surface | P2 | `data-effects` set in `_layout`; snow/garlands/frame/Santa visible in app **and** Settings; gone when off. |
| P5 | Built-in default-off enablement | P2 | Official plugins can declare `defaultEnabled: false`; `resolvePluginEnabled` honours it. No visible change (no plugin uses it yet). |
| P3 | Christmas effect pack and shipping | P4, P5 (metadata: P2) | Enabling the Christmas plugin shows snow, Santa (sidebar/header), sleigh, frame, garlands, banner; palette unchanged. |

`wf` metadata note: P3 was registered before P4/P5 and its dependency list only says P2; execution order above is authoritative, and P4/P5 must be committed before P3 starts.

---

## P1 - SDK `effects` contribution and runtime selection

### Objective
Add the `effects` contribution to the plugin SDK and the web runtime: validate/normalize packs, sanitize ids, and resolve the active pack from preference + loaded plugins. No visible UI change.

### Scope
```
packages/plugin-sdk/src/web/**
apps/web/src/lib/plugins/runtime/normalize-web-definition.ts
apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts
apps/web/src/lib/plugins/runtime/select-contributions.ts
apps/web/src/lib/plugins/runtime/select-contributions.test.ts
```

### Dependencies
Approved spec v3 (G1) and design (G2).

### Tasks
- [ ] `types.ts`: add `EffectPreview`, `PluginEffect`, `effects?: PluginEffect[]` to `WebPluginConfig`.
- [ ] `normalize-web-definition.ts`: add `"effects"` to `CONTRIBUTION_KINDS`; per-kind validation (no `component`): require `id`, `title`, `preview.light`/`preview.dark` with 5 color strings, optional banner strings; sanitize `id` to `[a-z0-9-]`; dedupe by id (first wins).
- [ ] `select-contributions.ts`: add `selectEffectPacks(plugins: RuntimePlugin[])` (loaded state only, same as `selectContributions`), `effectAttribute(pluginId, effectId) = "plugin:<pluginId>:<effectId>"`, and `resolveEffect(packs, preference)` → `{ scope, effect, attribute } | null` (`auto`/`on` → first pack; `off` → null; deterministic by plugin order).
- [ ] Unit tests: valid pack, missing/bad preview, bad id, duplicate ids, non-array, pack on a `loading`/`failed` plugin, `auto`/`on`/`off`, no packs, namespaced attribute.

### Expected Files
- `packages/plugin-sdk/src/web/types.ts`
- `apps/web/src/lib/plugins/runtime/normalize-web-definition.ts` (+ test)
- `apps/web/src/lib/plugins/runtime/select-contributions.ts` (+ test)

### Acceptance Criteria
AC-08, AC-10 (parse/filter/normalize part); supports BR-05, BR-14.

### Test Requirements
Vitest for both files; no React rendering.

### Risk Assessment
Over-strict validation silently drops a valid pack (tests lock the shape). The namespaced attribute is the only selector input, so id sanitization is security-relevant. A `loading`/`failed` plugin must not activate a pack.

### Rollback / Migration
Not applicable (no persisted data).

---

## P2 - Preferences `effects` + picker + banner

### Objective
Persist the per-user effects choice (and banner visibility), render the Effects picker and the dismissible banner. Visuals unchanged until P4 mounts the attribute.

### Scope
```
apps/web/src/store/user-preferences.ts
apps/web/src/store/effects-preference.ts
apps/web/src/store/effects-preference.test.ts
apps/web/src/hooks/use-effects.ts
apps/web/src/components/common/layout.tsx
apps/web/src/components/workspace-switcher.tsx
apps/web/src/components/settings/preferences/preferences-page.tsx
apps/web/src/components/settings/preferences/effects-row.tsx
apps/web/src/components/settings/preferences/effects-row.test.tsx
apps/web/src/components/seasonal-banner/seasonal-banner.tsx
apps/web/src/components/seasonal-banner/seasonal-banner.test.tsx
i18n/**
```

### Dependencies
P1 (types + selectors).

### Tasks
- [ ] `store/effects-preference.ts`: `EffectsPreference = "auto" | "on" | "off"`, `DEFAULT_EFFECTS = "auto"`, `DEFAULT_BANNER_VISIBLE = true`, `normalizeEffects(value)`; test unknown/missing → `auto`.
- [ ] `user-preferences.ts`: add `effects`, `bannerVisible`, and setters; defaults `auto` / `true`; normalize on rehydrate (persisted states without the keys keep defaults; no version bump).
- [ ] `hooks/use-effects.ts`: `useAvailableEffects()` (`selectEffectPacks(usePlugins().plugins)`) and `useActiveEffect()` (`resolveEffect(packs, effects)`); no DOM writes.
- [ ] `effects-row.tsx`: `SettingsRow` with 3-option `RadioGroup` (Follow workspace / On / Off), color preview from `pack.preview`, and a "Banner visible" checkbox that is disabled with a reason when no pack is active (FR-14). Renders nothing without a pack; mounted in its own `SettingsCard` under Appearance in `preferences-page.tsx`.
- [ ] `seasonal-banner.tsx`: renders only when the active pack has `banner`; plugin-supplied texts (never `dangerouslySetInnerHTML`); "Change effects" → Preferences route; dismiss button with `aria-label`, module-level dismissed set (per session, resets on reload).
- [ ] Slot attributes only (no classes): `layout.tsx` → `data-effects-slot="header"` on `LayoutHeader`, `"content"` on `LayoutContent`, and mount `<SeasonalBanner />` at the top of `LayoutContent`; `workspace-switcher.tsx` → `data-effects-slot="workspace"` on the **outer** `div.flex` (not the truncated name span — the animation must not be clipped).
- [ ] i18n `settings:preferencesPage.effects*` (label, hint, on/off, banner label, disabled reason) in `i18n/en-US.json`, then `pnpm i18n:check:fix`.
- [ ] Tests: effects-row (hidden without pack, 3 options, banner checkbox disabled+reason without pack, setters persist), seasonal-banner (renders/dismiss/change link, no render without banner), store normalize.

### Expected Files
As in Scope (the registered scope also allows `project-layout.tsx`; this plan does not use it).

### Acceptance Criteria
AC-01, AC-03, AC-04, AC-05, AC-07, AC-11, AC-12; BR-01/02/04/07/08/11/12/13.

### Test Requirements
Vitest + Testing Library in jsdom; mock `usePlugins` with runtime plugins (loaded, enabled). Assert no attribute is written by this phase, `bannerVisible` only affects the banner, and a `workspace.enabled === false` plugin yields no pack.

### Risk Assessment
Banner texts come from plugin translations; missing key must fall back to the English literal, not render the raw key. New store keys must not disturb existing persisted preferences (defaults merge).

### Rollback / Migration
Remove the keys; older code ignores unknown `localStorage` fields.

---

## P4 - Effects on every signed-in surface

### Objective
Set/remove `<html data-effects>` from a single mount inside `_layout` and add the decoration slots to the Settings shell, so effects cover every signed-in page and disappear cleanly when off/disabled/unloaded.

### Scope
```
apps/web/src/routes/_layout.tsx
apps/web/src/components/effects/**
apps/web/src/components/settings/settings-shell.tsx
apps/web/src/components/settings/settings-header.tsx
```

### Dependencies
P2.

### Tasks
- [ ] `components/effects/effects-attribute.tsx`: imports `useActiveEffect()`; `useEffect` sets `document.documentElement.dataset.effects = attribute` or deletes it; cleanup deletes it. Returns `null`. No new hook file.
- [ ] `routes/_layout.tsx`: render `<EffectsAttribute />` inside `PluginsProvider` next to `Outlet` (one line).
- [ ] `settings-shell.tsx`: `data-effects-slot="content"` on the `min-h-0 flex-1 overflow-y-auto` wrapper.
- [ ] `settings-header.tsx`: `data-effects-slot="header"` on its root.
- [ ] Integration test (jsdom): mocked plugins + preferences → attribute equals `plugin:<id>:<id>` when on, absent when `off`, absent for disabled plugin, removed on unmount/disable.

### Expected Files
As in Scope.

### Acceptance Criteria
AC-02 (coverage), AC-03 (off removes everything), AC-11; BR-07, BR-08, BR-09.

### Test Requirements
Vitest + Testing Library; assert exact attribute string and its removal. Settings visual coverage is verified in S4, not jsdom.

### Risk Assessment
`data-effects` must be removed on sign-out/unmount, otherwise auth pages inherit decorations. Settings shell's content wrapper is the scroll container: the frame must be `outline`/inset shadow so it does not scroll away (P3 CSS).

### Rollback / Migration
Remove the mount; the attribute is not persisted.

---

## P5 - Built-in default-off enablement

### Objective
Let a built-in plugin declare that it starts disabled. Official plugins keep today's default-on behaviour unless they opt out. No visible change until P3 adds the Christmas entry.

### Scope
```
packages/plugin-loader/src/official/official-plugins.ts
apps/api/src/plugin-host/**
tests/api/plugin-host/**
apps/docs/core/plugins/index.mdx
```

### Dependencies
P2 (sequencing only).

### Tasks
- [ ] `OfficialPlugin` gains `defaultEnabled?: boolean` (absent = `true`).
- [ ] `LoadedPlugin` gains `defaultEnabled: boolean`; `load-plugins.ts` sets it from an `officialDefaults: ReadonlyMap<packageName, boolean>` option, `false` for non-official plugins.
- [ ] `load-configured-plugins.ts` builds the map from `OFFICIAL_PLUGINS` (`p.defaultEnabled !== false`).
- [ ] `resolve-enabled.ts`: `stored ?? plugin.defaultEnabled`; update its `Pick<LoadedPlugin, …>` types and callers (`workspace-plugin-write.ts`, `workspace-plugins.ts`).
- [ ] Tests: existing `resolve-enabled` fixtures updated; new cases — official without the flag default on, official with `false` default off, non-official default off, stored value wins, stored `null` falls back.
- [ ] `apps/docs/core/plugins/index.mdx`: document that built-ins can ship disabled by default (`defaultEnabled: false`) and still use `official: { <id>: false }` for instance-wide removal.

### Expected Files
As in Scope.

### Acceptance Criteria
AC-05, AC-11 (default-off built-in); BR-03 behaviour preserved through a changed mechanism.

### Test Requirements
Unit tests only; no DB.

### Risk Assessment
This is the only cross-package change. Getting the fallback wrong (e.g. `?? true` for non-official) would silently enable third-party plugins everywhere — the non-official default-off test is the guard.

### Rollback / Migration
Revert the commit; no stored data changes (`workspace_plugin` rows are unchanged).

---

## P3 - Christmas effect pack and shipping

### Objective
Ship `@kaneo/christmas` as a built-in web plugin with one effect pack and all decoration CSS, defaulting to disabled per workspace.

### Scope
```
plugins/christmas/**
packages/plugin-loader/src/official/**
apps/api/package.json
Dockerfile.kaneo
apps/docs/core/plugins/reference.mdx
pnpm-lock.yaml
```

### Dependencies
P4 (attribute + slots), P5 (`defaultEnabled`); registered metadata says P2.

### Tasks
- [ ] Create `plugins/christmas` (mirror `examples/plugins/task-progress`): package.json (`kaneo.id: "christmas"`, `./web` export, `kaneo-plugin build`), tsconfig, vite config, `src/web.tsx`, `src/css.d.ts`, `src/web/translations.ts` (en-US + vi-VN; other locales fall back).
- [ ] `web.tsx`: `defineWeb({ effects: [{ id: "christmas", title: "christmas.title", description: "christmas.description", preview: { light, dark }, banner: { title, body, changeLabel, dismissLabel } }], translations })` + `import "./web.css"`. Preview colors are literal decorations, never palette tokens.
- [ ] `web.css` scoped to `html[data-effects="plugin:christmas:christmas"]`:
  - `body::after`: fixed snow overlay, 3 gradient layers, transform animation; light gray-blue / dark white; hidden by `prefers-reduced-motion: reduce`.
  - `body::before`: two garland swags fixed at the bottom corners (mirrored gradients), `pointer-events:none`.
  - `[data-effects-slot="workspace"]::before` Santa icon, `::after` sleigh crossing the row (`pointer-events:none`; wrapper is not clipped); hidden under reduced motion.
  - `[data-effects-slot="header"]::after` Santa icon at the right edge (do not change the header's `position` if it is sticky; absolute pseudo against a positioned ancestor only).
  - `[data-effects-slot="content"]`: 1px frame via `outline: 1px solid` with `outline-offset: -1px` plus `box-shadow` accents, so it paints above scrolled content and adds no layout; verify no existing outline conflict.
  - No color-token declarations, no size/spacing changes, everything `pointer-events:none`.
- [ ] Register `{ id: "christmas", packageName: "@kaneo/christmas", defaultEnabled: false }` in `OFFICIAL_PLUGINS`; update `select-official-plugins.test.ts` if its fixtures include the list.
- [ ] `apps/api/package.json`: `@kaneo/christmas: workspace:*`; `pnpm install` for the lockfile.
- [ ] `Dockerfile.kaneo`: copy package/dir, build before the API, copy `dist`, extend the runtime `accessSync` assertions (mirror every gantt line).
- [ ] Docs `apps/docs/core/plugins/reference.mdx`: document the `effects` contribution with the Christmas pack as the example. (Built-in table note is P5.)
- [ ] Build (`pnpm --filter @kaneo/christmas build`) and confirm `dist/web/index.js` + `dist/web/index.css`.

### Expected Files
- `plugins/christmas/package.json`, `tsconfig.json`, `vite.config.ts`, `src/web.tsx`, `src/web.css`, `src/css.d.ts`, `src/web/translations.ts`
- `packages/plugin-loader/src/official/official-plugins.ts`, `.../select-official-plugins.test.ts` (if needed)
- `apps/api/package.json`, `Dockerfile.kaneo`, `apps/docs/core/plugins/reference.mdx`, `pnpm-lock.yaml`

### Acceptance Criteria
AC-02, AC-04, AC-06, AC-09; BR-03 (admin must enable), BR-06, BR-09, BR-10, BR-14.

### Test Requirements
Official-list unit test; plugin build must succeed. Visual verification in S4 (dev app): enabled plugin in light and dark, palette unchanged, off → no decorations, reduced motion → no snow/sleigh animation, admin toggle → decorations and picker disappear live, disabled-by-default after a fresh install.

### Risk Assessment
- CSS specificity: every selector is scoped under the `data-effects` attribute and only touches three slots and `body` pseudo-elements.
- `body::before/after` are unused by the app today (checked); conclusion holds unless another plugin claims them.
- Dialog layering: keep snow below the lowest overlay stack (dialogs use `z-50` and `z-index: 80–90`); verify in S4.
- Sticky header: the Santa pseudo must not override `position` on the header.
- Docker wiring (dependency + `accessSync`) is easy to miss; explicit tasks above.

### Rollback / Migration
Disable/remove the `OFFICIAL_PLUGINS` entry and the API dependency; no data or schema changes. The core effects model stays inert without a pack.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-15 | Initial plan from spec v3 + design v2 | P1–P3 |
| 2 | 2026-12-15 | Review: official default-off enablement (decision A), banner toggle (FR-14), app-wide attribute in `_layout`, scroll-safe frame, unclipped sleigh, dropped `defaultForWorkspace` | P1–P2 revised, P4/P5 added, P3 re-scoped |
