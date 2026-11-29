# Persona Flows — screen by screen

Phase 07.5 — prototype walkthrough (PR-01, revision after review round 3)
Purpose: show how each persona moves through the portal, **one screen per
step**. The list and the request detail are two separate screens: the user
clicks a row to open a request, and a "← back" link returns to the list. No
image in this file merges two steps.

Open `prototype/index.html` and use the sidebar controls to follow along:
**Guest / Member / Viewer / Admin** switch the persona (the guest also gets an
**8 requests / First visit** state switch), and **Dark theme** flips the
palette. Rows are clickable, the queue has search and a project filter. Guest
rows are five columns (request, project, updated, status, tags); staff rows add
an assignee column.

Screenshots: `04-improvements/flow/*.png`.

---

## Review round 2 — what each note changed

| Note | Change | Where |
|---|---|---|
| Empty-state image still showed the chart and the rows | The empty portal is now its own screen, reached by the "First visit" switch; no overview, no rows | P01 · step 1b |
| "Show all 8 requests" did nothing | It expands to 8 rows and toggles to "Show fewer" (`aria-expanded`, `aria-controls`) | P01 · step 1 |
| "Empty state — when no request pending?" | The empty screen means **zero requests, not zero open**; the copy says "You have not sent a request yet" | P01 · step 1b |
| "How can a guest see completed/rejected requests?" | The legend gains a **Completed or declined** filter row; the donut still counts active work only | P01 · step 1c |
| "On awaiting guest, no Approve/Decline; attach is for members" | Actions now follow the lifecycle: Needs review → Approve/Decline; Awaiting guest → an explanatory note and no buttons; attach only for approved/in-progress | P02 · steps 2a/2b |
| "Cannot see the project owner view; how to assign to a member or self" | A fourth persona, **Admin**, with an **Assignee** control on Needs review and **Assign to me** | P04 · steps 1/2 |
| "With many requests, how to control the view? Grid grouped by status?" | Toolbar with search and a project filter (both replaced by the flat list in round 3) | P02 · step 1 |

### Review round 3 — what each note changed

| Note | Change | Where |
|---|---|---|
| "chưa thấy prototype cho darkmode" | A **Dark theme** switch in the sidebar flips the app palette (same `.dark` pairs); every persona and the dialog were shot in both themes | all steps · dark section |
| "Separated columns: project, last updated, status, tags" | One row is now a five-column line with a column header: Request · Project · Updated · Status · Tags. Tags have their own cell and stay visible for the next filter feature | P01 · step 1, P02 · step 1 |
| "The dialog screenshot still shows the empty state" | The empty block under a populated list is gone; a guest with requests never sees it, and the first-visit screen contains no list at all | P01 · steps 1b/3 |
| "Grid not needed — same view as My requests: pie summary + list" | Staff get the same donut + legend and the same flat queue list as the guest, ordered needs-review first; no grid, no stage accordions | P02 · step 1 |
| "Activity for submit, review, in-process… to the end?" | The stepper carries the timestamp of every reached step, and the activity lists the events that produced them, oldest last: submit → triage → approve → in progress → delivery → guest reply | P02 · steps 2a/2b, P01 · step 2 |

### Review round 4 — what each note changed

| Note | Change | Where |
|---|---|---|
| "Awaiting your confirmation" is longer than the other statuses and breaks the row | The guest status is now **Awaiting confirmation**, in the legend, the row badge and the detail — the same width class as "In progress" | P01 · steps 1/2 |
| The title field has no placeholder | `placeholder="e.g. Broken link in the footer"` | P01 · step 3 |
| The title hint should be a focused description | The hint now says "What needs to change, in one short line. Up to 200 characters." | P01 · step 3 |
| A member must not see other members in the picker; only the owner assigns others; the field must not appear on Awaiting guest | Assignment moved to the **Reviewed** step only (the staff "Needs review" screen). Member picker = Unassigned + self; Admin picker = the whole workspace | P02 · step 2a, P04 · step 2 |
| Add an assignee column | Staff list is now six columns: Request · Project · Updated · Status · **Assignee** · Tags. Guests do not see it | P02 · step 1 |

