# Phase 05 — Persona Experience: P02 Intake manager

- **Phase:** 05 (Persona Experience)
- **Date:** 2026-11-29
- **Persona:** P02 — Intake manager (staff/PM, `intakeRequest:manage`)
- **URL:** http://localhost:5173/dashboard/workspace/Xqd7nh8dagAunFI9EeNRAJkFdsUPj4Ms/intake
  (project tab: .../project/dl22mqir8ojaidrwximh6kve/intake)
- **Account:** uxr.pm@test.local (second session, same account, for SC-M08)
- **Environment:** local test instance (web :5173, API :1337), disposable data
- **Method:** browser (agent-browser), real clicks only; no product code touched,
  no commits

## Results

| Scenario | Result | Observation | Evidence |
|---|---|---|---|
| SC-M01 Triage an incoming request | **Pass** (one copy issue) | New → Mark reviewed → Approve all on one screen, queue count 3→2→…, Approved offers "Start work"/"Attach task"; guest saw it as In progress. Activity logged "You received this request" twice. | — (text captured; no screenshot) |
| SC-M02 Reject with a note | **Pass** | Reject → Confirm disabled until a note exists (whitespace rejected), Cancel left status "New", reject with note moved it to Rejected with the reason in activity and no actions. | `evidence/manager/sc-m02-reject/step-01-note-required-confirm-disabled.png` |
| SC-M03 Attach a task | **Pass** | Attach task prefilled title/description, created `website-refresh-3` and showed "0 of 1 tasks done"; a `new` request offered no Attach action. | — (text captured) |
| SC-M04 Deliver with a note | **Pass** | Deliver dialog's note is optional (Confirm enabled), submitting set Delivered, removed all actions and put the request in "Awaiting guest", note readable on the guest side. | — (text captured) |
| SC-M05 Handle feedback | **Issue** | Needs revision → Start work → Mark delivered worked on the same request (history kept, no duplicate), but the guest's note is labelled "Team sent feedback" in the staff view. | — (text captured) |
| SC-M06 Staff list and filters | **Issue** | Groups Needs review/In progress/Awaiting guest/Closed and all 9 status chips filter correctly and agree with the guest scope; empty filters say "No requests yet". | `evidence/manager/sc-m06-list-filters/step-01-workspace-intake.png`, `step-02-empty-filter-approved-blank.png` |
| SC-M07 Staff detail completeness | **Issue** | Title, status, progress, description, activity and linked tasks are there; no requester is shown, and "Linked tasks" is glued to the last activity line with no per-task done state. | `evidence/manager/sc-m07-detail/step-01-in-progress-detail.png` |
| SC-M08 Stale transition | **Pass** (partial) | Acting on a stale deliver dialog produced "Someone else just changed this request. Reloading." and the page refreshed to Delivered; the message does not name the current status. | `evidence/manager/sc-m08-stale/step-01-conflict-reload-message.png` |
| SC-M09 Empty triage queue | **Issue** | With no new/triaged requests the "Needs review" group simply disappears (no "nothing to review" message); filtering New shows "No requests yet". | `evidence/manager/sc-m09-empty-queue/step-02-empty-filter-new.png` |

## Issues in detail

### SC-M01 — Triage (duplicate activity line)

- Steps: workspace intake → "Add a case studies section" (REQ-1, New) → "Mark
  reviewed" → "Approve".
- Working as expected: the path needs no detour (Mark reviewed, Approve and
  Reject all sit on the `new` detail); status moves New → Reviewed → Approved;
  the request leaves "Needs review" (3 → 2) and appears under "In progress" with
  "0 of 1 tasks done" after the task is attached; "Attach task" is offered on
  Approved; the guest list then read "In progress" for REQ-1, i.e. consistent
  with BR-03.
- Issue: after Mark reviewed + Approve the activity shows two identical
  "You received this request" entries (one "now", one "32 seconds ago"); the
  approve transition writes the same event label as the triage step.
- Severity: **low** (audit trail looks duplicated). Requirement: SC-M01
  expectation; FR-12 wording for the guest side only.

### SC-M05 — Handle feedback (actor label)

- Steps: opened REQ-5 "Broken link in the footer" (Needs revision) → guest note
  visible → "Start work" → "Mark delivered" with a reply note.
- Working as expected: status path `needs_revision → in_progress → delivered` was
  accepted, the guest's note stayed in the activity, linked tasks/history were
  preserved, and no new request was created (guest total stayed 8; the guest saw
  "Team delivered this request again").
- Issue: the guest's note is rendered as "Team sent feedback: The footer still
  links to the old /support page…" on the staff detail. "Team" is the
  guest-facing role label for the staff side; on a staff screen it reads as if
  the staff team wrote the note. Severity: **medium** (the person handling a
  revision can misread who asked).
- Requirement: FR-12 (role-level actors) — applied to the wrong audience.

### SC-M06 — Staff list and filters

