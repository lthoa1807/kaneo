# Phase 05 — Persona Experience: P01 Guest

- **Phase:** 05 (Persona Experience)
- **Date:** 2026-11-29
- **Persona:** P01 — Guest requester (external), role `guest`
- **URL:** http://localhost:5173/dashboard/workspace/Xqd7nh8dagAunFI9EeNRAJkFdsUPj4Ms/my-requests
  (project scope: .../project/dl22mqir8ojaidrwximh6kve/requests)
- **Account:** uxr.guest@test.local
- **Environment:** local test instance (web :5173, API :1337), disposable data
- **Method:** browser (agent-browser), real clicks and keyboard only; no product
  code touched, no commits

## Results

| Scenario | Result | Observation | Evidence |
|---|---|---|---|
| SC-G01 Empty portal | **Blocked** | No request-less guest is seeded (guest owns all 8 requests) and creating one needs workspace changes. | — |
| SC-G02 Create a request | **Issue** | Empty submit is impossible (button disabled, no message); creation works and counts update without reload, but the new row lands second-to-last. | `evidence/guest/sc-g02-create-request/step-01-dialog-empty-disabled-submit.png`, `step-02-created-count-updated.png` |
| SC-G03 Summary counts | **Pass** | 3 groups + All; seed read 2/2/2 + All 7, after SC-G02 3/2/2 + All 8 (3+2+2 = 7 open, rejected only in All); counts did not change while switching groups. | (measured via DOM; see G05 shot) |
| SC-G04 Filter by group | **Issue** | Filtering and keyboard both work, `aria-pressed` correct; empty group says only "No requests in this group." | `evidence/guest/sc-g04-filter-groups/step-02-empty-group-generic-message.png` |
| SC-G05 Confirm delivery | **Issue** | Detail confirms at once and drops the actions, but the list/summary stayed stale ~15–30 s; confirmed state has no `aria-current`. | `evidence/guest/sc-g05-confirm-delivery/step-01-delivered-detail-stepper.png`, `step-02-confirmed-no-actions.png` |
| SC-G06 Feedback loop | **Issue** | Note required (disabled submit); after sending, the detail page did not change at all until a manual reload; after staff re-delivery the loop reads correctly and Confirm is available. | `evidence/guest/sc-g06-feedback-loop/step-02-needs-revision-step3.png`, `step-03-redelivered-activity.png` |
| SC-G07 Stepper truthfulness | **Issue** | new/in_progress/delivered mark the right step by text + `aria-current`; `confirmed` marks none; rejected is a clean terminal branch. | `evidence/guest/sc-g07-stepper/step-01-rejected-terminal-branch.png` |
| SC-G08 Large list | **Blocked** | Bulk seed not present (no project with >100 guest requests); "Show all requests" not reachable. | — |
| SC-G09 Mobile 375 px | **Issue** | Summary and stepper adapt (vertical, no horizontal scroll); request titles clip to "A…" and the New request sheet's actions sit below the viewport. | `evidence/guest/sc-g09-mobile/step-01-mobile-list-375.png`, `step-02-mobile-detail-stepper.png`, `step-03-mobile-new-request-form.png` |
| SC-G10 Privacy boundary | **Pass** (partial) | Task route → bare "Not Found" with no explanation; project board → "You don't have access"; sidebar offers only My requests + account Settings; no staff name or task title on the guest surface. Second guest not seeded (see notes). | `evidence/guest/sc-g10-privacy/step-01-task-route-denied.png` |
| SC-G11 Loading and staleness | **Issue** | Skeleton exists (11 placeholders) but its geometry differs from the final summary; staff-side changes reached the open portal without reload (≈15 s); counts are not a live region. | (measured via DOM; no usable screenshot of the skeleton) |
| SC-G12 Project scope vs all | **Pass** (partial) | Project page shows the same 8 requests/counts for the only project; no other project exists for this guest, so cross-project isolation is unverified; the scoped page has no project name in its heading. | `evidence/guest/sc-g12-project-scope/step-01-project-scoped-requests.png` |

## Issues in detail

### SC-G02 — Create a request

- Steps run: New request → empty title → submit; then space-only title; then
  project "Website refresh", title "Add a changelog page for release notes",
  details, Send request.
- Expected: validation message tied to the field, no request on empty submit.
  Actual: `Send request` is `disabled` from the moment the dialog opens and no
  message appears; a whitespace-only title also keeps it disabled. A guest
  cannot trigger or read a field error, only infer why the button is dead.
- Expected: the new request appears under "Waiting for review". Actual: created
  REQ-8 shows "Waiting for review" in its status cell but is placed seventh of
  eight rows (after the In progress rows, before the rejected row). With the
  Waiting filter applied it does sit with REQ-1/REQ-2.
- Working as expected: counts moved 2→3 and 7→8 with no reload, a "Request sent"
  dialog appeared, and focus returned to the "New request" button.
- Severity: **low** (validation feedback), **low** (list position; ordering is
  not specified in the requirement spec).
