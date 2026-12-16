# Gate G2: UX/UI Design (v2 — effects layer)
Feature: plugin-theme-christmas | Prepared on 2026-12-15 | Version: 2

**Review:** `docs/feature-development/plugin-theme-christmas/design/` — `user-flow.md`, `ux-spec.md`, `ui-spec.md`, `prototype/index.html`

**Fixes from your G2 feedback**
1. **Colors stay** — the pack declares no color token; `background`, text, cards, controls stay exactly as the active palette (verified: Kaneo light `rgb(250,250,250)` with effects on; Modern dark keeps its indigo).
2. **Snow on the whole app** — fixed overlay above app surfaces (below dialogs), 3 layers, 2–5px flakes; gray-blue on light, white on dark. Was previously behind the app (z-index 1 under `.app` z-index 2), which is why you couldn't see it.
3. **Santa icon** in the sidebar next to the workspace name and in the header before the avatar.
4. **Thin decorative frame** around the content area (red/green/gold 1px segments, 45% light / 40% dark).
5. **Banner toggle** now means something: the control is disabled with "Needs an active effect" when no effect is active; banner only renders when effects are on.
6. **Santa on a reindeer** sweeps across the workspace logo row (14s loop, passes over the logo, hidden under reduced motion).
7. **Garland swags** in the bottom-left and bottom-right screen corners (static, pointer-events none, color adapts to light/dark).

**Model**
- Preferences → Appearance keeps the palette picker (Kaneo/Modern) and adds a separate **Effects** panel: Follow workspace / On / Off + "Currently: on/off".
- Effects panel hidden when no pack is available (plugin off / not loaded).
- `off` is remembered across reloads and admin toggle; `auto` follows the workspace.

**Verified in a real browser (headless)**
- Effects on: snow visible full app in light and dark, Santa in both slots, Santa-on-reindeer crosses the logo, frame + corner garlands visible, banner visible, palette unchanged.
- Effects off: no attribute, snow/Santa/sleigh/frame/garlands not rendered, banner hidden, toggle disabled.
- Plugin off: Effects panel hidden; turning the plugin back on with preference `on` re-applies decorations.
- Reduced motion: snow and sleigh hidden; icon/frame/garlands/banner stay static.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to S3 planning. Refuse = tell the agent what to change.)

**Prototype:** `design/prototype/index.html` — use the "Prototype only" panel to switch palette, effects, light/dark, plugin, reduced motion, banner.