---

## P01 — Guest (external requester)

Goal: send a request, follow it, confirm or ask for a change.

### Step 1 — My requests

Sidebar: **only "My requests"** — no Members, no Projects, no Settings. The page
title is "My requests", the scope line names the project, and the overview keeps
the existing donut + legend (the legend filters).

![Guest step 1 — list and overview](flow/flow-guest-step1-list.png)

- **The user does:** scans the counts, filters a group, opens "Show all
  8 requests", or clicks a row.
- **The screen shows:** donut with the active total, three open groups with
  percentages, a **Completed or declined** row, "All requests", then the first
  three rows under a column header: **Request · Project · Updated · Status ·
  Tags**. Each row is one line, so project, time, state and tags are scanned
  without opening the request.
- **Changed vs today:** full titles at 375 px, counts and group names stay
  visible while filtering, no clipped "A…" rows, the fields have their own
  columns, and the list has a real expand control instead of a dead button.

![Guest step 1 — expanded to all 8 requests](flow/flow-guest-step1d-all.png)

- The list opens with the three most recent requests; **Show all 8 requests**
  adds the rest and becomes **Show fewer**. Selecting a legend group resets the
  expansion, so a filtered list is never half-collapsed.

### Step 1b — first visit, no requests yet

Reached with the "First visit" switch: the same screen with no data, not an
extra block under a populated list.

![Guest step 1b — empty portal](flow/flow-guest-step1b-empty.png)

- **The user does:** reads one line, then clicks New request.
- **The screen shows:** heading, project name without a count, one sentence
  explaining what a request is, and the primary action twice (page head and
  empty block). No overview, no request rows.
- **Shown when:** the guest has **zero requests in this project**. A guest who
  has only finished requests sees the list with the overview, not this screen.
- **Changed vs today:** was a bare "No requests yet" with no orientation, and
  the summary still rendered an empty chart.

### Step 1c — finished work

Clicking **Completed or declined** in the legend filters the list to finished
requests; the donut keeps counting active work, so its centre number never
mixes with closed items.

![Guest step 1c — completed and declined filter](flow/flow-guest-step1c-finished.png)

- **The user does:** checks what was completed or declined, and when.
- **The screen shows:** the filtered rows with a "Completed" badge; the selected
  legend row is pressed, and "All requests" restores the mixed list.
- **Changed vs today:** finished requests were only reachable through "All",
  with no label telling the guest they were there at all.

### Step 2 — one request

Reached by clicking a row. It is a separate screen, not a panel below the list.

![Guest step 2 — request detail](flow/flow-guest-step2-detail.png)

- **The user does:** reads the stepper and the activity, then **Confirm
  delivery** or **Send feedback**.
- **The screen shows:** back link, title, "Awaiting confirmation", the
  5-step stepper with step 4 marked current, the activity (Team / You), and the
  two actions.
- **Changed vs today:** one vocabulary for the end state, one `aria-current`
  step, no stale page after acting, and no requester field (that is internal).

### Step 3 — New request

A dialog over the list, not a separate route.

![Guest step 3 — new request, empty submit](flow/flow-guest-step3-dialog.png)

- **The user does:** picks a project, types a title and details, sends.
- **The screen shows:** an enabled "Send request"; submitting empty keeps the
  dialog open, marks the title field invalid, moves focus to it and shows the
  message "Enter a title so the team knows what this request is about."
- **Changed vs today:** the button used to be disabled from the moment the
  dialog opened, with no explanation. The old screen also repeated the
  "no requests yet" block under a list that already had requests; that block
  now lives only on the first-visit screen.

### Mobile (P01 on a phone)

| Step | 375×812 | 320×568 |
|---|---|---|
| List | ![Guest mobile list](flow/flow-mobile-guest-step1-list.png) | — |
| Detail | ![Guest mobile detail](flow/flow-mobile-guest-step2-detail.png) | — |
| New request | — | ![Guest mobile dialog](flow/flow-mobile-dialog-320.png) |

