# Improvement Proposals — Before / After

Phase 07.1–07.3 — 2026-11-29
Inputs: approved `03-assessment/consolidated-assessment.md`,
`00-context/business-constraints.md`. Presentation: every proposal shows the
**current state with its evidence image**, then the **proposed prototype** with
an explanation of what changed and why.

Priority order is the improvement order, not the screen order.

## Scope — what this changes and what it leaves alone

This is **not** a redesign of Kaneo. The design system (tokens, `Button`,
`Badge`, `Dialog`, `Skeleton`, the stepper, the donut summary) is kept; only the
surfaces named by the findings change. Everything not listed below stays as it
is today: projects, tasks, inbox, members, settings, mobile app.

| Persona | Sidebar | Page title | Actions on a request |
|---|---|---|---|
| Guest | My requests only | My requests + overview donut | New request, confirm, send feedback |
| Member | Search, Overview, Inbox, My tasks, **Intake**, Members, Projects | Intake + donut/legend + queue toolbar + flat list with assignee | triage, deliver, attach task, assign self |
| Viewer | same staff sidebar, Intake included | Intake (read-only note) | none |
| Admin (owner) | same staff sidebar, all projects | Intake, project filter on All projects | same as member + assign any member, across projects |

So the navigation is **not** one menu for every user: the menu, the title and
the actions change per persona, while the rows, badges and stepper are the same
components. The prototype demonstrates this with a persona switch in the
sidebar.

**The list and the request detail are two separate screens, not one page:** the
user opens the list (step 1), clicks a row, lands on the request (step 2), and
uses the "← back" link to return. The screen-by-screen walkthrough with one
image per step is in [`persona-flows.md`](./persona-flows.md); the images below
are the same steps, kept next to the proposal they belong to.

| Order | Proposal | Findings | Severity | Prototype |
|---|---|---|---|---|
| 1 | IMP-01 Mobile & keyboard reachability | F-007, F-015, F-019 | High | Yes |
| 2 | IMP-02 Viewer intake scope | F-001 | High | Yes (list + nav) |
| 3 | IMP-03 Action feedback & validation | F-008, F-009, F-012 | Medium | Yes |
| 4 | IMP-04 Empty, loading and stage states | F-006, F-010, F-011, F-018 | Medium | Yes (list/legend) |
| 5 | IMP-05 Staff context on a request | F-002, F-003, F-013, F-016 | Medium | Yes |
| 6 | IMP-06 Guest surface boundaries & recovery | F-004, F-014 | Medium | No (routing) |
| 7 | IMP-07 Stepper semantics | F-005, F-020 | Medium | Yes |
| 8 | IMP-08 Shell landmarks & contrast | F-021, F-022 | Medium | No (theme) |
| 9 | IMP-09 Project-scoped heading | F-017 | Low | Yes |
| 10 | IMP-10 Guest access to finished requests | F-023 | Medium | Yes |
| 11 | IMP-11 Queue controls for volume | F-024 | Medium | Yes |
| 12 | IMP-12 Actions that the lifecycle allows | F-025 | Medium | Yes |
| 13 | IMP-13 Owner view and assignment | F-026 | Medium | Yes |

---

## IMP-01 — Make the portal usable on a phone and from a keyboard

### Before — High · F-007, F-015, F-019

At 375 px the sheet is 533 px tall while its content is 645 px: **Send request**
(y = 829) and **Cancel** (y = 873) sit below the 812 px viewport and nothing
scrolls. Titles truncate to "A…", "Contact f…" and the table header wraps out of
alignment. On desktop the detail page's scroll wrapper is not focusable, so
keyboard users never reach the stepper or activity.

![Before — mobile list: truncated titles, misaligned header](before-after/before-01a-mobile-list.png)
![Before — mobile new request: actions below the viewport](before-after/before-01b-mobile-form.png)
![Before — detail page: scroll container has no focus target](before-after/before-01c-detail-scroll.png)

### After — prototype PR-01

The sheet becomes a real dialog with a **fixed header and footer** and only the
body scrolling; the list drops the table below 640 px and becomes a two-line
row (title, then project · updated · status); the detail page uses the document
scroll inside `<main>`, so there is no unfocusable scroll region left.