- Steps: workspace intake, then each status chip (All, New, Reviewed, Rejected,
  Approved, In progress, Delivered, Needs revision, Confirmed), then the project
  intake tab.
- Working as expected: default grouping is Needs review / In progress / Awaiting
  guest / Closed, counts 3/3/0+2 → later 0/2/2/4; each chip restricts the list to
  that raw status and re-labels its group ("New" → "Needs review 2",
  "Reviewed" → "Needs review 1"); project intake shows the identical set and
  counts; staff counts agree with the guest project scope (2 in progress, 2
  awaiting, 8 total).
- Issue A: empty filters (Approved, Delivered, New once drained) show "No
  requests yet" — the same sentence the product uses for an empty workspace, so
  it reads as data loss rather than "nothing in this filter". Severity: **low**.
- Issue B: the selected chip is only a 4 % white fill
  (`oklab(… / 0.04)`) with no `aria-pressed`/`aria-selected`, so the active filter
  is subtle and invisible to assistive tech. Severity: **low**.
- Observation: the chip row wraps onto two lines at 1280 px width.
- Requirement: SC-M06 expectation (groups + agreement with guest scope);
  BR-07 is guest-side only.

### SC-M07 — Staff detail completeness

- Opened REQ-3 "Contact form sends no confirmation" (`in_progress`, 2 linked
  tasks, 1 done).
- Working as expected: title, status chip, "1 of 2 tasks done" progress bar,
  description (submitter note), activity trail with role actors, both linked
  tasks as links, and exactly the valid actions for the status ("Mark delivered"
  + "Attach task").
- Issue A: no requester information anywhere on the detail — not the name, not
  even "Guest"/role. Scenario expects requester at role level (no email). The
  only trace is the activity line "Team created this request". Severity:
  **medium** (the manager cannot tell who asked or whether it is external).
- Issue B: the "Linked tasks" heading sits flush under the last activity
  timestamp (no spacing), and neither task row shows which one is done even
  though the header says 1 of 2. Severity: **low**.
- Requirement: SC-M07 expectation.

### SC-M09 — Empty triage queue

- Steps: approved the last triaged request (REQ-2) to empty the queue, then
  reopened workspace intake and the "New" chip.
- Actual: the "Needs review" section disappears entirely (groups left: In
  progress, Awaiting guest, Closed); on the default All view there is no
  "nothing to review" line. Filtering "New" shows "No requests yet" although
  eight requests exist.
- Expected: an explicit empty message while other groups stay reachable (they
  are reachable in the All view, so only the message is missing).
- Severity: **low**. Requirement: SC-M09 expectation.

### SC-M08 — Stale transition (partial pass)

- Two sessions of the same staff account opened REQ-6 "Add opening hours to the
  contact page"; session A opened the Deliver dialog, session B delivered first,
  then A pressed Confirm.
- Actual: the dialog body was replaced by "Someone else just changed this
  request. Reloading." and the page then showed the true status (Delivered) and
  the other session's note — no silent failure, no fake success.
- Gap: the message does not name the current status ("Delivered"), so the
  handler must read the refreshed page to learn what happened. Severity:
  **low** (SC-M08 asks for a message with the current status).
- Observation: staff pages refreshed themselves within a few seconds after the
  other session's change (websocket), unlike the guest portal's poll-only list.

## Hypotheses (not verified)

1. The guest activity "Team …" copy is shared with the staff activity component,
   so role-level wording leaks into the staff view (SC-M05); the fix is an
   audience-aware label, not new wording.
2. The intake detail query has no requester join in its response, so the staff
   detail cannot show requester even at role level (SC-M07).
3. "Approve" and "Mark reviewed" both emit the same `received`-style event, which
   is why the activity duplicates (SC-M01); the guest side hides one because it
   maps statuses, not events.
4. Staff list and detail rely on websocket events for freshness while guest
   views poll, which explains the ~15 s lag observed for a guest's own actions
   and the near-instant staff refresh (also seen from P01).
5. The empty-state string "No requests yet" is a single shared key reused for
   filters and true empty scopes, so filtered emptiness always reads like an
   empty workspace (SC-M06/SC-M09).

## Data changed

| Request | Change | Why |
|---|---|---|
| REQ-1 "Add a case studies section" | `new` → `triaged` → `approved`; task `website-refresh-3` created and linked | SC-M01, SC-M03 |
| REQ-2 "Update the pricing table" | `triaged` → `approved` | SC-M09 (empty the queue) |
| REQ-3 "Contact form sends no confirmation" | `in_progress` → `delivered` with note | SC-M04 |
| REQ-5 "Broken link in the footer" | `needs_revision` → `in_progress` → `delivered` with note | SC-M05 (guest then confirmed) |
| REQ-6 "Add opening hours to the contact page" | `needs_revision` → `in_progress` → `delivered` (session B, session A conflict) | SC-M08 |
| REQ-8 "Add a changelog page for release notes" | `new` → `rejected` with note | SC-M02 |

No request deleted, no member or workspace setting changed.
