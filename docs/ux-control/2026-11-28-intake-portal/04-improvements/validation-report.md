# Prototype Validation

Phase 07.3 — 2026-11-29
Prototype: `04-improvements/prototype/index.html` (PR-01, single static page,
one shell with a persona switch)
Scope: the portal surfaces touched by IMP-01 … IMP-05, IMP-07, IMP-09.
IMP-06 (route guards) and IMP-08 (shell contrast) cannot be shown in a static
page and are carried to Phase 08 as specs only.

## Two screens per persona

The prototype now behaves like the real flow instead of drawing everything on
one page. Each persona has a list screen and a request screen:

- clicking a row hides the list and shows the request (step 2);
- the "← My requests" / "← Intake" link returns to the list;
- switching persona returns to that persona's list;
- on each transition focus moves to the screen's `h1`.

Verified in the DOM: `guest-list → guest-detail → guest-list`,
`staff-list → staff-review-detail → staff-list`,
`staff-list → staff-detail → staff-list`, `guest-list ↔ guest-empty` through the
First visit switch, and persona switches reset to the matching list.

## What the prototype is and is not

- It keeps the existing design system: tokens, `Button`, `Badge`, `Dialog`,
  `Skeleton`, the stepper, and the **donut + legend summary**. Nothing is
  restyled for its own sake.
- It is one page with a persona switch (Guest / Member / Viewer / Admin) so the
  four navigations, titles and action sets can be compared side by side. It is
  not a proposal to give everyone one menu.

## Verification method

Rendered with `agent-browser` (CDP); viewport set with `agent-browser set
viewport W H` and `innerWidth/innerHeight` verified before each audit;
measured in the DOM; axe-core 4.12.1 via `agent-browser a11y --json`.
No framework, no product code touched.

## Per-persona result

| Persona | Sidebar | Visible `h1` | Visible action buttons | axe |
|---|---|---|---|---|
| Guest | My requests only | "My requests" | 3 (New request, confirm, feedback) | 0 violations |
| Member | Search, Overview, Inbox, My tasks, Intake, Members, Projects | "Intake" | 3 (Approve, Decline, Attach task) | 0 violations |
| Viewer | same staff sidebar, Intake included | "Intake" | **0**, read-only note shown | 0 violations |

## Layout and state checks

| Check | Result | Measurement |
|---|---|---|
| Guest desktop 1280×900 | Pass | donut 96 px, legend rows 40 px, exactly one `aria-pressed="true"` |
| Guest mobile 375×812 | Pass | `scrollWidth == innerWidth`; titles not truncated; rows 101 px |
| Member mobile 375×812 | Pass | sidebar stacks above content, nav items ≥44 px, legend keeps counts |
| New request dialog 375×812 | Pass | footer 585–658 px, inside the 812 px viewport |
| New request dialog 320×568 | Pass | footer bottom 536 px ≤ 568 px, no horizontal scroll |
| Empty submit | Pass | dialog stays open, `aria-invalid="true"`, inline message visible, focus moved to the title, error clears when the field becomes valid |
| Close + focus | Pass | Esc closes the dialog, focus returns to the "New request" trigger |
| Stepper semantics | Pass | exactly one `[aria-current="step"]`; chip and final step both read "Completed"/"Awaiting guest" consistently |
| Keyboard scroll of detail | Pass | content scrolls with the document inside `<main>`; no `.overflow-y-auto` wrapper, so `scrollable-region-focusable` cannot apply |
| Landmarks / headings | Pass | `header`, `main`, `footer`, `aside` nav; one visible `h1` per persona; skip link first |
| Persona switch (prototype control) | Pass | `aria-pressed` moves, guest nav hidden for staff personas, staff nav hidden for guest |

Step screens: `axe-flow-guest-detail.json`, `axe-flow-member-detail.json`,
`axe-flow-viewer-detail.json`, `axe-flow-mobile-detail.json`,
`axe-flow-mobile-dialog.json`, `axe-flow-member-list.json` — 0 violations each
(the mobile dialog has one `incomplete`, the donut-centre text described below).

axe notes: the single `incomplete` result on some pages is `color-contrast` on
the donut centre number and label, which axe cannot evaluate because the SVG
overlaps the text ("content too short" / "background could not be determined").
The values are `#171717` and `#525252` on `#ffffff` (15.9:1 and 7.4:1).

## Raw output

`03-assessment/axe/`: `axe-proto-guest.json`, `axe-proto-member.json`,
`axe-proto-viewer.json`, `axe-proto-mobile.json`, `axe-proto-small.json`,
`axe-proto-dialog-invalid.json`.

## Screenshots