![After — step 1 on a phone: full titles, status visible, 101 px rows](flow/flow-mobile-guest-step1-list.png)
![After — step 2 on a phone: stepper and activity reachable](flow/flow-mobile-guest-step2-detail.png)
![After — step 3 at 320×568: both actions inside the viewport](flow/flow-mobile-dialog-320.png)

**What changed and why**

- The old sheet was positioned inside the page's scroll container, so its
  height followed the content, not the viewport. `max-height: 100dvh` + a
  scrolling body + a footer in flow makes the primary action always reachable,
  at any viewport height.
- A table cannot hold four columns at 375 px without clipping; the stacked row
  keeps the same information (title, project, updated, status) and gives 101 px
  tall rows, above the 44 px target minimum.
- Removing the nested `overflow-y-auto` wrapper removes the F-019 violation at
  its source instead of adding `tabindex` to a scroll region.

**Acceptance criteria**

1. At 375×812 and 320×568 the New request dialog's Send and Cancel are visible
   without scrolling and both work with touch and keyboard.
2. At 375 px list titles are not truncated; every row shows status and updated
   time; interactive targets are ≥44×44 px.
3. From a fresh page, Tab reaches the request detail content, the focus ring is
   visible, and PageDown/arrow keys reach the stepper.
4. axe reports no `scrollable-region-focusable` on guest or staff detail; no
   horizontal scroll at 375 px.

---

## IMP-02 — Give the read-only staff role a working intake view

### Before — High · F-001

A viewer holds `intakeRequest:read` but no `manage`, and the API scopes every
non-manager to their own requests. The workspace has 114 requests; the viewer
sees **0** and "No requests yet", has no Intake entry in the sidebar, and a
valid request URL renders a bare "Not Found".

![Before — viewer intake list is empty](before-after/before-02a-viewer-list.png)
![Before — viewer opening a valid request gets Not Found](before-after/before-02b-viewer-detail.png)

### After — prototype PR-01, viewer persona

The viewer gets the same staff intake page as a member — Intake in the sidebar,
the same overview and list with the requester named in each row — but no action
buttons are rendered, and a one-line note states the read-only scope.

![After — step 1: the viewer sees the intake queue, read-only](flow/flow-viewer-step1-intake.png)
![After — step 2: the same detail as a member, without action buttons](flow/flow-viewer-step2-detail.png)

The screenshot is the prototype with the Viewer persona selected; the list
content itself is still server work (scope query), which the static page cannot
prove.

**What changed and why**

- The root cause is one rule applied to two different identities: "not a
  manager ⇒ own requests only" is right for guests and wrong for read-only
  staff. The scope must key off identity (guest) and permission (read), not off
  `manage` alone.
- Hiding actions is not authorization: transitions must still return the
  permission error for a read-only role.

**Acceptance criteria**

1. A viewer in a workspace with requests sees the intake entry and a non-empty
   list scoped to accessible projects.
2. A viewer can open a request detail and sees no triage/deliver/attach action;
   a direct transition call returns the permission error.
3. A guest remains ownership-scoped: another guest's request is 404/redirect.
4. An integration test covers viewer list scope and guest isolation.

**Open decision (needs your call):** widen `read` to project-wide, or remove
`intakeRequest:read` from the viewer role. The proposal recommends widening.

---

## IMP-03 — Tell the guest what happened after an action, and why a button is disabled

### Before — Medium · F-008, F-009, F-012

"Send request" is disabled from the moment the dialog opens and nothing says
why; a whitespace-only title leaves it disabled with no field error. After
confirming or sending feedback the detail page and the list stay stale for
15–30 s (or until reload). A stale transition says "Someone else just changed
this request. Reloading." without naming the status it became.

![Before — empty dialog, disabled primary button, no reason given](before-after/before-03a-disabled-submit.png)
![Before — conflict message without the resulting status](before-after/before-03b-conflict.png)

### After — prototype PR-01

The button is always enabled; an empty submit keeps the dialog open, marks the
field `aria-invalid`, focuses it and shows a message naming what is missing. The
message clears as soon as the field is valid.

