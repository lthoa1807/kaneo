# Test Scenarios — Intake Portal

Phase 03 (Scenario Design) — 2026-11-28
Personas: P01 Guest (`SC-G`), P02 Intake manager (`SC-M`), P03 Viewer
(`SC-V`), P04 Workspace admin (`SC-A`).
Requirements refer to `requirement-spec.md` (FR/BR) and the intake design spec.

## Seed data (required before execution)

One workspace, one guest (`guest@test`) and staff (`pm@test`, `viewer@test`,
`admin@test`), two intake-enabled projects. Guest owns 6 requests: `new`,
`triaged`, `in_progress` (2 linked tasks, 1 done), `delivered`, `confirmed`,
`rejected`. A second guest exists with 1 request (privacy checks). One project
with 101+ guest requests (pagination check). No production data.

---

## P01 — Guest

### SC-G01 Empty portal
- **Goal:** know how to start when nothing exists.
- **Preconditions:** fresh guest, no requests, ≥1 intake-enabled accessible project.
- **Steps:** open `my-requests`.
- **Expected:** summary and 3 groups hidden (BR-08/FR-09); empty state explains
  what a request is; "New request" visible and reachable.
- **Depends on:** SC-A01.

### SC-G02 Create a request
- **Goal:** submit a need and see it tracked.
- **Preconditions:** guest with project access; empty or mixed list.
- **Steps:** New request → empty title → submit; then valid title/description →
  submit.
- **Expected:** validation message tied to the field, no request created on
  empty submit; on success the request appears under "Waiting for review",
  counts update without reload, focus lands sensibly after the modal closes.

### SC-G03 Summary counts are trustworthy
- **Goal:** trust the numbers.
- **Preconditions:** the 6 seeded requests.
- **Steps:** read the summary; switch group Waiting → In progress → Awaiting →
  All.
- **Expected:** 3 open groups + All with counts matching the seed
  (FR-01/BR-03/BR-05); closed requests never counted; each group's count stays
  the same while switching (FR-03/BR-06).
- **Depends on:** SC-M01, SC-M04.

### SC-G04 Filter by group
- **Goal:** narrow the list to what needs me.
- **Steps:** click each group, then All; inspect with keyboard only.
- **Expected:** list matches the group; selected group has visible state and
  `aria-pressed` (FR-02/BR-07); All clears the filter; keyboard reaches every
  group; empty group shows a group-specific empty state, not a blank area.

### SC-G05 Confirm delivery
- **Goal:** close a finished request.
- **Preconditions:** request in `delivered` (SC-M04).
- **Steps:** use the awaiting banner → open detail → Confirm delivery.
- **Expected:** one contextual action only; confirmation is explicit and
  reversible-by-nothing (terminal); on success status and stepper show
  "Completed", banner/count disappear without a reload (FR-08/BR-13), and the
  previous action is not offered again.
- **Depends on:** SC-M04.

### SC-G06 Feedback loop
- **Goal:** push back on a delivery without losing the thread.
- **Preconditions:** request in `delivered`.
- **Steps:** Need feedback → try without a note → add note → send; later open
  the request after staff re-delivered.
- **Expected:** note required with a clear error; stepper shows step 3 with
  "You sent feedback" (BR-11); activity shows the note and the staff reply as
  You/Team, never staff names (FR-12); internal `task_linked` entries are absent
  from the guest activity; one request, no new request created; Confirm remains
  available on the re-delivery.
- **Depends on:** SC-M04, SC-M05.

### SC-G07 Stepper truthfulness
- **Goal:** understand where the request is and what happens next.
- **Steps:** open details for `new`, `in_progress`, `delivered`, `confirmed`,
  `rejected`.
- **Expected:** steps labelled in guest language; current step marked by text
  and `aria-current="step"`, not colour only (BR-10/BR-12); `rejected` is a
  terminal branch, not a half-drawn main path; `needs_revision` shows the loop
  note.

### SC-G08 Large list
- **Goal:** reach older requests.
- **Preconditions:** project with >100 guest requests.
- **Steps:** open list, scroll to end, "Show all requests".
- **Expected:** first 100 shown with a count of the true total; loading more
  appends without resetting scroll (FR-13); counts stay correct.

### SC-G09 Mobile 375 px
- **Goal:** complete the main loop on a phone.
- **Steps:** at 375 px: summary, list, detail, stepper, new-request form,
  note dialog.
- **Expected:** no clipped labels/counts (FR-11); stepper vertical; targets
  ≥44 px; dialogs usable without horizontal scroll.

### SC-G10 Privacy boundary
- **Goal:** never see another guest's work.
- **Preconditions:** second guest's request exists; know its URL/id.
- **Steps:** paste that request URL; try the project/task routes of the
  workspace.
- **Expected:** not-found (not "forbidden" with details); guest sidebar offers
  only the portal (no projects/tasks/members); no staff name or task title
  appears anywhere in the guest surface.

### SC-G11 Loading and staleness
- **Goal:** no confusing flicker.
- **Steps:** throttle network, open the portal; leave it open while staff change
  a status.
- **Expected:** summary skeleton with the same size as the final row, no layout
  shift (FR-10); new state appears within 30 s without a reload; counts do not
  announce themselves as a live region (BR-14).

### SC-G12 Project scope vs all projects
- **Goal:** numbers match the place I am standing in.
- **Preconditions:** guest with requests in two projects.
- **Steps:** open `my-requests` (all projects), then the project-scoped requests
  page of one project.
