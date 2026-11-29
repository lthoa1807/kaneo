# UX Improvement Specification — Intake Portal

Phase 08 — developer handoff, 2026-11-29
Feature: Intake Portal (guest request tracking) in the Kaneo web app.
Sources: approved `03-assessment/consolidated-assessment.md` (F-001 … F-026),
`04-improvements/improvement-proposals.md` (IMP-01 … IMP-13), approved
`04-improvements/persona-flows.md`, `04-improvements/design-decisions.md`,
`04-improvements/validation-report.md`, `00-context/business-constraints.md`,
and prototype PR-01 (`04-improvements/prototype/index.html`).

This document is the implementation contract. Evidence, screenshots and
reasoning live in the artifacts above and are referenced by ID; they are not
repeated here.

---

## How to read a requirement

- **Requirement ID** — UX-01 … UX-13, one per approved proposal.
- **Finding** — the assessment ID(s) the requirement closes.
- **Prototype** — the persona, step and screenshot that show the intended
  result. "Spec only" means the behaviour cannot be expressed in a static page.
- **Prototype ID** — PR-01 for every item in this round.
- **Acceptance criteria** — verifiable statements, not intentions.
- **States** — what must exist for default / loading / empty / error.
- **Responsive & a11y** — the parts that must not be dropped on small screens or
  for assistive technology.
- **Constraints** — the boundary the implementation must not cross.

Prototype steps are defined in `04-improvements/persona-flows.md`:
P01 = guest, P02 = member/manager, P03 = viewer, P04 = admin/owner.

---

## Cross-cutting rules (apply to every requirement)

1. **The API is the authorization boundary.** Hiding a control is never the
   check. A request the API rejects (404 foreign request, 403 permission, 409
   illegal transition) must leave the UI in a recoverable state, not a dead end.
2. **Guest privacy.** A guest response or screen never contains another guest's
   request, staff names, e-mails, linked tasks or project internals. The
   requester row is staff-only.
3. **Copy.** All user-facing strings go through `i18n/en-US.json` under
   `intake.*`. Guest actor wording stays **You / Team**; no status-machine
   jargon. Actions describe intent ("Confirm delivery", "Need feedback").
4. **Design system.** Reuse the existing tokens and components (Button, Badge,
   Dialog, Skeleton, donut summary, stepper). No new palette, no new dependency,
   no second design language.
5. **Performance.** One aggregate per list; counts come from the server on the
   same access/project scope and never depend on pagination or the selected
   group. Do not add N+1 calls or load task/project data into the guest portal.
6. **Realtime.** Existing events plus query invalidation are sufficient; no new
   service, Redis stays optional, no polling faster than today.
7. **Reduced motion.** Honour `prefers-reduced-motion`; no motion is required to
   understand a state change.

---

## UX-01 — Mobile and keyboard reachability

- **Requirement:** The portal is fully usable on a phone and from a keyboard.
  The New request sheet keeps its actions inside the viewport at any height;
  narrow lists show full titles and status in stacked rows; detail content is
  reachable with Tab, arrows and PageDown.
- **Finding:** F-007 (High), F-015, F-019 (High).
- **Prototype:** PR-01 · P01 steps 1–3, P02 step 1, mobile section.
- **Business description:** A guest on a phone must be able to send a request
  and follow it. A keyboard user must reach the stepper and activity without a
  mouse.
- **Acceptance criteria:**
  1. At 375×812 and 320×568 the New request dialog's Send and Cancel are visible
     without scrolling and work with touch and keyboard.
  2. At 375 px list titles are not truncated; every row shows status and updated
     time; interactive targets are ≥44×44 px.
  3. From a fresh page, Tab reaches the request detail content, the focus ring is
     visible, and PageDown/arrow keys reach the stepper.
  4. axe reports no `scrollable-region-focusable` on guest or staff detail; no
     horizontal scroll at 375 px or 320 px.