![After — step 3, empty submit: field marked invalid, message names the missing title](flow/flow-guest-step3-dialog.png)

**What changed and why**

- A disabled primary button on an empty form hides the rule. Validating on
  attempt teaches the rule at the moment it matters, and keeps one path for
  everyone (no silent dead end).
- The query invalidation part of this proposal is behavioural and cannot be
  shown in a static page: on success, invalidate detail, list, counts and
  activity keys — the same freshness staff already get from realtime.

**Acceptance criteria**

1. After Confirm or Send feedback the detail reflects the new status and
   activity within 1 s; list and summary counts update without reload.
2. Submitting with an empty required field shows a message naming the field; no
   silent disabled primary button.
3. The stale-transition message names the request's current status.

---

## IMP-04 — Make empty, loading and stage states explain themselves

### Before — Medium · F-006, F-010, F-011, F-018

A first-time guest lands on the single line "No requests yet" with no
explanation of what a request is. Empty groups all say "No requests in this
group."; a staff filter with no matches says "No requests yet", as if the
workspace were empty; a stage with nothing in it disappears entirely. The
loading skeleton does not match the summary's geometry, so content jumps.

![Before — empty portal: one line, no orientation](before-after/before-04a-empty-portal.png)
![Before — no new requests left: the stage vanished, filter says "No requests yet"](before-after/before-04b-empty-stage.png)

### After — prototype PR-01

The empty portal explains in one sentence what a request is and repeats the
primary action. The overview keeps the existing **donut + legend** (the legend
still filters), so the numbers stay visible while a filter is applied. On the
staff page every legend group keeps its count, including zero, and the list
names its empty result when a search filters everything out.

![After — guest step 1b: empty portal, one sentence then the action](flow/flow-guest-step1b-empty.png)
![After — guest step 1: the donut and legend are unchanged, counts stay visible](flow/flow-guest-step1-list.png)
![After — member step 1: every legend group keeps its count](flow/flow-member-step1-intake.png)

**What changed and why**

- The empty string was shared by three different scopes (whole portal, one
  group, one filter). Copy that names the scope tells the user whether the
  workspace, the group or the filter is empty.
- A group that disappears is indistinguishable from a group that does not
  exist; keeping every group in the legend with a count preserves the mental
  model.
- The donut is not replaced: it is the only at-a-glance view of the whole
  workspace, and the legend rows already double as the filter.
- A populated list never renders the empty block again: the "no requests yet"
  copy lives on the first-visit screen only. The old screenshot used to show
  both at once under an open dialog.
- Not rendered in the prototype: the sized skeleton (72 px desktop / 84 px
  mobile) — specified for Phase 08.

**Acceptance criteria**

1. With no requests the summary stays hidden and the empty portal explains what
   a request is and offers New request.
2. Each empty group or filter names itself; never "No requests yet" alone.
3. Every legend group keeps a count, including 0; no group is hidden.
4. Skeleton and final summary differ by ≤4 px in height; a created request is
   the first row of its group.

---

## IMP-05 — Give the manager the context to decide and reply

### Before — Medium · F-002, F-003, F-013, F-016

Staff detail shows title, status, description, progress, activity and linked
tasks — but **no requester at all**. The guest's revision note is rendered as
"Team sent feedback", the same copy the guest sees for staff notes. Approving a
request writes "You received this request" twice. Linked tasks sit flush against
the last activity line with no per-task state.

![Before — staff detail: no requester, tasks without state](before-after/before-05a-staff-detail.png)

### After — prototype PR-01

A requester row (initials, name, role badge) sits under the title; the activity
distinguishes "Guest feedback" from "You"; Linked tasks is its own section with
"1 of 2 done" and a per-task status badge.

![After — member step 2: requester row, actor-specific activity, tasks with state](flow/flow-member-step2-detail.png)

**What changed and why**

- The staff view was reusing the guest's copy and omitting the requester field.
  Both audiences read the same activity rows, so the actor must be named for the
  reader, not for the writer.
- Progress ("0 of 1 tasks done") was present but unstructured; a section and a
  per-task badge make it scannable.
- The requester name must stay out of guest responses and the guest detail.

**Acceptance criteria**

