# P2 browser check - guest portal and staff list

Run: 2026-11-29, local dev stack (`pnpm --filter @kaneo/api dev` + `@kaneo/web dev`,
Postgres `kaneo-dev-pg`), branch `feature/improve-ux-portal` at `d734ca18` plus the
uncommitted P2 changes. Accounts and ids from
`docs/feature-development/guest-request-tracking/review/e2e-runbook.md`
(`finalqa-guest@test.local`, `finalqa-staff@test.local`); dev data only.
Driver: `agent-browser`, one session per role. Screenshots (not committed):
`/tmp/opencode/kaneo-dev/{list-320,list-375,dialog-320,dialog-375,detail-320-tabfocus,staff-1200}.png`.

## Guest list

| Check | 375×812 | 320×568 |
|---|---|---|
| `document.documentElement.scrollWidth` vs `innerWidth` | 375 = 375 | 320 = 320 |
| Row height | 92 px | 92 px |
| Title width / wrap | 309 px, `overflow-wrap: anywhere`, no `truncate` | 254 px, same |
| Row position / min height | `relative`, 44 px | `relative`, 44 px |
| Cells below 860 px | title, then status + ID, then time | same |

First pass at 320 put the ID on the title line and squeezed the title to **43 px**
(a vertical word column, 100 px tall). Fixed by giving the title `basis-full`
below 860 px.

At 1200 px the guest list is a 4-column grid (`72px 466px 168px 144px` =
4.5rem / title / 10.5rem / 9rem) with the header row visible, row height 48 px.

## New request dialog

| Check | 375×812 | 320×568 |
|---|---|---|
| Popup box | - | top 124, bottom 568 (exactly the viewport) |
| Send request bottom | 752 < 812 | 508 < 568 |
| Cancel bottom | 796 < 812 | 552 < 568 |
| Scrolling body | - | panel 222 px, `scrollHeight = clientHeight` |
| Initial focus | Title input | Title input |
| Focus after Escape | "New request" trigger | same |
| Horizontal scroll | 0 | 0 |

## Guest detail

- `document.activeElement` is the `h1` with the request title on open.
- Exactly one `[aria-current="step"]`.
- PageDown from the focused `h1` scrolls the route container 0 -> 362 px, so the
  stepper is reachable without a nested focusable scroll region.
- Tab from the `h1` moves to the first action ("Looks good, confirm") with a
  visible ring.

## Staff list

- 375×812: title full width (309 px), status + task progress on the next line,
  then the time; row 110 px; no horizontal scroll.
- 1200×800: still stacked, because `staff-intake-page.tsx:47` caps the queue at
  `max-w-3xl` (768 px), below the 860 px container threshold. Not a P2 defect:
  P4 replaces the queue with six columns + search/filter and has to widen the
  page. The `@min-[860px]` classes in `intake-request-list.tsx` therefore never
  fire today.

## Not verified

- `touch-hitbox` (`@media (pointer: coarse)`): `agent-browser set device "iPhone 15"`
  changes the viewport but leaves `pointer: coarse` false, so only the row's own
  `min-h-11` 44 px is proven.
- axe (`scrollable-region-focusable`, contrast): no axe dependency and no rule
  engine in the dev stack; the route wrapper still nests `overflow-y-auto`.
- The on-screen keyboard shrinking `100dvh`; only the static 320×568 viewport was
  measured.
