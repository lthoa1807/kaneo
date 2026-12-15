# S4 - Visual verification in the dev app

Date: 2026-12-16. Branch `feat/plugin-theme-christmas` (HEAD `8546cc649`).
Dev app: API `:1337`, web `:5173`, `kaneo-dev-pg`; dev DB had to create the
plugin tables first (`apps/api/drizzle/0075_plugins.sql`, idempotent, dev only).
Account: `finalqa-staff@test.local` on `Final QA Workspace`.

## Checks

| Check | Result |
|---|---|
| Plugin enabled in workspace settings, decorations appear live | pass |
| Attribute is exactly `plugin:christmas:christmas` | pass |
| Snow renders, `animation: kaneo-christmas-snow`, fixed, `z-index: 5` | pass inside content, **fails over the sidebar** (F1) |
| Sleigh crosses the workspace row (5 timed screenshots) | pass |
| Header Santa (18px) in the topbar | pass, no overlap (P3-3 resolved at 1440 and 420px) |
| Sidebar Santa next to the workspace name | **fails: hidden behind the avatar** (F2) |
| Right garland swag + lights | pass (white light invisible on the light theme, F3) |
| Left garland swag | **fails: hidden behind the app sidebar** (F1) |
| Thin content frame (light and dark variants) | pass |
| Banner with title/body/Change/Dismiss; Dismiss hides it; reload restores it (session scope) | pass |
| Effects `off`: `data-effects` removed, no snow/sleigh/frame/santa/garland; banner and picker gone | pass |
| Effects `auto` and workspace toggle off: attribute removed, no decorations, no crash | pass |
| Reduced motion: snow and sleigh `display: none`; santa, garlands, frame stay | pass |
| Palette untouched: `--background`/`--primary` unchanged; switching Kaneo <-> Modern keeps decorations | pass |
| Dialog (Invite team member) paints above snow | pass |
| Signed-out/auth pages | not exercised in this run (attribute only exists in the signed-in layout) |

Snow over sidebar: a 240x840 pixel diff between effects on/off over the sidebar
found 0 changed pixels except a 96px fragment of the left garland (a 10px green
square at the viewport edge). The sidebar is `fixed inset-y-0 z-10`, the
decorations are `fixed ... z-index: 5`, so the sidebar paints over both.

## Findings

### F1 - Snow and the left garland paint under the app sidebar

- File: `plugins/christmas/src/web.css` (`body::after` and `body::before`).
- `z-index: 5` was copied from the prototype's `.kaneo-christmas-snow`, where
  the sidebar had no stacking context. In production the sidebar is `z-10`
  (rail `z-20`, dialogs `z-50`), so the full-app snow is missing over the
  sidebar and the left swag is invisible.
- UI-D1/D6 ask for decorations above app content and below dialogs. The nearest
  free layer is `z-index: 30` (above 10/20, below 50).
- Fix: set both pseudos to `z-index: 30` and update the comments.

### F2 - The sidebar Santa icon sits behind the user avatar

- File: `plugins/christmas/src/web.css` (`[data-effects-slot="workspace"]::before`).
- The slot is the sidebar header row (`x 16..224`); `right: 4px` puts the 18px
  icon at `x 202..220`, exactly under the `FQ` avatar, which is painted after
  the pseudo. The icon never shows (0 pixel diff on that row between effects
  on and off).
- UI-D2 asks for the icon next to the workspace name. A CSS-only reposition is
  fragile (name width, collapsed sidebar, chevron/search/avatar positions). The
  robust fix is a real 18px inline icon rendered after the truncated workspace
  name in `apps/web/src/components/workspace-switcher.tsx`, which needs a scope
  decision because that file belongs to P2/P4, not P3.

### F3 - The white light of the garland is invisible on the light theme

- The lights are gold, white and red; white at `rgba(255, 255, 255, ...)` sits
  on a white page. Cosmetic only; the two other lights still read as a garland.

## Round 2 - fixes applied 2026-12-16

- F1: `body::before` and `body::after` now use `z-index: 30` (above the sidebar
  `z-10` and rail `z-20`, below dialogs `z-50`). Snow now paints over the
  sidebar and the left swag is visible; on/off pixel diff over the sidebar went
  from 96 to 1232.
- F2: the sidebar Santa is now a real 18px hook, `<span aria-hidden
  data-effects-icon="workspace">`, rendered after the workspace name in
  `apps/web/src/components/workspace-switcher.tsx`; the pack styles it only
  while active. With effects off the span is 0x0 and nothing moves; with them
  on it takes 18px + 4px and the name truncates 22px earlier (row height stays
  32px). The old `[data-effects-slot="workspace"]::before` rule is gone.
- Verified after the fix: light and dark (icon reads on both), reduced motion
  (snow/sleigh off, icon and garlands stay), effects off (attribute removed,
  span 0x0), description still matches every other contribution.
- Tests: plugin 4/4; web `effects-preference`, `effects-row`,
  `seasonal-banner` 11/11; scoped `vp check` clean; plugin build emits
  `z-index:30` twice and one `effects-icon` rule (`dist/index.d.ts` still dies
  with the local `tsc` EBUSY).

F3 (white light on a white page) is unchanged and accepted as cosmetic.

## P3-3 (header Santa overlap)

Resolved as not reproducible. The topbar is empty to the right of the breadcrumb:
the icon lands at `x 1373..1391` at 1440px and `x 353..371` at 420px, with the
last control ending well before it. No overlap, nothing focusable, no tab stop.

## Not covered

- Docker image build and CI typecheck (local `tsc` dies with `execve EBUSY`).
- Signed-out and public project pages.
- Long-running paint cost of the snow with `contain: strict` on real hardware.
