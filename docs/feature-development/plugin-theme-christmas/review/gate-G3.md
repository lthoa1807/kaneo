# Gate G3: Implementation Plan
Feature: plugin-theme-christmas | Prepared on 2026-12-15 | Version: 2

**Review:** `docs/feature-development/plugin-theme-christmas/implementation-plan.md` (v2)

**Approach**
- Christmas is a web-plugin **effect pack**; the core gains one contribution kind (`effects`), one per-user preference (`auto`/`on`/`off`) plus `bannerVisible`. Palette and color tokens are never touched.
- `<html data-effects="plugin:<pluginId>:<effectId>">` is set from one mount in `_layout` while a loaded, workspace-enabled pack exists and the preference is on. `off`, plugin disabled, or load failure → no attribute, zero visual change.
- Decorations are plugin CSS anchored to three attribute-only slots (`workspace`, `header`, `content`) plus `body` pseudo-elements. Effects off adds no attribute, so no layout/spacing change.
- **Decision A (new, needs this gate):** `@kaneo/christmas` ships as an **official built-in that defaults to disabled**. Built-ins gain `defaultEnabled` (absent = on); `resolvePluginEnabled` becomes `stored ?? plugin.defaultEnabled`. This changes the mechanism of BR-03 while keeping its behaviour (admin must enable; upgrades never turn decorations on by themselves).

**Phases (execution order; registered with `wf`)**
| Phase | Delivers |
|---|---|
| P1 | SDK `effects` type + normalization (id sanitization, dedupe) + active-pack resolution; unit tests. No UI change. |
| P2 | `effects` + `bannerVisible` preferences, Effects picker (with the FR-14 banner checkbox), seasonal banner, slots in the app shell/workspace switcher; i18n; tests. |
| P4 | `data-effects` mount in `_layout` (app + Settings), Settings shell/header slots; attribute removal test. |
| P5 | Built-in `defaultEnabled` plumbing in loader/API + tests; docs note. No visible change. |
| P3 | `@kaneo/christmas` plugin (snow, Santa, sleigh, frame, garlands), official entry `defaultEnabled: false`, Docker/API wiring, docs. |

`wf` metadata note: P3 was registered earlier with `depends: P2` only. Execution order in the plan (P4/P5 before P3) is authoritative; only one phase runs at a time.

**Component budget**
- New components: `EffectsRow`, `SeasonalBanner`, `EffectsAttribute` (3).
- Existing components touched: `layout.tsx` (2 slots + banner mount), `workspace-switcher.tsx` (1 slot), `preferences-page.tsx` (mount row), `_layout.tsx` (mount attribute), `settings-shell.tsx` + `settings-header.tsx` (1 slot each). No other component changes.
- New store module + new hook file; existing `use-user-preferences-effects` untouched. Backend: built-in enablement plumbing only.

**Applied from the review**
- Official default-off (decision A) instead of shipping default-on.
- Banner toggle (FR-14/AC-12) restored with `bannerVisible`, disabled + reason without a pack.
- Attribute mounted in `_layout` so Settings is covered and navigation doesn't toggle decorations.
- Frame uses `outline`/inset shadow (does not scroll away); sleigh slot moved to the unclipped wrapper; `defaultForWorkspace` dropped; loaded/failed plugin state and workspace switch covered by tests.

**Not in this plan:** DB/API behaviour changes beyond `defaultEnabled`, mobile/MCP, per-effect toggles, palette changes, publishing to npm.

**Open points:** none

---

## Decision

**Approve this plan (G3)?**  Approve  /  Refuse

(Approving G3 does not start any phase. A separate authorization is asked for P1 afterward.)

**Plan for review:** `implementation-plan.md` (annotate session if you want inline comments).