1. Staff detail shows who submitted the request; the guest detail and the API
   response do not.
2. A guest revision note on staff detail is labelled as guest feedback; a staff
   note is not.
3. One approval produces exactly one activity entry.
4. Linked tasks render as a separated section with each task's state and a
   progress summary.

---

## IMP-06 — Close guest-only surface gaps and give denial a way out

### Before — Medium · F-004, F-014

Authorization holds, but a guest can still open `/members` (renders "No team
members yet") and the workspace settings section (General blank/disabled, Roles
gated, Project fields, Labels). A denied route is a bare "Not Found" with the
normal shell and no way back.

![Before — guest reaching workspace settings](before-after/before-06a-guest-settings.png)
![Before — denied route: bare Not Found](before-after/before-06b-not-found.png)

### After — no prototype (routing)

Not representable in a static page: the change is a route guard plus recovery
copy. Intended result: a guest who opens `/members` or workspace settings lands
on My requests; a denied or missing page shows a short explanation and a way
back; a foreign request URL still resolves to not-found without data.

**What changed and why**

- The guard checks authentication, not identity kind, so guest-inside-staff
  surfaces render. The fix is at the route boundary, not in the pages.
- A 404 with no exit is a dead end for a user who followed a stale link.

**Acceptance criteria**

1. A guest opening /members or workspace settings lands on My requests, never on
   an empty settings form.
2. A denied or missing page shows a return action; foreign request URLs still
   resolve to not-found without data.

---

## IMP-07 — One name and one current step for each request state

### Before — Medium · F-005, F-020

In `confirmed` the chip reads "Confirmed" while the final stepper step reads
"Completed", and **no step** carries `aria-current="step"` (all are marked
done). Other statuses do set the current step, so only the end state is
ambiguous.

![Before — confirmed: no current step, two names for one state](before-after/before-07a-confirmed.png)

### After — prototype PR-01

The chip and the final step share one word, and exactly one `aria-current`
marks where the request ended.

![After — guest step 2: one vocabulary, one current step](flow/flow-guest-step2-detail.png)

**What changed and why**

- The terminal state was labelled for the reader ("Confirmed") and for the
  process ("Completed"). Pick one word per state and use it in chip, stepper and
  activity.
- The stepper only set the current index for non-terminal statuses; the end
  state is still a position and assistive tech needs to hear it.

**Acceptance criteria**

1. In `confirmed`, exactly one step has `aria-current="step"` and its label
   matches the status chip.
2. `needs_revision` still marks step 3 with its note; `rejected` still renders
   the terminal branch.
3. i18n check passes; no untranslated string.

---

## IMP-08 — Fix the shell's landmark and contrast violations

### Before — Medium · F-021, F-022

axe `region` (moderate, 2 nodes per page): the changelog link ("v2.50.0") and a
screen-reader-only toggle label render outside any landmark. On staff detail a
header tab link fails `color-contrast` (serious); 23 further nodes were
`incomplete` because the theme uses `oklch()`.

![Before — staff detail header: contrast failure on a tab link](before-after/before-08a-tab-contrast.png)

### After — prototype PR-01, dark theme + shell fix

A static page cannot show a landmark fix. It can show the palette: the
prototype's **Dark theme** switch applies the same `.dark` pairs as
`apps/web/src/index.css`, so the donut strokes, the outlined badges and the
info notice can be checked in both themes instead of only in light. Intended
result for the shell: auxiliary content inside `<footer>`, the toggle label
inside its control, the tab link on an existing foreground token that passes
4.5:1 in both themes.

![After — staff queue, dark](flow/dark-member-step1-intake.png)
![After — staff detail, dark](flow/dark-member-step2-detail.png)

**What changed and why**

- Both are shell-level, not portal-level: fixing them in the prototype would
  hide the need to fix the shared layout.
- The colour change must be checked in light and dark, and re-audited, because
  axe could not evaluate most oklch colours automatically.

**Acceptance criteria**

1. axe `region` reports no nodes on guest list, staff list and detail.
2. axe `color-contrast` passes on the staff detail header in light and dark;
   a manual spot check confirms 4.5:1.

---

