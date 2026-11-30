# Implementation Plan: improve-ux-portal
Version: 1 | Status: DRAFT

## Technical solution overview

Seven vertical slices over the shipped portal. Each slice is independently reviewable and shippable; none requires the next one to build.

- **Server:** two additive changes and one scope change.
  - `group=finished` + a `finished` count in `list-intake-requests`, `intake-groups.ts` (API + web duplicate).
  - `intake_request.assignee_id` (nullable, FK `user`, `onDelete: set null`, indexed with status) + `PATCH /requests/{requestId}/assignee` + `assignee` on responses + one `intake_activity` row per change.
  - UX-02: a third actor class in `intake/shared/intake-actor.ts` — *reader* (holds `read`, is not a guest) — so list and detail are project-scoped instead of ownership-scoped. Guest detection uses the existing `isGuestRole` helper, not a second source of truth.
- **Web:** reuse `components/intake/*`; no new state library. The action row is derived from a single `TRANSITIONS` mirror, the summary keeps one server aggregate, the finished row is a filter outside the donut, and assignment is one select rendered only on `triaged`.
- **Contracts:** `openapi:check:fix` after P4 and P5; `i18n:check` after every phase. Migrations are additive and generated with `db:generate`.
- **Decisions carried into the plan:** a *reader* sees the staff detail (requester + activity + linked tasks) with no action row — same layout as a member, per persona P03 and FR-02; guest surfaces never receive `assignee` (response mapping, not UI hiding).

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Copy, states and one current step (UX-03/04/07) | — | Validation on attempt, scoped empty states, "Awaiting confirmation", one current step |
| P2 | Mobile and keyboard reachability (UX-01) | P1 | 375/320 usable, dialog actions in view, keyboard reaches detail |
| P3 | Staff context and lifecycle actions (UX-05/12) | P1 | Requester + reader-relative activity + tasks, action row mirrors `TRANSITIONS` |
| P4 | Heading, finished filter, staff queue (UX-09/10/11) | P1 | Project subheading, finished row + count, 6-column queue with search/filter |
| P5 | Assignee (UX-13) | P3 (P4 in practice) | Nullable column + endpoint + select on `triaged`, assignee column |
| P6 | Read-only staff scope (UX-02) | P3 | Viewer sees accessible projects, read-only, with integration test |
| P7 | Route guard and shell a11y (UX-06/08) | — | Guest lands on My requests, landmarks + contrast fixed |

---

## P1 - Copy, states and one current step

### Objective
Every action gives feedback, every empty/loading state names its scope, and each status has one name and exactly one current step.

### Scope
`i18n/en-US.json`, `apps/web/src/components/intake/**`, `apps/web/src/hooks/queries/intake/**`

### Dependencies
None.

### Tasks
- [ ] Form: title placeholder + hint, validation on attempt with `aria-invalid`/`aria-describedby`, focus to the invalid field, pending state, duplicate submit blocked.
- [ ] Stale transition (409): message naming the current status + reload action; success invalidation covers detail, list, counts, activity.
- [ ] Empty states: first visit vs group empty vs filter no-match, each naming its scope; summary hidden on first visit.
- [ ] Counts: every legend group keeps a count including 0; skeleton geometry within 4 px.
- [ ] Stepper: one `aria-current="step"` in every status, terminal keeps the last step current, rejected branch; labels from the same i18n keys as the badge.
- [ ] i18n: `intake.portal.group.awaiting` → "Awaiting confirmation", `intake.portal.bannerTitle` shortened; finished/badge copy consistent.

### Expected Files
`intake-request-form-modal.tsx`, `guest-portal-page.tsx`, `intake-summary.tsx`, `intake-status-badge.tsx`, `intake-status.ts`, `intake-stepper.tsx`, `guest-request-list.tsx`, `request-note-dialog.tsx`, `guest-request-detail.tsx`, plus their `*.test.tsx`, `i18n/en-US.json`.

### Acceptance Criteria
AC-09 … AC-15, AC-22 … AC-25.

### Test Requirements
Component tests for validation/pending, empty-state selection, count rendering and the stepper per status; `pnpm i18n:check`.

### Risk Assessment
Copy churn can break existing tests that assert strings — update by key, not by literal. Low schema risk (none).

### Rollback / Migration
None (no database change).

---

## P2 - Mobile and keyboard reachability

### Objective
The portal is fully usable at 375×812 and 320×568 and from a keyboard.

### Scope
`apps/web/src/components/intake/**`, `apps/web/src/components/ui/dialog.tsx`

### Dependencies
P1.

### Tasks
- [ ] Dialog: `max-height: 100dvh`, fixed header/footer, scrolling body; Send/Cancel inside the viewport at 320×568; focus to first field, return to trigger.
- [ ] Lists: stack at ≤860 px to title/status + meta + assignee + tags with labels repeated in text; no truncation of the row identity; 44 px targets.
- [ ] Detail: document scroll inside `main`, focus to `h1` on view change, stepper reachable by Tab and PageDown/arrows; no nested scroll region requiring `tabindex`.
- [ ] Contrast/landmarks audit hook for P7: record current axe output for these screens as the baseline.