- Requirement: SC-G02 expectation; FR-09/BR-08 do not cover the create form.

### SC-G04 — Empty group state

- Steps: clicked each group, then All, then re-entered groups with Tab/Shift+Tab
  and activated "Awaiting your confirmation" with Enter.
- Working as expected: list matches the group, `aria-pressed` flips correctly,
  All clears the filter, every group is reachable by keyboard (tab order:
  Review → 4 groups → first row), focus stays on the activated group.
- Expected: a group-specific empty state. Actual with 0 awaiting requests:
  "No requests in this group." — correct in substance but identical for every
  group; nothing names "Awaiting your confirmation" or says "nothing to confirm".
- Severity: **low**. Requirement: FR-02/BR-07 (state) plus SC-G04 expectation.

### SC-G05 — Confirm delivery

- Steps: awaiting banner "Review" → filtered to Awaiting → opened
  "Logo looks blurry on the homepage" (REQ-4) → "Looks good, confirm".
- Working as expected: at `delivered` the detail shows one primary action plus
  "Need feedback", the note from staff is readable, and after confirming the
  status chip reads "Confirmed", both actions disappear, and the activity gains
  "You confirmed this request" + "Confirmed on 11/29/2026".
- Issue A (staleness): back on the list the summary still read "Awaiting your
  confirmation 2" and REQ-4 still read "Awaiting your confirmation" at 0.6 s and
  6 s, and only after ~15 s did the count drop to 1 and the row move to the
  closed end as "Confirmed". Expected per BR-13: counts change immediately with
  no reload. Severity: **medium** (self-heals within the 30 s poll budget, but
  BR-13 asks for invalidation, and the guest sees the wrong state right after
  their own action).
- Issue B (terminal state): after confirming, no step carries
  `aria-current="step"` — all five `<li>` are `done`. The status text is
  "Confirmed" while the fifth step is labelled "Completed". Expected per
  BR-12/FR-06: current state readable by text and `aria-current`. Severity:
  **medium** (screen-reader users get no current step; vocabulary split).
- Issue C (irreversible one click): the confirm is terminal with no dialog and
  no undo. Expected "reversible-by-nothing"; the only protection is that the
  button is the second of two. Severity: **low**.

### SC-G06 — Feedback loop

- Steps: opened "Broken link in the footer" (REQ-5, delivered) → Need feedback →
  empty note (Confirm disabled) → space-only note (still disabled) → typed the
  note → Confirm.
- Issue (main): after Confirm the dialog closed and **nothing else changed** —
  header still "Delivered", stepper still step 4, activity unchanged, no toast,
  no console error. A manual reload showed status "Needs revision", step 3
  current with "You sent feedback", and the note in the activity. Expected:
  immediate visible change or feedback that it was sent (FR-08/BR-13). Severity:
  **medium-high** — it looks like the feedback was lost, so a guest may resend it
  or confirm instead.
- After staff re-delivered (SC-M05): stepper step 4 current (`aria-current` ok),
  activity reads "Team delivered this request again: <note>", "Team started
  working…", "You sent feedback: <note>", no staff names, no `task_linked`
  entries, same REQ-5 (total stayed 8), and "Looks good, confirm" was offered
  again — all as expected.
- Expected "note required with a clear error": actual is a disabled Confirm with
  no message. Severity: **low**.
- Requirement: BR-11, BR-13, FR-08, FR-12.

### SC-G07 — Stepper truthfulness

- Measured per status: `new` → step 1 current; `in_progress` → step 3 current;
  `delivered` → step 4 current; `needs_revision` → step 3 current + "You sent
  feedback"; `confirmed` → **no** `aria-current` (all done); `rejected` → 3 nodes
  (Submitted, Received, Rejected) with `data-state="rejected"` and
  "This request was rejected" plus the reason in activity.
- Labels are guest language ("Received", "Awaiting your confirmation"), no
  status codes leak.
- Issue: same as SC-G05 Issue B — terminal confirmed loses the current-step
  marker and mixes "Confirmed" (chip) with "Completed" (step 5).
- Severity: **medium**. Requirement: BR-10, BR-12, FR-06, FR-07.

### SC-G09 — Mobile 375 px

- Viewport set to 375×812 (`set viewport 375 812`); document `scrollWidth` =
  375, so no horizontal overflow anywhere.
- Summary: chart + 4 group rows fit; labels and counts not clipped.
- Detail: stepper stacks vertically (5 × 325 px rows), "You sent feedback" note
  visible, activity readable.
- Issue A (blocking): the New request sheet is a bottom sheet 533 px tall whose
  content is 645 px; `Cancel` sits at y=873 and `Send request` at y=829 with a
  812 px viewport. The sheet has `overflow: visible`, `body` is `overflow:
  hidden`, no inner element scrolls, and a mouse wheel does not move it. The
  buttons exist and become enabled with a valid form, but a touch user cannot
  reach them (only Tab+Enter from a hardware keyboard reaches Cancel). Severity:
  **high** — submitting a request is impossible at 375 px (FR-11).