`02-experience/evidence/prototype/` — `flow-guest-step1-list.png`,
`flow-guest-step1b-empty.png`, `flow-guest-step2-detail.png`,
`flow-guest-step3-dialog.png`, `flow-member-step1-intake.png`,
`flow-member-step2-detail.png`, `flow-viewer-step1-intake.png`,
`flow-viewer-step2-detail.png`, `flow-mobile-guest-step1-list.png`,
`flow-mobile-guest-step2-detail.png`, `flow-mobile-dialog-320.png`;
also `pr-01-desktop-1280.png` (guest),
`pr-01-mobile-375-list.png`, `pr-01-320-dialog.png`, `proto-dialog-validation.png`,
`proto-dialog-375-filled.png`, `proto-page-head.png`, `proto-empty-state.png`,
`proto-member-intake.png`, `proto-viewer-intake.png`, `proto-mobile-member.png`,
`proto-staff-detail.png`, `proto-stepper-strip.png`.
Reproduced in `04-improvements/flow/` (used by `persona-flows.md`).
Before/after pairs: `04-improvements/before-after/`.

## Finding coverage

| Finding | Prototype shows | Verdict |
|---|---|---|
| F-007 mobile sheet unusable | dialog fits 320×568 and 375×812, footer always visible | Improved |
| F-015 clipped titles, small targets | stacked row, full titles, 101 px rows | Improved |
| F-019 detail not keyboard scrollable | document scroll inside `main` | Improved (structural) |
| F-009 disabled submit with no reason | enabled submit + named field error | Improved |
| F-005 / F-020 state naming and `aria-current` | one label, one current step | Improved |
| F-006 / F-010 / F-011 stage and empty copy | legend groups always show counts; empty portal explains itself | Improved |
| F-002 / F-003 / F-013 / F-016 staff context | requester row, "Guest feedback" vs "You", tasks with state | Improved |
| F-017 project-scoped heading | subheading "Website refresh · 8 requests" | Improved |
| F-001 viewer scope | viewer persona: Intake visible, no actions | Shown (scope query is still server work) |
| F-018 skeleton geometry | not rendered — 72/84 px specified | Spec only |
| F-004, F-014, F-021, F-022 | not representable in a static page | Spec only |

## Not verified by this prototype

- Query invalidation after confirm/feedback (F-008) — behavioural, needs the app.
- Conflict (409) copy, real data volumes, realtime.
- Skeleton geometry (F-018).
- Dark theme, 200% zoom, screen reader, real touch device.

## Known gaps in the prototype

- One page with a persona switch instead of three routes; the switch is a
  review control, not a product feature.
- The viewer list is drawn, not scoped: the server still decides what a viewer
  may read.
- English copy only; final keys go through `i18n/en-US.json` in Phase 08.
- Hover/focus styles are page CSS, not the app's `Button` component.

---

## Revision round 2 — 2026-11-29

The gate on the Phase 07.3 presentation returned 8 annotations (1 on
`persona-flows.md`, 7 on the prototype). Each one is answered in the table at
the top of `persona-flows.md`. What changed in the artifact:

- The empty portal is a separate screen (`#guest-empty`) reached by the
  **First visit** switch; it has no overview and no rows, and its copy says the
  guest has sent nothing yet (zero requests, not zero open).
- "Show all 8 requests" now expands to 8 rows and toggles to "Show fewer";
  `aria-expanded` / `aria-controls` are set, and the legend filter resets it.
- The guest legend gains **Completed or declined** (count, hollow swatch, no
  percentage) and filters to finished requests.
- Staff detail actions follow the lifecycle: Needs review → Approve / Decline
  (`#staff-review-detail`, new screen); Awaiting guest → a note and no buttons.
- A fourth persona, **Admin**, plus **Assigned to** / **Assign to me** on the
  request.
- The staff queue gains search, a project filter and a five-column list.

### axe-core 4.12.1 — 0 violations on every changed screen

| Screen | Viewport | Violations |
|---|---|---|
| guest list (finished row added) | 1346×906 | 0 |
| guest first visit (empty) | 1346×906 | 0 |
| guest list, finished filter | 1346×906 | 0 |
| staff list + toolbar | 1346×906 | 0 |
| staff review detail | 1346×906 | 0 |
| staff detail (awaiting guest) | 1346×906 | 0 |
| admin detail (assignment) | 1346×906 | 0 |
| viewer detail | 1346×906 | 0 |
| guest list | 375×812 | 0 |
| staff list + toolbar | 375×812 | 0 |

Raw output: `03-assessment/axe/axe-proto-r2-*.json`.

### Measurements

- `document.scrollWidth === innerWidth` at 375 px and 320 px on the guest and
  staff lists: no horizontal scroll from the toolbar or the extra legend row.
- Toolbar controls: search and project select 44 px high; legend rows 40 px at
  320 px; the two-column legend drops the percentage and wraps names instead of
  truncating them.
- The guest empty screen hides the overview: `#guest-empty .summary` count is 0.
- The delivered detail renders 0 elements with `.action`; the needs-review
  detail renders exactly Approve + Decline.
- Assignment is hidden for guest and viewer, visible for member and admin
  (`[data-manage]`).
- Search: "case studies" leaves one row, "bug" (a tag) leaves two, and no match
  shows the named empty line.

### Still not covered by the prototype

- The `finished` group and the `assignee_id` field are proposals; the API has
  neither today, so their server behaviour is specified, not tested.