- **Expected:** project page counts and list cover only that project (BR-02);
  the all-projects page is ≥ either project; switching between them shows no
  stale request from the other project.

---

## P02 — Intake manager

### SC-M01 Triage an incoming request
- **Goal:** decide fast.
- **Preconditions:** workspace has a `new` request.
- **Steps:** open staff intake → "Needs review" → open → mark picked up
  (`triaged`) → Approve.
- **Expected:** the `new → triaged → approved` path is available without
  detours; triage queue puts new/triaged first; approve moves the request out
  of the queue, shows the new status and offers task attach; the guest side now
  reads "waiting" or "in progress" consistently.

### SC-M02 Reject with a note
- **Goal:** close an out-of-scope request while telling the guest why.
- **Steps:** Reject → submit without note → add note → submit; also cancel.
- **Expected:** note is required with a clear error; cancel leaves status
  unchanged; after reject the request leaves open counts and the guest sees a
  terminal state with the reason.

### SC-M03 Attach a task
- **Goal:** turn an approved request into work.
- **Preconditions:** request in `approved`.
- **Steps:** Attach task → create; then open a request in `new`/`delivered`.
- **Expected:** created task is linked and shown with progress; attach is not
  offered in statuses where the API forbids it (409), and a stale page surfaces
  that error instead of silently failing.

### SC-M04 Deliver with a note
- **Goal:** hand work back without ambiguity.
- **Preconditions:** request `in_progress` with linked tasks.
- **Steps:** Deliver → try without note → add note → submit.
- **Expected:** note optional per v2 but encouraged; status becomes `delivered`;
  the guest can read the note; the request appears under "Awaiting guest".

### SC-M05 Handle feedback
- **Goal:** close the loop on a revision.
- **Preconditions:** request `needs_revision`.
- **Steps:** open → move to in progress → deliver again.
- **Expected:** status is valid; the same request keeps its history and linked
  tasks; the guest's note is visible; no duplicate request is created.

### SC-M06 Staff list and filters
- **Goal:** see workload by stage.
- **Steps:** workspace intake and project intake; each status filter chip.
- **Expected:** groups match statuses including Closed; counts/summary agree
  with the filter labels; switching project scope changes the list and the
  numbers, and both stay consistent with the guest's project scope.

### SC-M07 Staff detail completeness
- **Goal:** one place to act.
- **Steps:** open a detail with tasks and activity.
- **Expected:** title/description, requester (role-level, no email exposure
  unless intended), status, submitter note, linked tasks with progress,
  activity trail; exactly the actions valid for the current status.

### SC-M08 Stale transition
- **Goal:** no silent failure on concurrent change.
- **Preconditions:** two staff sessions or a forced state change.
- **Steps:** act on a request whose status changed meanwhile.
- **Expected:** a human-readable conflict message with the current status; the
  UI refreshes instead of pretending success.

### SC-M09 Empty triage queue
- **Goal:** know there is nothing to do.
- **Steps:** open "Needs review" when empty.
- **Expected:** explicit empty message, not a blank list; other groups still
  reachable.

---

## P03 — Viewer (read-only)

### SC-V01 Read-only list and detail
- **Goal:** follow demand without acting.
- **Steps:** open staff intake, a detail, click every visible control.
- **Expected:** no triage/deliver/attach controls, or clearly non-interactive
  explanation; no dead button that fails silently; copy states read-only.

### SC-V02 Direct action attempt
- **Preconditions:** viewer session.
- **Steps:** call the transition action through the UI if reachable, and via a
  direct API request.
- **Expected:** UI offers no path; API rejects with the workspace error; nothing
  changes.

### SC-V03 No intake permission
- **Preconditions:** staff role without `intakeRequest:read`.
- **Steps:** open `/intake` and a project intake tab directly.
- **Expected:** access gate explains the missing access (not a blank page);
  sidebar hides the entry; no stack trace.

---

## P04 — Workspace admin

### SC-A01 Invite a guest
- **Goal:** onboard an external requester safely.
- **Steps:** Members → invite → role Guest; try project access "all"; then
  "selected" with 1 project; send.
- **Expected:** guest invitation is a distinct, labelled option; "all" access is
  impossible or rejected with a plain message; the invitation summary states
  what the guest can and cannot see before sending.

### SC-A02 Verify the guest view
- **Goal:** confirm the limits hold.
- **Steps:** sign in as the invited guest.
- **Expected:** portal only (no projects/tasks/members/settings); request form
  limited to the invited project; nothing of the internal workspace leaks.
- **Depends on:** SC-A01.

### SC-A03 Members list and assignee picker
- **Goal:** guests stay visible but not assignable.
- **Steps:** members list (badge/filter), task assignee picker, mentions.
- **Expected:** role badge "Guest" and a filter; guests absent from assignable
  lists; no misleading "assign" affordance.

### SC-A04 Remove guest access
- **Goal:** offboard without losing history.
- **Steps:** remove the guest's workspace access; open their requests as staff;
  sign in as the removed guest.
- **Expected:** requests and activity remain for staff; the guest loses access
  cleanly; no orphaned or half-readable screen.

---

## Dependency order

SC-A01 → SC-G01 → SC-G02 → SC-M01 → SC-M04 → SC-G05 / SC-G06 → SC-M05 →
SC-G06. Privacy and read-only checks (SC-G10, SC-V02) can run last.