## IMP-09 — Name the project on the project-scoped portal

### Before — Low · F-017

Both portal routes share the static heading "My requests", so the project scope
is visible only in the breadcrumb; the guest cannot tell which project the
counts belong to.

![Before — project-scoped portal, same heading as the workspace portal](before-after/before-09a-project-scope.png)

### After — prototype PR-01

The heading keeps "My requests" and gains a subheading with the project name and
request count; the workspace-wide portal shows no project line.

![After — guest step 1: the subheading names the scope](flow/flow-guest-step1-list.png)

**What changed and why**

- One heading served two scopes. Naming the scope in the subheading keeps the
  page title stable (and the `h1` singular) while making the numbers traceable.

**Acceptance criteria**

1. The project-scoped portal shows the project name; the all-projects portal
   does not claim one.
2. At 375 px a long name truncates with an accessible full name.

---

## IMP-10 — Let the guest reach their finished requests

### Before — Medium · F-023

The overview counts 8 requests and the donut says 6 active, but the legend has
three open groups and "All requests" only. Nothing names the two finished
requests, and the word "Completed" appears only after opening one by chance
through "All". A guest asking "what happened to the one you finished?" has no
filter, no group and no count.

![Before — overview: 6 active of 8, no finished group](before-after/before-10a-finished-absent.png)

### After — prototype PR-01, guest step 1c

A **Completed or declined** row sits in the same legend, below a separator,
with its count and no percentage; selecting it filters the list to finished
requests with their Completed / Declined badge.

![After — guest step 1c: the finished filter](flow/flow-guest-step1c-finished.png)

**What changed and why**

- Finished work already came back under `all` (the API says so), so this is a
  missing control, not missing data. The guest list just never offered it.
- The donut keeps counting only open work: mixing closed items into the ring
  would make the "active" centre wrong and the percentages meaningless.
- The separator and the hollow swatch mark the row as outside the ring; the
  percentage column stays empty for the same reason.
- Server: `group=finished` (`confirmed` + `rejected`) and a `finished` count in
  the summary payload. The alternative — a separate "History" route — adds a
  screen for four rows and loses the legend as the single filter.

**Acceptance criteria**

1. The legend always lists the finished count, including 0, and selecting it
   returns exactly `confirmed` + `rejected`.
2. The donut centre and the three percentages never include finished requests.
3. Finished rows carry "Completed" or "Declined", never an open-group label.
4. A guest with only finished requests sees the list and the overview, not the
   first-visit empty screen.

---

## IMP-11 — Make a 114-request queue steerable

### Before — Medium · F-024

The queue is one long scroll of stage blocks. On a large portal the guest side
already shows the shape of the problem — 105 rows, no search, no grouping
control — and the staff queue adds counts without any way to narrow them.

![Before — 105 requests, one scroll, no controls](before-after/before-11a-long-list.png)

### After — prototype PR-01, member / viewer / admin step 1

The staff queue uses the same overview as My requests — donut with the active
total and a legend that filters — followed by the same list plus an
**Assignee** column: **Request · Project · Updated · Status · Assignee · Tags**,
sorted needs-review first. A
toolbar above it adds search (title, requester or tag) and a project filter.

![After — member step 1: overview, search, project filter, columns](flow/flow-member-step1-intake.png)
![After — admin step 1: the same queue with All projects](flow/flow-admin-step1-intake.png)

**What changed and why**

- One view for everyone: the owner asked for the same pie summary and request
  list as the guest portal, not a second card layout. The grid view was dropped
  from this round.
- The list is flat, like My requests: the legend group is the filter and the
  default order puts needs review first. No stage accordions and no grid.
- The row is a column line instead of a run-on string, so project, recency,
  status and tags are read without opening the request. Tags get their own cell
  because filtering by tag is the next feature.
