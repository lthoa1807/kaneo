# Requirement Specification: improve-ux-portal
Version: 2 | Status: DRAFT

## 1. Goal and context

The Intake Portal is shipped and in production use (`feature/guest-request-tracking`). An approved UX review (`docs/ux-control/2026-11-28-intake-portal/`, PR #20) consolidated 26 findings into 13 requirements and an approved prototype (PR-01). This feature applies those 13 requirements as a **delta on the existing implementation** — no re-development of the portal, no new design language.

Scope source of truth: `05-handoff/ux-improvement-specification.md` (UX-01 … UX-13) and the prototype `04-improvements/prototype/index.html`.

## 2. User stories

- As a **guest**, I want to send a request and follow it from a phone and a keyboard, so that I am not blocked by a control I cannot reach.
- As a **guest**, I want to know what happened to finished requests, so that I do not have to open every row.
- As a **guest**, I want one name per state and a stepper that shows where my request is, so that I trust the status.
- As an **intake manager**, I want to see who asked, what was said and which tasks exist, so that I can decide without guessing.
- As an **intake manager**, I want to search, filter by project and see who owns a row in a 100+ row queue, so that the queue stays workable.
- As a **workspace owner/admin**, I want to assign any member to a request at review time, so that a shared inbox has an owner.
- As a **read-only viewer**, I want to read intake requests in projects I can access, so that I can follow demand without changing it.

## 3. Actors and roles

| Actor | Identity / permission | Scope today |
|---|---|---|
| Guest | workspace member with identity kind `guest` | Own requests only (`createdById = self`) |
| Intake manager (member) | `intakeRequest:manage`, not project owner | Requests in projects they can access |
| Viewer | `intakeRequest:read` only | Project-wide after FR-02 |
| Workspace owner/admin | workspace role `owner` or `admin` (carries `intakeRequest:manage`) | All projects in the workspace |

Kaneo has **no project-level owner** (`project` table has no owner column; roles are workspace roles from better-auth: `owner`, `admin`, `member`, `viewer`, `guest`). Where UX-13 and BR-11 say "owner", they mean the workspace `owner`/`admin` role — the actor the review called "P04 admin/owner". "Member" means a `manage` holder that is neither `owner` nor `admin`.

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | The API is the authorization boundary. A hidden control is never the check; a rejected call (403/404/409) leaves the UI recoverable. |
| BR-02 | Guest surfaces never contain another guest's request, staff names, e-mails, linked tasks or project internals. The requester row is staff-only. |
| BR-03 | All user-facing copy lives in `i18n/en-US.json` under `intake.*`; guest wording stays **You / Team**, no status-machine jargon. |
| BR-04 | Reuse existing tokens and components. No new palette, no new dependency, no second design language. |
| BR-05 | One aggregate per list: counts come from the server on the same access/project scope and never depend on pagination or the selected group. |
| BR-06 | Realtime stays on existing events + query invalidation. Redis remains optional; no new service, no faster polling. |
| BR-07 | `prefers-reduced-motion` is honoured; no motion is required to understand a state change. |
| BR-08 | Legal transitions come from `TRANSITIONS` in `apps/api/src/intake/controllers/transition-intake-request.ts`; the client mirrors it, the server enforces it. |
| BR-09 | Tasks attach only in `approved`, `in_progress`, `needs_revision` (`ATTACHABLE_STATUSES`). |
| BR-10 | `confirmed` and `rejected` are terminal; the stepper keeps one current step, never all-done. |
| BR-11 | Assignment: a workspace `owner`/`admin` may assign any member or clear; a member (holding `manage` but not `owner`/`admin`) may only set or clear themselves; a viewer may never assign. Compared by target user id, not only by permission. |
| BR-12 | The only schema change is a nullable `intake_request.assignee_id` (FK → user, `onDelete: set null`, indexed with status). Additive, no backfill, existing rows stay valid. |
| BR-13 | "Completed or declined" means exactly `confirmed` + `rejected` and is excluded from the donut and its percentages. |

## 5. Functional requirements

| ID | Requirement | Priority | Source |
|---|---|---|---|
| FR-01 | The portal is fully usable at 375×812 and 320×568 and from a keyboard: dialog actions stay inside the viewport, rows stack with full titles and status, detail content is reachable by Tab/arrows/PageDown. | Must | UX-01 |
| FR-02 | A staff member with `read` but not `manage` sees the intake queue and opens requests in accessible projects, read-only; `read` scope becomes project-wide; guests stay ownership-scoped. | Must | UX-02 |
| FR-03 | Every action gives immediate feedback: field-level validation on attempt, pending state with duplicate submit blocked, stale conflict names the current status, list/counts/detail refresh without reload. | Must | UX-03 |
| FR-04 | Every empty and loading state names its scope: first-visit screen vs empty group/filter, counts stay visible including 0, skeleton matches final geometry, a created request appears first in its group. | Must | UX-04 |
| FR-05 | Staff detail shows the requester, labels activity reader-relatively (guest feedback vs staff), one approval writes one activity entry, and linked tasks render per-task state plus progress. | Must | UX-05 |
| FR-06 | Guests who reach staff-only routes land on My requests; denied/missing pages explain and offer a way back; foreign request URLs resolve to not-found without data. | Must | UX-06 |
| FR-07 | One name per state across chip, stepper and activity, with exactly one current step including terminal states; guest `delivered` reads **Awaiting confirmation** via `intake.portal.group.awaiting` and `intake.portal.bannerTitle`. | Must | UX-07 |
| FR-08 | Auxiliary shell content sits inside a landmark, the screen-reader-only toggle label sits inside its control, and the staff detail header tab link meets 4.5:1 in both themes. | Should | UX-08 |
| FR-09 | A project-scoped portal names its project under the stable "My requests" heading; the workspace-wide portal claims no project; long names truncate accessibly. | Must | UX-09 |
| FR-10 | The guest overview adds a **Completed or declined** filter row with a count (`confirmed` + `rejected`), outside the donut, served by `group=finished` plus a `finished` count. | Must | UX-10 |
| FR-11 | The staff queue is the same overview + flat list as the guest portal with search (title/requester/tag), project filter, assignee column and API group counts; columns Request · Project · Updated · Status · Assignee · Tags, collapsing below 860 px. | Must | UX-11 |
| FR-12 | The action row is derived from the request status: only legal transitions render, a delivered request offers no triage action and says the guest is awaited, attach only where `ATTACHABLE_STATUSES` allows. | Must | UX-12 |
| FR-13 | A workspace `owner`/`admin` assigns any member at `triaged` only and members self-assign; assignee is shown in the staff queue, never in the guest portal; each change writes one activity entry; API adds `assignee` and `PATCH /requests/{requestId}/assignee`. | Must | UX-13 |

## 6. Non-functional requirements

- **Accessibility:** axe reports 0 violations on guest list/detail, staff list/detail and the new-request dialog, in light and dark at 1346 px and 375 px, after the change. No `scrollable-region-focusable`, no `region` violation on the three primary screens, no horizontal scroll at 375 or 320 px.
- **Performance:** the staff queue stays scannable and responsive with 100+ requests in one project; pagination stays at 20; no N+1 calls; no task/project payload in guest responses.
- **Security / privacy:** every new query and endpoint enforces workspace + project access on the server; guest responses stay ownership-scoped; assignment compares the target user id; no new data reaches guest surfaces.
- **i18n:** `pnpm i18n:check` passes; every new string is a static key under `intake.*`; no untranslated string.
- **Contracts:** `pnpm openapi:check` passes after adding the assignment endpoint and the `finished` group/count; `apps/docs/openapi.json` regenerated with `openapi:check:fix`.
- **Compatibility:** self-hosted single instance without Redis keeps working; the Expo app and MCP are unaffected (no API breaking change: fields are additive and optional).
- **Quality gates:** `pnpm lint` clean; scoped typecheck for `@kaneo/api` and `@kaneo/web`; focused component tests and API integration tests for the touched behaviour.

## 7. Edge cases

1. Guest whose requests are all finished: sees the list and overview, not the first-visit screen (FR-04/FR-10).
2. Zero finished requests: the finished row still shows `0` (FR-10).
3. Count unavailable / request failed: the row hides or shows a dash, never a wrong `0` (FR-10).
4. Stale action (409): message names the current status and offers reload; the UI is not stuck (FR-03, FR-12).
5. Foreign request URL: 404 without data, with a way back (FR-06).
6. Viewer in a workspace where accessible projects have no requests: empty state scoped to that project, not the first-visit screen (FR-04, FR-02).
7. Guest opening `/members` or workspace settings: redirected to My requests (FR-06).
8. Long project name at 375 px: truncates with the full name available (FR-09).
9. Assignee control on a non-`triaged` request: not rendered; a direct API call is refused (FR-13).
10. Member trying to assign another member: refused by the API (FR-13).
11. Reassignment and clearing: one activity entry per change naming actor and both names (FR-13).
12. Assigned member later removed from the workspace: `assignee_id` becomes null via `onDelete: set null`; the row reads "Unassigned" (FR-13, BR-12).
13. Attaching a task to a delivered request: refused; the control is absent (FR-12, BR-09).
14. Two managers assigning at once: last write wins, both activity entries recorded; no status change (FR-13).
15. Very long guest title at 375 px: full title shown, no truncation of the row identity (FR-01).

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | At 375×812 and 320×568 the New request dialog's Send and Cancel are visible without scrolling and usable by touch and keyboard. | FR-01 |
| AC-02 | At 375 px list titles are not truncated; each row shows status and updated time; interactive targets are ≥44×44 px. | FR-01 |
| AC-03 | From a fresh page, Tab reaches the detail content with a visible focus ring; PageDown/arrows reach the stepper. | FR-01 |
| AC-04 | axe reports no `scrollable-region-focusable` on guest or staff detail; no horizontal scroll at 375 or 320 px. | FR-01 |
| AC-05 | A viewer in a workspace with requests sees a non-empty list scoped to accessible projects. | FR-02 |
| AC-06 | A viewer opens a request detail and sees no triage, deliver, attach or assignment control; a direct transition call returns the permission error. | FR-02 |
| AC-07 | A guest still gets 404/redirect for another guest's request. | FR-02 |
| AC-08 | An integration test covers the viewer list scope and guest isolation. | FR-02 |
| AC-09 | After Confirm or Send feedback the detail shows the new status and activity within 1 s; list and summary counts update without reload. | FR-03 |
| AC-10 | Submitting with an empty required field names the field; no primary button is disabled without an explanation. | FR-03 |
| AC-11 | A stale transition message names the request's current status and offers reload. | FR-03 |
| AC-12 | With no requests the summary is hidden and the empty portal explains what a request is and offers New request. | FR-04 |
| AC-13 | Each empty group or filter names itself; no bare "No requests yet". | FR-04 |
| AC-14 | Every legend group keeps a count, including 0; no group is hidden. | FR-04 |
| AC-15 | Skeleton and final summary differ by ≤4 px; a created request is the first row of its group. | FR-04 |
| AC-16 | Staff detail shows the requester; the guest detail and the guest API response do not. | FR-05 |
| AC-17 | A guest revision note on staff detail is labelled as guest feedback; a staff note is not. | FR-05 |
| AC-18 | One approval produces exactly one activity entry. | FR-05 |
| AC-19 | Linked tasks render as a separated section with each task's state and a progress summary. | FR-05 |
| AC-20 | A guest opening `/members` or workspace settings lands on My requests, never on an empty settings form. | FR-06 |
| AC-21 | A denied or missing page shows a return action; foreign request URLs resolve to not-found without data. | FR-06 |
| AC-22 | In `confirmed`, exactly one step has `aria-current="step"` and its label matches the status chip. | FR-07 |
| AC-23 | `needs_revision` marks step 3 with its note; `rejected` renders the terminal branch. | FR-07 |
| AC-24 | Guest `delivered` reads **Awaiting confirmation** in the legend, row badge, detail banner and stepper (keys `intake.portal.group.awaiting`, `intake.portal.bannerTitle`). | FR-07 |
| AC-25 | `pnpm i18n:check` passes; no untranslated string. | FR-07 |
| AC-26 | axe `region` reports no nodes on guest list, staff list and detail. | FR-08 |
| AC-27 | axe `color-contrast` passes on the staff detail header in light and dark; a manual spot check confirms 4.5:1. | FR-08 |
| AC-28 | The project-scoped portal shows the project name; the all-projects portal does not claim one. | FR-09 |
| AC-29 | At 375 px a long project name truncates with the full name available to assistive tech. | FR-09 |
| AC-30 | The legend always lists the finished count, including 0, and selecting it returns exactly `confirmed` + `rejected`. | FR-10 |
| AC-31 | The donut centre and the three percentages never include finished requests. | FR-10 |
| AC-32 | Finished rows carry "Completed" or "Declined", never an open-group label. | FR-10 |
| AC-33 | A guest with only finished requests sees the list and overview, not the first-visit screen. | FR-10 |
| AC-34 | Search narrows by title, requester and tag within the current project filter and states when nothing matches. | FR-11 |
| AC-35 | Row and column header agree on request, project, updated, status, assignee, tags; columns collapse to title/status/meta/assignee/tags at ≤860 px. | FR-11 |
| AC-36 | Legend groups match the API: Needs review = `new`+`triaged`, In progress = `approved`+`in_progress`+`needs_revision`, Awaiting guest = `delivered`, Completed or declined = `confirmed`+`rejected`. | FR-11 |
| AC-37 | A 100+ request project stays scannable with no horizontal scroll at 375 or 320 px. | FR-11 |
| AC-38 | For each status the rendered actions equal the legal `manage` transitions; no button can produce a 409 by itself. | FR-12 |
| AC-39 | A delivered request shows no Approve/Decline/Attach and states that the guest is awaited. | FR-12 |
| AC-40 | Attach task appears only for approved, in progress and needs revision. | FR-12 |
| AC-41 | The owner can set any member or clear the assignee; a member can only set or clear themselves; a viewer cannot; the API refuses the rest. | FR-13 |
| AC-42 | The assignment control renders only on `triaged` and is absent on new, approved, in progress, delivered and finished. | FR-13 |
| AC-43 | Assignment does not change status, the stepper or who may confirm. | FR-13 |
| AC-44 | The staff queue shows the assignee column ("Unassigned" when empty); the guest portal never shows an assignee. | FR-13 |
| AC-45 | Reassigning writes one activity entry naming the actor and both names. | FR-13 |
| AC-46 | The migration is additive and nullable; existing requests remain valid. | FR-13 |
| AC-47 | `pnpm openapi:check` passes and the committed `apps/docs/openapi.json` includes the assignment endpoint, `assignee` and the `finished` group. | FR-10, FR-13 |

## 9. Out of scope

- **Server-side search for 100+ rows** (UX-11 follow-up): search filters the loaded page (20 per page), as the prototype does and as the approved acceptance criteria require.
- Grid/card view, stage accordions, a separate history route or a second mobile-only route.
- Any alternative to FR-02: `read` is widened to project-wide; removing `intakeRequest:read` from the viewer role is not done.
- New palette, new dependency, second design language, email/notification copy, or prototype/Docs-site artwork.
- Backfill of `assignee_id` for existing requests; changes to other tables.
- The Expo app and the MCP package (no behaviour change; API additions stay optional).
- Re-opening the approved UX review or the prototype (`docs/ux-control/**` is input, not deliverable).

## 10. Open questions

None. UX-02 resolved on 2026-11-29: `read` becomes project-wide (user decision, in chat).

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-11-29 | Initial spec derived from the approved UX handoff (UX-01 … UX-13) | — |
| 2 | 2026-11-29 | Clarified that "owner" is the workspace `owner`/`admin` role; Kaneo has no project-level owner (G1 review note "project owner?") | §3 actors, BR-11, FR-13 wording |