- **Changed vs today:** the dialog footer (Send / Cancel) is inside the viewport
  at both heights — today it sits below the fold and nothing scrolls.
- The legend stacks under the donut at 375 px; the finished row stays in the
  legend and scrolls with it.

---

## P02 — Member (intake manager)

Goal: see what needs attention, open one request, decide and reply.

### Step 1 — Intake

Sidebar: Search, Overview, Inbox, My tasks, **Intake**, Members, Projects. Title
"Intake", scope "Website refresh · 114 requests".

![Member step 1 — intake queue](flow/flow-member-step1-intake.png)

- **The user does:** reads the overview, filters a legend group or searches,
  then clicks a request.
- **The screen shows:** the **same donut + legend as My requests** (Needs
  review 3, In progress 2, Awaiting guest 2, Completed or declined 1, All 8),
  a toolbar with search and the project filter, then **one flat list** in the
  guest's columns plus **Assignee**: request · project · updated · status ·
  assignee · tags, with the requester under the title. The order follows the
  work: needs review first, then in progress, awaiting guest, finished.
- **Changed vs today:** rows never showed who asked, there was no summary and
  no way to narrow a 114-row queue. Stage accordions are not used: the legend
  group is the filter, exactly as on My requests.

### Step 2a — a request waiting for a decision

![Member step 2a — needs review, approve or decline](flow/flow-member-step2a-review.png)

- **The user does:** reads who asked and what happened, then approves or
  declines.
- **The screen shows:** "← Intake", requester row, status, a stepper whose
  reached steps carry their timestamps (Submitted 6 h ago, Reviewed 5 h ago),
  the activity labelled by actor ("You" vs "Guest feedback"), the **Assignee**
  control (a member sees Unassigned and themselves only), and only
  **Approve** / **Decline**. The same pattern runs to the end of the request:
  submit → triage → approve → in progress → delivery → guest reply, so nothing
  that happened is missing from the trail.
- **Changed vs today:** the actions now match the lifecycle; Decline requires a
  note, Approve does not.

### Step 2b — a request waiting for the guest

![Member step 2b — awaiting the guest, no actions](flow/flow-member-step2-detail.png)

- **The user does:** reads the guest's reply and the linked tasks; waits, or
  attaches a task once the request is back in progress.
- **The screen shows:** requester row, "Awaiting guest", a stepper at step 4
  with every reached step timed (Submitted 4 days ago, Reviewed 3 days ago, In
  progress 3 days ago, Awaiting guest 2 h ago), the activity in reverse order
  down to the submission, Linked tasks ("1 of 2 done" + per-task badge), and a
  note explaining why there are no buttons. Assignment is not here: the
  request already left review.
- **Changed vs today:** the old screen offered Approve / Decline / Attach task
  on a delivered request — every one of them is rejected by the API (409) and
  attach is limited to approved / in progress / needs revision.

---

## P03 — Viewer (read-only staff)

Goal: read the demand without changing it.

### Step 1 — Intake, read-only

Same sidebar as a member, Intake included, the same queue and toolbar — the
difference is that no action is rendered.

![Viewer step 1 — intake, read-only](flow/flow-viewer-step1-intake.png)

- **The user does:** reads and searches the queue, then opens a request.
- **The screen shows:** the same summary, toolbar and flat list as a member,
  plus the note "Read-only: you can open any request in the projects you can
  access, but you cannot triage, deliver or attach tasks."
- **Changed vs today:** the viewer used to see 0 requests, no Intake entry, and
  "Not Found" on a valid request.

### Step 2 — one request, no actions

![Viewer step 2 — detail without actions](flow/flow-viewer-step2-detail.png)

- **The user does:** reads the request, the stepper, the activity and the tasks.
- **The screen shows:** the same detail as a member, minus the action row and
  minus assignment; the note says the request is read-only instead of "you can
  act again".
- **Server side:** the scope and the missing `manage` permission are enforced by
  the API; the hidden buttons are a consequence, not the protection.

---