- **States:**
  - default: list and detail at 375/320;
  - loading: skeleton keeps the row height so the viewport does not jump;
  - empty: first-visit screen (UX-04) inside the same shell;
  - error: invalid submit keeps the dialog open (UX-03); failed load keeps the
    back action.
- **Responsive & a11y:** dialog uses `max-height: 100dvh`, fixed header/footer,
  scrolling body; list reflows at ≤860 px to title/status + meta + assignee +
  tags; detail uses document scroll inside `<main>`; focus moves to the screen
  `h1` on view change and returns to the trigger on dialog close.
- **Constraints:** no `tabindex` patch on a nested scroll region; no second
  mobile-only route.

---

## UX-02 — Read-only staff intake scope

- **Requirement:** A staff member with `intakeRequest:read` and no `manage`
  sees the intake queue and can open requests in projects they can access, with
  no action controls. Guests remain ownership-scoped.
- **Finding:** F-001 (High).
- **Prototype:** PR-01 · P03 steps 1–2.
- **Business description:** Read-only staff must be able to read demand without
  being able to change it. Today the same "not a manager" rule gives them an
  empty portal and "Not Found".
- **Acceptance criteria:**
  1. A viewer in a workspace with requests sees the intake entry and a non-empty
     list scoped to accessible projects.
  2. A viewer can open a request detail and sees no triage/deliver/attach or
     assignment control; a direct transition call returns the permission error.
  3. A guest remains ownership-scoped: another guest's request is 404/redirect.
  4. An integration test covers viewer list scope and guest isolation.
- **States:** default list/detail; loading; empty when the accessible projects
  truly have no requests; error 403/404 shows the recovery screen from UX-06.
- **Responsive & a11y:** same list and detail layout as a member; the read-only
  note is plain text above the overview, visible at 375 px; no action row is
  rendered at all (not merely disabled).
- **Constraints:** the scope query keys off identity kind (guest) and permission
  (read), not `manage` alone. Hiding buttons is not authorization.
- **Open decision:** widen `read` to project-wide (recommended) or remove
  `intakeRequest:read` from the viewer role. The implementation must not start
  before this is chosen; both options satisfy the criteria above.

---

## UX-03 — Action feedback, validation and freshness

- **Requirement:** The guest learns what is missing before submitting and sees
  the result of every action immediately. No primary action is disabled without
  an explanation; no screen stays stale after a transition.
- **Finding:** F-008, F-009, F-012.
- **Prototype:** PR-01 · P01 steps 2–3.
- **Business description:** A guest who sends a request or confirms delivery
  must see that it worked, and a conflict must name the state that won.
- **Acceptance criteria:**
  1. After Confirm or Send feedback the detail reflects the new status and
     activity within 1 s; list and summary counts update without reload.
  2. Submitting with an empty required field shows a message naming the field;
     no silent disabled primary button.
  3. The stale-transition message names the request's current status.
- **States:**
  - default: enabled Send request, enabled Confirm/Need feedback;
  - loading: pressed action shows a pending state, duplicate submit blocked;
  - empty: first-visit screen; no disabled-from-open button;
  - error: field error on empty title; conflict message with the current status
    and a reload/retry action.
- **Responsive & a11y:** error is programmatically associated (`aria-describedby`)
  and referenced by `aria-invalid`; focus moves to the invalid field; the error
  clears when the field becomes valid; status updates are not announced more
  than once (only "awaiting your confirmation" may be a polite live region).
- **Constraints:** validation happens on attempt, not by disabling the button;
  invalidation on success covers detail, list, counts and activity keys.

---

## UX-04 — Empty, loading and group states

- **Requirement:** Every empty and loading state names its scope. A first-time
  guest sees an explanation and the primary action; an empty group/filter never
  reads like an empty workspace; group counts stay visible; the skeleton matches
  the final geometry.
- **Finding:** F-006, F-010, F-011, F-018.
- **Prototype:** PR-01 · P01 steps 1/1b, P02 step 1.
- **Business description:** "Nothing here" must distinguish "you have never sent
  anything", "this group is empty" and "this filter matched nothing", so the
  user knows what to do next.