- Issue B: rows clip titles to "A…", "U…", "Contact f…", "Broken li…" while the
  project column keeps its space; the header ("ID / Project / Received" over
  "Request / Status") wraps into two misaligned lines above the rows. Severity:
  **medium** (FR-11: no clipped labels; the request name is the one thing a guest
  needs).
- Issue C: targets are below 44 px — group buttons 32 px tall, "New request"
  32 px, sidebar toggle 24 px. Severity: **low**.
- Note: the "Need feedback" sheet fits comfortably (335 px, buttons at 716/760).

### SC-G10 — Privacy

- Task route `/task/abcdefghijklmnopqrstuvwx` → a bare "Not Found" line in the
  content area (expected not-found). The router has no not-found component, so
  the guest gets two words, no explanation and no way back other than the
  sidebar; the console logged a TanStack Router warning about the missing
  `notFoundComponent`. Severity: **low** (correct status, poor recovery).
- Project board route `/project/<id>/board` → "You don't have access to this
  project / Ask a workspace admin to give you access." The message confirms the
  project exists rather than answering not-found; severity **low** (no data
  leaked beyond existence).
- Sidebar for the guest: "My requests" + account "Settings" only (Settings opens
  `/settings/account/information`, no members/projects). No projects/tasks/
  members navigation.
- Guest detail for REQ-3 (2 linked tasks): no task titles, no `task_linked`
  activity, only "1 of 2 tasks done" — matches the design (guest sees the
  progress count only).
- Not testable: another guest's request URL (no second guest seeded).

### SC-G11 — Loading and staleness

- To create a slow load I delayed `/intake*` fetches by 6 s from a page init
  script, then loaded the portal: 11 skeleton nodes rendered (summary rows
  766×32 at y=178/212/246, chart box 96×96), no `h2` during load.
- After data arrived the summary uses a 2-column grid (382×32 each) plus a
  full-width "All requests" row ending at y≈289, versus the skeleton's stacked
  full-width rows ending at y≈323: the placeholder does not match the final
  geometry, so the block reflows when counts land (FR-10 asks for no layout
  shift). Severity: **low-medium** (small shift, ~30 px inside the card).
- Staleness: with the list open, a staff delivery appeared without any reload
  (REQ-3 and REQ-6 gained "Awaiting your confirmation", counts 2/2, All 8) —
  within the 30 s budget. A guest's own action, by contrast, is poll-only
  (SC-G05/G06).
- Counts are not in an `aria-live` region (only the toast region is `polite`), so
  percentages are not announced repeatedly (BR-14 ok).

### SC-G12 — Project scope

- `/project/dl22…/requests` shows the same 8 requests and the same 3/2/2 + All 8
  counts as `/my-requests`; no request from another project can be observed
  because the guest's intake-projects response contains exactly one project
  ("Website refresh").
- Observation: on the project-scoped page the breadcrumb disappears, the heading
  is still "My requests", and the Project column is dropped — nothing on screen
  names the project, so with several projects a guest could not tell which scope
  they are in (BR-02 is about numbers, not signalling). Severity: **low**
  (single-project workspace today).
- Severity of the unverified part: n/a. Requirement: BR-02.

## Hypotheses (not verified)

1. The guest portal is poll-only (~15 s) and its mutations do not invalidate the
   list/summary/detail queries, while staff pages update within seconds — the
   gap looks like missing `invalidateQueries` on the guest mutation hooks
   (SC-G05, SC-G06), with polling masking it in the list but not in the detail.
2. The dialog/sheet primitive has no `max-height` + scroll container; the New
   request sheet only breaks because it is the tallest form (SC-G09), and the
   shorter feedback/reject sheets would break on a 320 px viewport.
3. The activity component is shared between guest and staff views and hard-codes
   role actors ("Team") — that is why staff see "Team sent feedback" for a
   guest's note (confirmed on the staff side, SC-M05).
4. The stepper marks `aria-current` only for non-terminal states, which is why
   `confirmed` ends with five `done` nodes.
5. Staff and guest vocabularies are maintained separately (guest "In progress"
   covers `approved`; staff chip "Reviewed"/"Approved"), so messages drift
   ("Confirmed" vs "Completed", "Needs review" vs "Waiting for review").

## Data changed

| Request | Change | By |
|---|---|---|
| REQ-8 "Add a changelog page for release notes" | created (`new`) | guest, SC-G02 |
| REQ-4 "Logo looks blurry on the homepage" | `delivered` → `confirmed` | guest, SC-G05 |
| REQ-5 "Broken link in the footer" | `delivered` → `needs_revision` (note), then staff `in_progress` → `delivered` again, then `confirmed` | guest + staff, SC-G06/SC-M05 |

No requests deleted, no members or settings touched. A "Test mobile sheet
overflow" draft was typed into the mobile form and discarded with Escape (no
request created).
