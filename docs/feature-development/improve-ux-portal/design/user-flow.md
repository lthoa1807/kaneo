# User Flow: improve-ux-portal

Entry points: `/workspace/{id}/my-requests` (guest) and `/workspace/{id}/intake` (staff); the project-scoped variant lives under `/workspace/{id}/project/{projectId}/intake`. Screens below refer to `design/prototype/index.html` sections; the same steps exist as screenshots in the review artifact (`04-improvements/flow/`).

## P01 — Guest

1. **My requests (first visit).** No requests yet: donut hidden, explanation of what a request is, primary action *New request*. No empty legend, no zeros.
2. **My requests (has requests).** `h1`, project subheading when project-scoped, donut with three open groups + centered total, legend (the filter) and the **Completed or declined** row with its count outside the ring.
3. **Select a group.** Legend row becomes `aria-pressed`; the list filters; the summary keeps all counts. Empty group → group-specific message + *All requests*.
4. **Select "Completed or declined".** Rows carry *Completed* or *Declined*; no percentages; the donut excludes them.
5. **Open a request.** Badge, one-current-step stepper, description, activity (You / Team).
6. **New request.** Dialog with title placeholder (`e.g. Broken link in the footer`) and the hint "What needs to change, in one short line. Up to 200 characters."; Send enabled from the start; empty submit names the field; success closes, the row appears first in its group, counts update.
7. **Delivered request.** Banner "Requests awaiting your confirmation" (short form **Awaiting confirmation** in badge/legend/stepper), actions *Confirm delivery* and *Need feedback*; a note is required for feedback.
8. **Terminal request.** `confirmed` shows *Completed* with no actions; `rejected` renders the terminal branch. A conflict names the status that won.

## P02 — Intake manager

1. **Queue.** Same overview as the guest, staff language: search (title/requester/tag), project filter, six columns Request · Project · Updated · Status · Assignee · Tags; at ≤860 px each row stacks to title/status/meta/assignee/tags.
2. **Narrow the queue.** Search no-match states the search term and the active project filter; clearing restores the list. Pagination stays at 20.
3. **Open a request.** Requester row, body, activity labelled *guest feedback* vs staff note, linked tasks with state + progress, actions for the status.
4. **Review (`triaged`).** *Approve* / *Decline* (note required) and the assignee picker: *Unassigned* + all members. One approval writes one activity entry.
5. **Assign (member).** Picker offers *Unassigned* + self; choosing another member is refused by the API and explained.
6. **Work in progress.** *Start work* → `in_progress`; *Attach task* appears (allowed in approved / in progress / needs revision); *Deliver* moves to `delivered`, after which no triage action is offered and the screen says the guest is awaited.
7. **Finished.** `confirmed` / `rejected` are terminal; the row's assignee stays visible; no controls.

## P03 — Viewer

1. **Queue (read-only).** Overview + search + project filter + rows, with a plain-text note that the view is read-only.
2. **Open a request.** Same detail layout, no action row, no assignee control; the request body and activity stay readable.
3. **Attempt an action out of band** (direct API call): the server answers 403 and the UI shows the permission message, not a dead end.

## P04 — Workspace owner/admin

1. **Queue across projects.** Project filter defaults to *All projects*; the legend counts cover the whole selection.
2. **Open a request, assign anyone.** On `triaged`, picker offers *Unassigned* + all workspace members; saving writes one activity entry naming actor + both names, and does not change status.
3. **Reassign or clear.** Same control, same step; result is visible in the queue's assignee column ("Unassigned" when cleared).

## Cross-persona

- **Denied route:** a guest opening `/members` or workspace settings lands on My requests.
- **Missing/foreign request:** not-found screen without data, with a return action.
- **Stale action:** 409 names the current status, offers reload; the request is not left in a half-state.
- **Theme:** both themes on every screen above; contrast and axe results identical.

## Flow → requirement map

| Flow | FR |
|---|---|
| P01 1–2, 5 | FR-04, FR-07, FR-09 |
| P01 3–4, 7 | FR-10, FR-03 |
| P01 6 | FR-03, FR-01 |
| P02 1–2 | FR-11 |
| P02 3–4, 6–7 | FR-05, FR-12 |
| P02 5, P04 2–3 | FR-13 |
| P03 1–3 | FR-02, FR-12 |
| Cross-persona | FR-06, FR-08 |