- **Acceptance criteria:**
  1. With no requests the summary stays hidden and the empty portal explains
     what a request is and offers New request.
  2. Each empty group or filter names itself; never "No requests yet" alone.
  3. Every legend group keeps a count, including 0; no group is hidden.
  4. Skeleton and final summary differ by ≤4 px in height; a created request is
     the first row of its group.
- **States:**
  - default: populated list with summary;
  - loading: skeleton at the final summary/row height;
  - empty: first visit (zero requests, not zero open) and per-filter no-match;
  - error: load failure keeps the shell and offers retry/back.
- **Responsive & a11y:** the empty block is a separate screen, never rendered
  under a populated list; at 375 px group names wrap instead of clipping; the
  no-match message is associated with the search field.
- **Constraints:** empty string must be scope-specific; the donut stays the
  only at-a-glance summary and the legend stays the filter.

---

## UX-05 — Staff context on a request

- **Requirement:** The staff detail names who submitted the request, labels
  activity by reader-relative actor, and presents linked tasks with per-task
  state and progress.
- **Finding:** F-002, F-003, F-013, F-016.
- **Prototype:** PR-01 · P02 steps 2a/2b.
- **Business description:** A manager cannot decide without knowing who asked
  and who said what; "Team sent feedback" is the guest's view and mislabels the
  guest's own note on the staff screen.
- **Acceptance criteria:**
  1. Staff detail shows who submitted the request; the guest detail and the API
     response do not.
  2. A guest revision note on staff detail is labelled as guest feedback; a
     staff note is not.
  3. One approval produces exactly one activity entry.
  4. Linked tasks render as a separated section with each task's state and a
     progress summary.
- **States:** default (requester + activity + tasks); loading (skeleton rows);
  empty (no activity/tasks → section hidden or explained, not a blank block);
  error (activity fails → request body still visible with retry).
- **Responsive & a11y:** requester row wraps at 375 px; linked-task state is
  text, not colour alone; the section heading is a real heading.
- **Constraints:** requester identity must not leak into guest responses; task
  attach stays limited to approved / in progress / needs revision.

---

## UX-06 — Guest surface boundaries and denial recovery

- **Requirement:** A guest who reaches staff-only routes lands on My requests;
  a denied or missing page explains and offers a way back; a foreign request URL
  resolves to not-found without data.
- **Finding:** F-004, F-014.
- **Prototype:** spec only (routing).
- **Business description:** An empty settings form tells a guest they are in the
  wrong place; a bare Not Found with no exit is a dead end.
- **Acceptance criteria:**
  1. A guest opening `/members` or workspace settings lands on My requests,
     never on an empty settings form.
  2. A denied or missing page shows a return action; foreign request URLs still
     resolve to not-found without data.
- **States:** denied route (explanation + return); missing route (same); guest
  on a staff route (redirect); server error (retry/back).
- **Responsive & a11y:** the recovery action is the first focusable element
  after the heading; heading is an `h1`; page title names the outcome.
- **Constraints:** guard at the route boundary by identity kind, not in each
  page; no data is fetched for a request the caller may not read.

---

## UX-07 — One name and one current step per state

- **Requirement:** Each request state has one name used by the chip, stepper and
  activity; the stepper always marks exactly one current step, including
  terminal states.
- **Finding:** F-005, F-020.
- **Prototype:** PR-01 · P01 step 2, P02 step 2b.
- **Business description:** "Confirmed" and "Completed" for the same end state
  makes users doubt whether the request is done.
- **Acceptance criteria:**
  1. In `confirmed`, exactly one step has `aria-current="step"` and its label
     matches the status chip.
  2. `needs_revision` still marks step 3 with its note; `rejected` still renders
     the terminal branch.
  3. i18n check passes; no untranslated string.
  4. The guest label for `delivered` is **Awaiting confirmation** in the legend,
     row badge, detail banner and stepper; change `intake.portal.group.awaiting`
     and `intake.portal.bannerTitle` in `i18n/en-US.json`, not only the
     prototype.