- Search filters the loaded page and names the empty result ("No request
  matches that search") instead of reusing the portal's empty copy.
- Counts live in the legend, so a filtered list never hides that work exists
  elsewhere; "All requests" restores the queue.

**Acceptance criteria**

1. Search narrows by title, requester and tag within the current project filter
   and states when nothing matches.
2. The row and its column header agree: request, project, updated, status,
   tags. Columns collapse to title/status/meta at 860 px and below.
3. The legend groups match the API: Needs review = `new` + `triaged`,
   In progress = `approved` + `in_progress` + `needs_revision`, Awaiting guest =
   `delivered`, Completed or declined = `confirmed` + `rejected`.
4. On a request-heavy project (100+) the first screen stays scannable and has
   no horizontal scroll at 375 px or 320 px.
5. Filter and search are per visit; they do not change the API contract beyond
   the existing `projectId` / `status` / `group` query.

---

## IMP-12 — Only offer the actions the lifecycle allows

### Before — Medium · F-025

The staff detail renders Approve, Decline and Attach task on every status,
including "Awaiting guest". All three are refused by the API at that point
(409, and attach only accepts approved / in progress / needs revision), so the
primary action on the screen is a dead end.

![Before — staff detail on a delivered request still offers Approve/Decline/Attach](before-after/before-05a-staff-detail.png)

### After — prototype PR-01, member steps 2a / 2b

The action row is derived from the request status: a request waiting for a
decision offers **Approve** and **Decline**; a delivered request offers no
action and says why; attach appears only while the request is approved, in
progress or needs revision. The step-2b screen shows the delivered state.

![After — member step 2a: needs review, Approve/Decline only](flow/flow-member-step2a-review.png)
![After — member step 2b: awaiting the guest, no dead buttons](flow/flow-member-step2-detail.png)

**What changed and why**

- The button set is a client mirror of `TRANSITIONS`; the server remains the
  guard, the UI stops inviting the 409.
- A missing action needs a reason. The note names who the request is waiting
  for and when actions come back, instead of leaving a blank space.
- Decline keeps its required note; Approve does not, matching the server.

**Acceptance criteria**

1. For each status, the rendered actions are exactly the `manage` transitions
   legal from it; no button can produce a 409 by itself.
2. A delivered request shows no Approve / Decline / Attach, and says it is
   waiting for the guest.
3. Attach task appears only for approved, in progress and needs revision.
4. The viewer and admin see the same rule; the viewer gets none of it.

---

## IMP-13 — Give the owner a view and a name on the request

### Before — Medium · F-026

There is no owner view: the intake queue reads as project-scoped, and nothing
on a request says who is working it. Assignment exists for tasks and workspace
members only, so a shared inbox has no owner per request.

![Before — assignment exists on members, not on intake requests](before-after/before-13a-assignee-picker.png)

### After — prototype PR-01, admin steps 1 / 2

An **Admin** persona sees the queue with the project filter on **All projects**,
the queue gains an **Assignee** column, and a request in **Needs review** carries
the **Assignee** picker plus **Assign to me**.

![After — admin step 1: the queue across projects, with the assignee column](flow/flow-admin-step1-intake.png)
![After — admin step 2: assignment on the review screen](flow/flow-admin-step2a-assign.png)

**What changed and why**

- The owner needs the same rows with a wider scope, not a second queue; the
  project filter is the only difference from the member view.
- Assignment is decided at review, before work starts: the name then travels
  with the request and is visible in the queue. It is not offered on Awaiting
  guest, where the work is already done and the guest holds the next move.
- A member sees the same control but only themselves in the picker; assigning
  someone else is the owner's decision. The API enforces both.
- This is the only item in the round that needs new data:
  `intake_request.assignee_id` (nullable, FK to user, indexed with status),
  `PATCH /intake/requests/:id/assignee`, and `assignee` on the response.
  Without the column the control has nowhere to write, so it is an explicit
  product decision, not a UI polish.

**Acceptance criteria**

1. The owner can set any member or clear the assignee; a member can only set
   themselves (or clear their own name); a viewer cannot. The API refuses the
   rest.
2. The control renders only on the **Reviewed** status (`triaged`); it is
   absent on new, approved, in progress, delivered and finished.
3. Assignment does not change status, the stepper, or who may confirm.
4. The staff queue shows the assignee column; the guest portal never does, and
   the project filter defaults to All projects for an admin while staying
   project-scoped for a member.
5. Reassigning writes one activity entry naming the actor and both names.
6. Migration is additive and nullable: existing requests stay valid.
