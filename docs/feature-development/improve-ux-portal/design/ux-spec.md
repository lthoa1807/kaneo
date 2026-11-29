# UX Specification: improve-ux-portal

Version: 1 | Status: DRAFT | Input: `requirement-spec.md` (G1 approved), approved UX handoff, prototype PR-01.

Design source: `design/prototype/index.html` (copy of the approved review prototype) and the persona walkthrough in `docs/ux-control/2026-11-28-intake-portal/04-improvements/persona-flows.md`. Per-persona steps: `design/user-flow.md`; components and measurements: `design/ui-spec.md`.

## 1. Principles

1. **The API decides, the UI explains.** Any 403/404/409 leaves a named state and a way forward. No control exists only to be disabled.
2. **One screen answers one question.** The overview answers "what is the shape of my demand?"; the list answers "which request?"; the detail answers "what is happening with this one?".
3. **Guest language, staff language.** Guests read *You / Team*, "Awaiting confirmation", "Confirm delivery", "Need feedback". Staff read requester, assignee, triage actions, linked tasks. The same state never has two names on one surface.
4. **Nothing hides without a count.** Every group and filter keeps its number, including 0; a hidden count is a bug, a wrong 0 is worse (show a dash instead).
5. **Small screens are the default case, not the fallback.** 375 px is the design width for stacked rows; 320 px must not scroll sideways.
6. Reuse the existing design system (tokens, Button, Badge, Dialog, Select, Skeleton, donut). No new palette, dependency or second language.

## 2. Personas and their UX rules

### P01 Guest (`identityKind = guest`, ownership-scoped)

- Lands on **My requests**: one `h1` ("My requests"), optional project subheading, overview (donut + legend), then the list.
- Legend is the filter: *Waiting for review*, *In progress*, *Awaiting confirmation*, *All requests*, plus the non-ring row **Completed or declined**. Selecting a group filters the list; the selected state is `aria-pressed`.
- First visit (zero requests ever) shows the explanation screen with the primary action, never an empty list with a donut of zeros.
- Empty group or filter says which group is empty and offers *All requests*.
- Detail: title, badge, stepper (one current step), description, then the action that belongs to the current status — `Confirm delivery` / `Need feedback` for `delivered`, nothing for terminal states, "Waiting for Team" text where the guest owes nothing.
- A guest never sees assignee, requester identity, linked tasks, staff names or project internals.

### P02 Intake manager (`manage`, member)

- Same shell and overview as the guest, staff language: queue, search, project filter, six columns including assignee.
- Detail: requester row, request body, activity labelled by reader (guest feedback vs staff note), linked tasks with per-task state and progress, then the actions legal for the status.
- On `triaged` the assignee control is present; elsewhere it is absent, not disabled.
- No action exists that the API would answer with 409.

### P03 Viewer (`read`, no `manage`)

- Sees the queue and can open any request in accessible projects, read-only.
- No action row at all (not disabled), no assignment control, no note dialogs.
- The read-only state is stated in plain text above the overview, visible at 375 px.

### P04 Workspace owner/admin (`owner`/`admin`)

- Queue defaults to *All projects*; may switch project.
- Assignee picker offers *Unassigned* plus every workspace member; the member picker offers *Unassigned* plus self only.
- Otherwise identical to P02.

## 3. State matrix

| Screen | Default | Loading | Empty | Error |
|---|---|---|---|---|
| Guest portal list | overview + rows | skeleton at final summary/row height | first visit (zero ever) or group-specific empty | shell kept, retry + back |
| Legend / counts | four ring groups + finished row with counts | counts omitted until known (no zeros) | counts stay, including 0 | dash instead of a wrong 0 |
| Guest detail | badge, stepper, body, legal action | skeleton rows for body/activity | no activity → explained, not blank | body visible, activity retry |
| New request dialog | enabled Send | pending, duplicate submit blocked | — | field error naming the field, dialog stays open |
| Staff queue | overview + search + project filter + rows | skeleton rows | "no requests in this project/scope" | retry, filters preserved |
| Staff detail | requester, activity, tasks, actions | skeleton sections | no tasks → section explained | sections fail independently |
| Assignment | picker on `triaged` only | pending on save | *Unassigned* explicit | permission message, value unchanged |
| Denied / missing | explanation + return action | — | — | retry + back |