- **States:** every status (new, triaged, rejected, approved, in progress,
  delivered, needs revision, confirmed) has one current step; terminal states
  keep the last step current, not all-done.
- **Responsive & a11y:** stepper is an `<ol>`; current step is text + attribute,
  not colour alone; at ≤639 px it stacks vertically with timestamps intact.
- **Constraints:** do not rename statuses for one surface only; the i18n keys
  are the source.

---

## UX-08 — Shell landmarks and contrast

- **Requirement:** Auxiliary shell content sits inside a landmark; the
  screen-reader-only toggle label is inside its control; the staff detail header
  tab link meets 4.5:1 in both themes.
- **Finding:** F-021, F-022.
- **Prototype:** spec only for the landmarks; dark palette evidence in
  `persona-flows.md` → Dark theme.
- **Business description:** Keyboard and screen-reader users must be able to
  navigate the shell; low-contrast links are unreadable in one of the two
  themes.
- **Acceptance criteria:**
  1. axe `region` reports no nodes on guest list, staff list and detail.
  2. axe `color-contrast` passes on the staff detail header in light and dark;
     a manual spot check confirms 4.5:1.
- **States:** both themes; every primary screen; no state changes the landmark
  structure.
- **Responsive & a11y:** the fix must hold at 375 px; focus order is unchanged;
  the toggle's accessible name describes the action.
- **Constraints:** fix the shared shell, not the portal page; use existing
  foreground tokens, no one-off colour.

---

## UX-09 — Project scope in the portal heading

- **Requirement:** A project-scoped portal names the project under the stable
  "My requests" heading; the workspace-wide portal does not claim a project.
- **Finding:** F-017.
- **Prototype:** PR-01 · P01 step 1.
- **Business description:** A guest cannot tell which project the counts belong
  to when both routes share a heading.
- **Acceptance criteria:**
  1. The project-scoped portal shows the project name; the all-projects portal
     does not claim one.
  2. At 375 px a long name truncates with an accessible full name.
- **States:** project scope; workspace scope; long project name; loading (count
  omitted until known).
- **Responsive & a11y:** the subheading is not the `h1`; truncation uses
  `title`/`aria-label` with the full name; the link to the project portal (when
  present) is a real link.
- **Constraints:** do not branch the page title; one `h1` per screen.

---

## UX-10 — Finished requests are reachable and counted

- **Requirement:** The guest overview keeps the open-work donut and adds a
  **Completed or declined** filter row with a count; selecting it returns
  `confirmed` + `rejected`.
- **Finding:** F-023.
- **Prototype:** PR-01 · P01 step 1c.
- **Business description:** A guest asking "what happened to the one you
  finished?" needs an answer without opening every row.
- **Acceptance criteria:**
  1. The legend always lists the finished count, including 0, and selecting it
     returns exactly `confirmed` + `rejected`.
  2. The donut centre and the three percentages never include finished requests.
  3. Finished rows carry "Completed" or "Declined", never an open-group label.
  4. A guest with only finished requests sees the list and the overview, not the
     first-visit empty screen.
- **States:** mixed list; finished-only filter; zero finished; loading count;
  error count unavailable (row hidden or shows a dash, never a wrong 0).
- **Responsive & a11y:** the row is a real button with `aria-pressed` and an
  accessible name including the count; a hollow swatch plus a separator marks it
  as outside the ring; no percentage for finished work.
- **Constraints:** server adds `group=finished` and a `finished` count; no second
  route or history page; terminal states stay terminal.

---

## UX-11 — Steerable staff queue

- **Requirement:** The staff queue uses the same overview and flat list as the
  guest portal, with search, a project filter, an assignee column and API-group
  counts. Columns are Request · Project · Updated · Status · Assignee · Tags.