- Assignment cannot be exercised against real data (no column to write to).
- Search filters the loaded page only; server-side search for 100+ rows is a
  Phase 08 decision (the queue already pages at 20).

---

## Revision round 3 — 2026-11-29

The gate on round 2 returned 5 annotations (1 on `persona-flows.md`, 4 on
prototype screenshots). What changed:

- A **Dark theme** switch (same `.dark` pairs as `apps/web/src/index.css`) and
  every persona rendered in both themes.
- The request row is a five-column line with a header: Request · Project ·
  Updated · Status · Tags.
- The staff queue drops the List / Grid switch and the stage accordions. It
  reuses the guest overview (donut + filtering legend) and the same flat,
  five-column list, ordered needs-review first.
- The "no requests yet" block no longer renders under a populated list; it is
  the first-visit screen only.
- The stepper shows a timestamp per reached step and the activity lists the
  events behind them, from submission to the current state.

### axe-core 4.12.1 — 0 violations, light and dark

| Screen | Viewport | Theme | Violations |
|---|---|---|---|
| guest list | 1346×906 | light | 0 |
| guest detail | 1346×906 | light | 0 |
| guest list | 1346×906 | dark | 0 |
| guest detail | 1346×906 | dark | 0 |
| staff list | 1346×906 | light | 0 |
| staff list | 1346×906 | dark | 0 |
| staff detail | 1346×906 | light | 0 |
| staff detail | 1346×906 | dark | 0 |
| new-request dialog (invalid) | 1346×906 | dark | 0 |
| guest list | 375×812 | light | 0 |
| guest list | 375×812 | dark | 0 |
| staff list | 375×812 | dark | 0 |

### Measurements

- `document.scrollWidth === innerWidth` at 375 px and 320 px, light and dark:
  the two-column legend and the five columns do not overflow.
- Column header and row share the same box at 1346 px (left 276 vs 277,
  right 1300 vs 1299) — the header is not a decorative line.
- The legend at 375 px drops the percentage and wraps the two long group names
  instead of clipping them.
- The staff queue is one flat list of 8 rows; there is no accordion left to
  expand.
- The dark palette keeps the donut strokes distinct: waiting `#a3a3a3`, in
  progress `#fbbf24`, awaiting `#60a5fa`, non-text graphics ≥3:1 on `#0a0a0a`.
- The new-request dialog on a populated list shows no empty-state block behind
  it.

### Still not covered by the prototype

- The theme switch is a review control; the product follows the app theme.
- Tag filtering is not built: the tags have their own column and cell so the
  next feature has a place to filter from.
- Server-side search for 100+ rows, `group=finished` and `assignee_id` remain
  Phase 08 items; the prototype uses static data.

---

## Revision round 4 — 2026-11-29

The gate on round 3 returned 5 annotations, all on the prototype. What changed:

- The guest badge is **Awaiting confirmation** in the legend, the row and the
  detail; it no longer stretches the status column past its neighbours.
- The new-request title field has a placeholder and a focused hint ("What needs
  to change, in one short line. Up to 200 characters.").
- Assignment moved to the **Needs review** screen. On Awaiting guest it is not
  rendered at all.
- Member picker = Unassigned + themselves. Admin/owner picker = every member.
  A viewer sees no picker.
- The staff list gained an **Assignee** column (six columns); the guest list
  stays at five.

### axe-core 4.12.1 — 0 violations

| Screen | Viewport | Theme | Violations |
|---|---|---|---|
| guest list + shorter badge | 1346×906 | light | 0 |
| guest detail | 1346×906 | light | 0 |
| new-request dialog (invalid) | 1346×906 | light | 0 |
| staff list + assignee column | 1346×906 | light | 0 |
| review detail + assignment | 1346×906 | light | 0 |
| review detail + assignment | 1346×906 | dark | 0 |
| staff list | 1346×906 | dark | 0 |
| admin list | 1346×906 | dark | 0 |
| admin review detail | 1346×906 | dark | 0 |
| viewer list | 1346×906 | dark | 0 |
| staff list | 375×812 | light | 0 |
| staff list | 375×812 | dark | 0 |
| guest list | 375×812 | light | 0 |

### Measurements

- Six staff columns at 1346 px: 334 / 112 / 80 / 168 / 112 / 120 px; header and
  row share the same box (left 260 vs 261, right 1300 vs 1299).
- The guest badge "Awaiting confirmation" is 168 px inside the 200 px status
  cell; the old "Awaiting your confirmation" was 202 px and ran into the cell
  edge. The staff column (168 px) carries "Awaiting guest" at 120 px.
- `document.scrollWidth === innerWidth` at 375 px and 320 px; the assignee line
  joins the stacked row on a phone.
- Member review screen options: Unassigned, Sam Rivera (you). Admin: those plus
  Mina Okafor and Diego Alvarez. Viewer: no `.assign` block.
- The awaiting-guest detail renders 0 `.assign` blocks.

### Still not covered

- Assignment against real data: no `assignee_id` column exists yet, so the
  control is static.
- The owner-vs-member permission is specified; only the UI difference is shown.
- Tag filtering and server-side search stay Phase 08.