## 4. Copy rules

- New/changed keys live under `intake.*`; `i18n:check` must pass.
- Guest `delivered` reads **Awaiting confirmation** in legend, row badge, detail banner and stepper: `intake.portal.group.awaiting` and `intake.portal.bannerTitle` (not only the prototype).
- "Completed" (guest, finished rows) is the terminal label of `confirmed`; the stepper's final step uses the same name.
- Validation is on attempt: "Enter a title" / "Describe what needs to change", associated with the field; no disabled primary button without an explanation.
- Conflict (409): "This request is now <status>." + reload action.
- Permission (403): "You do not have access to change this request."
- Not found (404): "This request is not available." + back to My requests.
- Assignment: "Assigned to", "Unassigned", "Only the project owner can assign someone else" (member case).

## 5. Interaction and feedback

- Every mutation invalidates detail, list, counts and activity keys; the visible state changes without a reload.
- Pending actions show a pending label and block duplicates.
- Focus: dialog open → first field; dialog close → trigger; view change → the screen `h1`; stepper reachable by Tab and PageDown/arrows.
- Reduced motion: no state change depends on animation; honour `prefers-reduced-motion`.
- Filters and search are per visit (no URL contract this round).

## 6. Accessibility

- axe: 0 violations on guest list/detail, staff list/detail and the dialog, light and dark, 1346 px and 375 px.
- No `region` violations on the three primary screens; auxiliary shell content inside a landmark.
- Legend rows are real buttons with `aria-pressed` and an accessible name including the count; the finished row is outside the ring (hollow swatch + separator) and carries no percentage.
- Stepper is an `<ol>`; current step is text + `aria-current="step"`, never colour alone; terminal states keep one current step.
- Column headers stay real (no `aria-hidden`) because stacked rows do not repeat labels; the assignee cell text is "Unassigned" when empty.
- Touch targets ≥44×44 px; focus ring visible on every interactive element.
- Status changes are not announced twice; only "awaiting your confirmation" may be a polite live region.

## 7. Technical constraints (Modern Web Guidance)

- **Dialogs:** the app uses the Base UI `Dialog` primitive, which owns modality and background scroll locking. Do **not** add `overflow: hidden` / `position: fixed` to `html` or `body` to lock scroll (guide: it removes the scrollbar, shifts layout and can break sticky elements). Verify instead that header/footer actions stay inside `100dvh` at 320×568 with the body scrolling.
- **Responsive row layout:** use container queries for the row/collapse behaviour (the list sits inside a shell that can be narrower than the viewport); media queries remain for input device (`pointer: coarse`) and theme.
- **Target sizes:** 44 px minimum under `pointer: coarse`, 24 px otherwise, expressed once as a custom property rather than per component.
- **Text:** `text-wrap: balance` on headings, `overflow-wrap: break-word` on titles; no ellipsis on headings; `min-block-size` instead of fixed heights so long text and OS text scaling do not clip.
- **No horizontal page scroll:** the list may scroll its own container at narrow widths only if it also becomes keyboard-scrollable (`tabindex="0"`, labelled region); target is no horizontal scroll at all at 375/320.

## 8. Deviations

- **Hallmark not used** for the prototype: this feature applies an already-approved design to existing components; Hallmark forbids restyling an existing design unasked.
- **Prototype is a copy** of the G2-reviewed artifact `docs/ux-control/2026-11-28-intake-portal/04-improvements/prototype/index.html`; the review copy stays the reference and is not edited by implementation phases.
- **Screenshot evidence** (121 PNGs) is gitignored and not part of `design/`; the prototype regenerates those screens.

## 9. Open points

None. UX-02 scope (project-wide `read`) is settled in `requirement-spec.md`.