- **Finding:** F-024.
- **Prototype:** PR-01 · P02 step 1, P03 step 1, P04 step 1.
- **Business description:** 100+ requests in one scroll cannot be worked. A
  manager needs to narrow by text, project and group, and see who owns a row.
- **Acceptance criteria:**
  1. Search narrows by title, requester and tag within the current project filter
     and states when nothing matches.
  2. The row and its column header agree: request, project, updated, status,
     assignee, tags. Columns collapse to title/status/meta/assignee/tags at
     860 px and below.
  3. The legend groups match the API: Needs review = `new` + `triaged`,
     In progress = `approved` + `in_progress` + `needs_revision`,
     Awaiting guest = `delivered`, Completed or declined = `confirmed` +
     `rejected`.
  4. On a request-heavy project (100+) the first screen stays scannable and has
     no horizontal scroll at 375 px or 320 px.
  5. Filter and search are per visit; they do not change the API contract beyond
     the existing `projectId` / `status` / `group` query.
- **States:** default queue; filtered; search no-match; zero rows in the
  workspace; loading; error; admin (All projects) vs member (project-scoped).
- **Responsive & a11y:** search is `type="search"` with a visible label; the
  project select is labelled; assignee is text with "Unassigned" explicit; tags
  are text chips, not colour-only; 44 px controls.
- **Constraints:** no grid/card view and no stage accordions this round; counts
  stay in the legend; one flat list must be fast with 100+ rows (pagination
  stays at 20; server-side search is a Phase 08 follow-up decision, not part of
  this acceptance).

---

## UX-12 — Actions follow the lifecycle

- **Requirement:** The action row is derived from the request status. Only legal
  transitions are offered, and a state with no action explains who is awaited.
- **Finding:** F-025.
- **Prototype:** PR-01 · P02 steps 2a/2b.
- **Business description:** Offering Approve on a delivered request invites a
  409 and makes the primary action a dead end.
- **Acceptance criteria:**
  1. For each status, the rendered actions are exactly the `manage` transitions
     legal from it; no button can produce a 409 by itself.
  2. A delivered request shows no Approve / Decline / Attach, and says it is
     waiting for the guest.
  3. Attach task appears only for approved, in progress and needs revision.
  4. The viewer and admin see the same rule; the viewer gets none of it.
- **States:** new, triaged, approved, in progress, needs revision, delivered,
  confirmed, rejected; note-required dialog for Decline and revision; conflict
  on a stale action.
- **Responsive & a11y:** actions wrap above 44 px height; the note-required
  dialog traps focus and returns it; the waiting note is text, not an empty gap.
- **Constraints:** client mirrors `TRANSITIONS`; server remains the guard;
  terminal states have no action; note requirements match the server.

---

## UX-13 — Owner view and per-request assignee

- **Requirement:** An owner/admin sees the queue across projects and can assign
  any member to a request at the Reviewed (`triaged`) step; a member can only
  assign themselves. The staff list shows the assignee; the guest portal never
  does.
- **Finding:** F-026.
- **Prototype:** PR-01 · P04 steps 1/2, P02 step 2a, P02 step 1 (column).
- **Business description:** A shared inbox needs an owner per request, and only
  the project owner should be able to put someone else's name on it.
- **Acceptance criteria:**
  1. The owner can set any member or clear the assignee; a member can only set
     themselves (or clear their own name); a viewer cannot. The API refuses the
     rest.
  2. The control renders only on `triaged` (Reviewed); it is absent on new,
     approved, in progress, delivered and finished.
  3. Assignment does not change status, the stepper, or who may confirm.
  4. The staff queue shows the assignee column; the guest portal never does, and
     the project filter defaults to All projects for an admin while staying
     project-scoped for a member.
  5. Reassigning writes one activity entry naming the actor and both names.
  6. Migration is additive and nullable: existing requests stay valid.
- **States:** unassigned; assigned to self; assigned to someone else (owner
  only); picker options filtered by role; no picker after review; request with
  no assignee in the queue shows "Unassigned".