### Expected Files
`guest-request-list.tsx`, `intake-request-list.tsx`, `guest-request-detail.tsx`, `staff-request-detail.tsx`, `intake-request-form-modal.tsx`, `components/ui/dialog.tsx`, related tests.

### Acceptance Criteria
AC-01 … AC-04.

### Test Requirements
Component tests for the 320 px dialog layout and focus order where testable; browser check at 375/320 recorded in the phase review.

### Risk Assessment
`components/ui/dialog.tsx` is shared with other features — change only what the portal needs and re-check one non-intake dialog.

### Rollback / Migration
None.

---

## P3 - Staff context and lifecycle actions

### Objective
A manager can decide from the detail screen: who asked, what was said, which tasks exist, and only the actions the API allows.

### Scope
`apps/web/src/components/intake/**`, `apps/api/src/intake/controllers/list-intake-activity.ts`, `apps/api/src/intake/response.ts`

### Dependencies
P1.

### Tasks
- [ ] Requester row on staff detail only; guest response/detail unchanged (regression assertion).
- [ ] Activity labelling: guest revision note reads as guest feedback on staff detail; staff note does not; keep `intake.activity.you/team` for guests.
- [ ] One approval = one activity entry (dedupe at the write path if the extra row is client-side).
- [ ] Linked tasks section: per-task state + progress heading; hidden or explained when empty.
- [ ] Action row derived from a single `TRANSITIONS` mirror (`intake-actions.ts`); delivered states "waiting for the guest"; attach only in approved/in progress/needs revision.

### Expected Files
`intake-activity-list.tsx`, `staff-request-detail.tsx`, `intake-progress.tsx`, new `intake-actions.ts` + test, `list-intake-activity.ts` (label only), `response.ts` (if a field is missing), tests.

### Acceptance Criteria
AC-16 … AC-19, AC-38 … AC-40.

### Test Requirements
Unit test on the actions mirror for all 8 statuses × 4 actor classes; component test for the guest-feedback label; integration test that a second approval does not create a second entry (if server-side).

### Risk Assessment
Mirroring `TRANSITIONS` in the client can drift. Mitigation: one module, a table-driven test asserting the legal set per status, and the server stays the guard.

### Rollback / Migration
None.

---

## P4 - Heading, finished filter, staff queue

### Objective
Guests see where they are and what is finished; staff get a queue that works at 100+ rows.

### Scope
`apps/api/src/intake/**`, `apps/web/src/components/intake/**`, `apps/web/src/fetchers/intake/**`, `apps/web/src/hooks/queries/intake/**`, `i18n/en-US.json`, `apps/docs/openapi.json`

### Dependencies
P1.

### Tasks
- [ ] API: add `finished` to `INTAKE_GROUP_VALUES` + `groupStatuses` (`confirmed` + `rejected`), `finished` to the count query and to the list response schema; keep the existing ordering.
- [ ] Web: portal subheading names the project (project scope only) with accessible truncation; project-scoped page title stays "My requests".
- [ ] Summary: three ring groups + the **Completed or declined** row (hollow swatch, `aria-pressed`, count, no percentage); dash when the count is unavailable.
- [ ] Staff queue: search (title/requester/tag), project filter (admin defaults to all), six columns, group counts from the same response; empty/no-match states; pagination stays 20.
- [ ] Mirror `intake-groups.ts` (web) and update `intake-groups.test.ts`; `openapi:check:fix`.

### Expected Files
`apps/api/src/intake/intake-groups.ts`, `controllers/list-intake-requests.ts`, `schema.ts`, `response.ts`, `apps/web/src/components/intake/intake-groups.ts`, `intake-summary.tsx`, `guest-portal-page.tsx`, `staff-intake-page.tsx`, `intake-request-list.tsx`, new `staff-queue-toolbar.tsx`, `use-get-intake-requests.ts`, `list-intake-requests.ts` (fetcher), `i18n/en-US.json`, `apps/docs/openapi.json`, tests.

### Acceptance Criteria
AC-28 … AC-37, AC-47 (finished part).

### Test Requirements
API integration test for `group=finished` and the finished count (own scope + manager scope); web tests for group mapping and the finished row; `openapi:check`.

### Risk Assessment
Counts and the list must stay on one scope — reuse the existing `scopeWhere`; a second query would drift. 100+ rows: no per-row fetches.

### Rollback / Migration
None (no schema change). Revert = drop `finished` from the enum, response and UI together.

---

## P5 - Assignee

### Objective
An owner/admin can put a name on a request at review time; a member can take it themselves; the queue shows it.

### Scope
`apps/api/src/database/schema.ts`, `apps/api/drizzle/**`, `apps/api/src/intake/**`, `apps/web/src/components/intake/**`, `apps/web/src/fetchers/intake/**`, `apps/web/src/hooks/mutations/intake/**`, `i18n/en-US.json`, `apps/docs/openapi.json`, `tests/api-integration/**`

### Dependencies
P3, P4.