## P04 — Admin (workspace / project owner)

Goal: see every project's demand and put a name on a request.

### Step 1 — Intake across projects

![Admin step 1 — intake, all projects](flow/flow-admin-step1-intake.png)

- **The user does:** filters by project, then opens a request.
- **The screen shows:** the member queue with the project filter on **All
  projects**, and the note "Admin: this queue covers every project."
- **Changed vs today:** the owner view was not represented at all; the queue
  always read as project-scoped.

### Step 2 — assign at review

![Admin step 2 — a request in Needs review, with every member in the picker](flow/flow-admin-step2a-assign.png)

- **The user does:** opens a request that is waiting for review and picks any
  member in **Assignee**, or clicks **Assign to me**.
- **The screen shows:** the review screen with the full member list in the
  picker. A member sees the same control on the same screen, but the picker
  only offers **Unassigned** and themselves.
- **Where it is not:** on Awaiting guest (or any later stage) the control is
  gone; the assignment was decided at review and is shown in the queue column.
- **Server side:** this is the one item in this round that needs new data — an
  `assigneeId` on `intake_request` plus `PATCH /intake/requests/:id/assignee`.
  The owner (or a member's own name) is the permission boundary; assignment
  does not change the lifecycle or who may confirm.

---

## Dark theme

The sidebar **Dark theme** switch flips the same palette pairs the app uses in
`apps/web/src/index.css` (`.dark`). It is a prototype control for review, not a
runtime user setting; the product follows the app theme. Every screen keeps its
contrast and its status colours — the donut keeps a distinct stroke for waiting,
in progress and awaiting, and badges stay outlined instead of turning into blocks
of colour.

| Light | Dark |
|---|---|
| ![Guest list, light](flow/flow-guest-step1-list.png) | ![Guest list, dark](flow/dark-guest-step1-list.png) |
| ![Guest detail, light](flow/flow-guest-step2-detail.png) | ![Guest detail, dark](flow/dark-guest-step2-detail.png) |
| ![Member queue, light](flow/flow-member-step1-intake.png) | ![Member queue, dark](flow/dark-member-step1-intake.png) |
| ![Needs review detail, light](flow/flow-member-step2a-review.png) | ![Needs review detail, dark](flow/dark-member-step2a-review.png) |
| ![Awaiting guest detail, light](flow/flow-member-step2-detail.png) | ![Awaiting guest detail, dark](flow/dark-member-step2-detail.png) |
| ![Admin detail, light](flow/flow-admin-step2-detail.png) | ![Admin detail, dark](flow/dark-admin-step2-detail.png) |

On a phone the two-column legend drops the percentage and lets the group names
wrap, so no label is cut:

| Light 375 px | Dark 375 px |
|---|---|
| ![Guest list, mobile, light](flow/flow-mobile-guest-step1-list.png) | ![Guest list, mobile, dark](flow/dark-mobile-guest-step1.png) |

- **Changed vs today:** the shell's dark block existed but was never exercised
  in the review, so the donut stroke, the finished swatch and the notice rule
  had no dark screenshot. axe re-ran on the dark screens: 0 violations.

## Where each step lands in the findings

| Persona · step | Screen | Findings touched |
|---|---|---|
| Guest · 1 | My requests + overview | F-015, F-017, F-010, F-011 |
| Guest · 1b | empty portal | F-011 |
| Guest · 1c | completed / declined filter | F-023 |
| Guest · 2 | request detail | F-005, F-008, F-020 |
| Guest · 3 | new request | F-007, F-009 |
| Member · 1 | intake queue | F-006, F-002, F-024 |
| Member · 2a | needs review detail | F-002, F-003, F-013, F-016, F-025 |
| Member · 2b | awaiting guest detail | F-002, F-013, F-019, F-025, F-026 |
| Viewer · 1 | intake, read-only | F-001 |
| Viewer · 2 | detail without actions | F-001, F-019, F-025 |
| Admin · 1 | intake, all projects | F-024, F-026 |
| Admin · 2 | review screen with assignment | F-026 |