- **Responsive & a11y:** the picker has a visible label; option lists are
  keyboard operable; the assignee line joins the stacked row at ≤860 px; the
  column header is hidden from assistive tech only if each cell repeats its
  label (otherwise keep the header real).
- **Constraints / data change:** add nullable `intake_request.assignee_id`
  (FK to user, indexed with status) and `PATCH /intake/requests/:id/assignee`,
  plus `assignee` on the response and one activity event. This is the only
  schema change in the round; the owner asked for the column and the permission
  rule in review round 4 (2026-11-29), and this gate is where the schema is
  approved. No other table changes, no backfill.
- **Permission boundary:** owner = project owner/workspace admin with the
  intake manage permission; member = `manage` but not owner. The API must
  compare the target user id for the member case, not only the permission.

---

## Traceability

| Requirement | Proposal | Findings | Prototype |
|---|---|---|---|
| UX-01 | IMP-01 | F-007, F-015, F-019 | P01 1–3, P02 1, mobile |
| UX-02 | IMP-02 | F-001 | P03 1–2 |
| UX-03 | IMP-03 | F-008, F-009, F-012 | P01 2–3 |
| UX-04 | IMP-04 | F-006, F-010, F-011, F-018 | P01 1/1b, P02 1 |
| UX-05 | IMP-05 | F-002, F-003, F-013, F-016 | P02 2a/2b |
| UX-06 | IMP-06 | F-004, F-014 | spec only |
| UX-07 | IMP-07 | F-005, F-020 | P01 2, P02 2b |
| UX-08 | IMP-08 | F-021, F-022 | shell + dark |
| UX-09 | IMP-09 | F-017 | P01 1 |
| UX-10 | IMP-10 | F-023 | P01 1c |
| UX-11 | IMP-11 | F-024 | P02 1, P03 1, P04 1 |
| UX-12 | IMP-12 | F-025 | P02 2a/2b |
| UX-13 | IMP-13 | F-026 | P04 1/2, P02 2a |

All 26 findings are covered: F-001 … F-026 map to UX-01 … UX-13 with no
orphan. Findings F-023 … F-026 were raised on the prototype and approved with
IMP-10 … IMP-13.

## Suggested implementation order

1. UX-03, UX-04, UX-07 — copy/states/stepper, no schema, unblocks the rest.
2. UX-01 — responsive + keyboard pass on the shared list, detail and dialog.
3. UX-05, UX-12 — staff context and lifecycle-driven actions (same detail file).
4. UX-09, UX-10, UX-11 — portal heading, finished filter, staff queue and
   summary counts.
5. UX-13 — migration + endpoint + assignment UI (only after the permission
   rule is in the API).
6. UX-02 — scope decision first, then list/detail access + integration test.
7. UX-06, UX-08 — route guard and shell landmarks/contrast.

Backend work that is not UI: `group=finished` + count (UX-10), server-side
search for 100+ rows (UX-11 follow-up), `assignee_id` + endpoint (UX-13),
viewer scope (UX-02).

## Open decisions

1. **UX-02 viewer scope** — widen `read` to project-wide (recommended) or remove
   `intakeRequest:read` from the viewer role. Blocks UX-02 only.
2. **UX-11 server-side search** — the prototype filters the loaded page. With
   100+ rows and page size 20, decide in implementation whether search becomes a
   server query parameter. Not required by this spec's acceptance criteria.
3. **UX-08 contrast spot check** — needs a run in both themes once the token
   change lands; axe cannot evaluate most `oklch` values automatically.

## Definition of done

- Every acceptance criterion has a focused test (component or API integration)
  or a browser check recorded in the PR, per the repo's verification rules.
- axe (light + dark, 1346 and 375) reports 0 violations on guest list/detail,
  staff list/detail and the new-request dialog.
- `i18n:check`, lint and typecheck for the touched packages pass; migrations are
  additive and reviewed.
- No regression to guest isolation, terminal states, attach rules or self-host
  without Redis.