### Tasks
- [ ] Schema: `assigneeId` text → `user.id`, `onDelete: set null`, `onUpdate: cascade`; index `(project_id, status)` unchanged, add `intake_request_assigneeId_idx`; generate migration with `db:generate` and inspect the SQL.
- [ ] Controller `assign-intake-request.ts`: workspace access + `manage`; target must be an active workspace member (`assert-assignable-user`); member may only set/clear self; owner/admin any member; write one `intake_activity` entry naming actor + both names; return the updated request.
- [ ] Route `PATCH /requests/{requestId}/assignee` with Zod body (`assigneeId: string | null`), OpenAPI description, 403/404/409 responses.
- [ ] `assignee` on list + detail responses (id + display name); **not** on guest responses.
- [ ] Web: `intake-assignee-select.tsx` rendered on `triaged` only, options filtered by role, pending state, error message; assignee column in the queue reads "Unassigned" when empty; fetcher + mutation + invalidation of detail/list/counts.
- [ ] i18n keys for label, unassigned, member-restriction message.

### Expected Files
`apps/api/src/database/schema.ts`, new migration under `apps/api/drizzle/`, new `controllers/assign-intake-request.ts`, `index.ts` (route), `response.ts`, `schema.ts`, `apps/web/src/components/intake/intake-assignee-select.tsx` + test, `intake-request-list.tsx`, `staff-request-detail.tsx`, `fetchers/intake/assign-intake-request.ts`, `hooks/mutations/intake/use-assign-intake-request.ts`, `i18n/en-US.json`, `apps/docs/openapi.json`, `tests/api-integration/intake-assignee.test.ts`.

### Acceptance Criteria
AC-41 … AC-47.

### Test Requirements
Integration: owner assigns another member; member assigns self; member assigns another → 403; viewer → 403; non-`triaged` → 409; clearing; activity row written; guest list/detail response has no `assignee`; migration applies on an existing row set.

### Risk Assessment
Widening only by one nullable column; the permission check compares the target user id, not just the capability. Risk of leaking member names into guest payloads — covered by an explicit assertion.

### Rollback / Migration
Additive migration (`ADD COLUMN`, `ADD INDEX`). Rollback = drop the column and the route; no data loss for existing requests.

---

## P6 - Read-only staff scope

### Objective
A staff member with `read` and no `manage` reads the queue and requests in accessible projects, with no way to change them.

### Scope
`apps/api/src/intake/shared/intake-actor.ts`, `apps/api/src/intake/controllers/list-intake-requests.ts`, `apps/api/src/intake/controllers/get-intake-request.ts`, `apps/api/src/workspace-members/is-guest-role.ts`, `apps/web/src/components/intake/**`, `tests/api-integration/**`

### Dependencies
P3.

### Tasks
- [ ] Actor classifier returns `manage | read | guest`; guest = `isGuestRole` of the caller's workspace role; `read` = holds `intakeRequest:read` and not `manage`.
- [ ] List: `read` scope = projects the caller can access (same `accessibleProjectIds` path as manage), counts included.
- [ ] Detail: `read` may open any request in an accessible project; keeps the staff payload (requester, activity, tasks) and receives no action controls.
- [ ] Web: read-only note above the overview, no action row, no assignment control, 375 px visible.
- [ ] Integration test: viewer list is non-empty and project-scoped; guest still 404 for a foreign request; viewer transition call → permission error.

### Expected Files
`shared/intake-actor.ts`, `controllers/list-intake-requests.ts`, `controllers/get-intake-request.ts`, `guest-portal-page.tsx` / `staff-intake-page.tsx` (read-only note), `staff-request-detail.tsx` (no actions), `tests/api-integration/intake-viewer-scope.test.ts`.

### Acceptance Criteria
AC-05 … AC-08.

### Test Requirements
Integration test as above (list scope, guest isolation, transition denial).

### Risk Assessment
The main risk is leaking another guest's request: guest detection must key off the role, and the guest path must stay untouched (assert in test).

### Rollback / Migration
None.

---

## P7 - Route guard and shell accessibility

### Objective
A guest never lands on a staff-only screen, and the shell passes landmarks and contrast.

### Scope
`apps/web/src/routes/**`, `apps/web/src/components/**`, `i18n/en-US.json`

### Dependencies
None (independent of P1–P6).

### Tasks
- [ ] Route guard at the boundary by identity kind: guest on `/members` or workspace settings → My requests.
- [ ] Denied/missing screen: `h1` naming the outcome, return action first in focus order.
- [ ] Shell: auxiliary content inside a landmark; screen-reader-only toggle label inside its control; staff detail header tab link uses an existing token at ≥4.5:1 in both themes.

### Expected Files
Route files for members/settings, `components/intake/guest-portal-layout.tsx`, shell layout component with the toggle, staff detail header link, related tests.

### Acceptance Criteria
AC-20, AC-21, AC-26, AC-27.

### Test Requirements
Component test for the guard decision; axe run (light + dark) on guest list, staff list, detail, dialog; manual contrast spot check recorded in the review.

### Risk Assessment
The guard sits on a shared route boundary — a wrong condition locks staff out. Test both identities; keep the check declarative.

### Rollback / Migration
None.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-11-29 | Initial plan, 7 phases in the order of the approved spec | — |
