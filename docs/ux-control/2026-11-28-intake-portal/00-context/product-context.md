# Product Context — Intake Portal

Phase 01 (Product Discovery) — 2026-11-28

## Purpose

Kaneo workspaces receive work requests from people outside the team through
informal channels. The Intake Portal gives those requests a tracked object:
a **guest** submits an **Intake Request**, staff triage, work, deliver, and
the guest confirms. Tasks remain internal and are linked, never derived.

Sources: `docs/superpowers/specs/2026-11-24-intake-portal-design.md` §1–§5,
`docs/feature-development/guest-request-tracking/requirement-spec.md` §1–§6.

## Actors (permission matrix)

New permission vocabulary `intakeRequest: [create, read, update, manage]`
in `packages/permissions/src/capabilities.ts`.

| Actor | Capabilities | Sees |
|---|---|---|
| Guest (role `guest`, invited with project access `selected`) | create/read/update own requests; revision + confirm own delivered request | own requests only, inside accessible projects |
| Viewer (staff, read-only) | `intakeRequest:read` | staff list, no actions |
| Member / Admin / Owner | `intakeRequest:manage` | all requests in accessible projects; triage, deliver, attach tasks |
| Workspace admin | member management | invites guests via the invite flow |

Ownership is enforced server-side (`apps/api/src/intake/shared/intake-actor.ts`);
the UI is not the boundary. Guests hold no `project:*` / `task:*` actions, so
project name and linked-task progress must arrive inside intake responses.

## Business workflow / states

```
NEW → TRIAGED → REJECTED (terminal)
             ↘ APPROVED → IN_PROGRESS → DELIVERED → CONFIRMED (terminal)
                                            ↘ NEEDS_REVISION → IN_PROGRESS
```

- Transitions are human decisions; task completion never moves the request.
- Reject requires a note. Revision (`delivered → needs_revision`) requires a
  note; staff re-deliver the same request.
- Task attach allowed only in `approved`, `in_progress`, `needs_revision`.
- `CONFIRMED` / `REJECTED` are terminal; no delete, no reopen.

Guest-facing grouping (summary + stepper) collapses these into three open
groups: waiting for review (`new`, `triaged`), in progress (`approved`,
`in_progress`, `needs_revision`), awaiting your confirmation (`delivered`),
plus "All". Closed requests appear only in the list, not in counts.

## Surfaces and source paths (web)

| Surface | Route | Component |
|---|---|---|
| Guest portal, workspace-wide | `/{ws}/dashboard/.../my-requests` | `apps/web/src/components/intake/guest-portal-page.tsx` |
| Guest portal, project-scoped | `.../project/{projectId}/requests` | same, with `GuestPortalLayout` |
| Guest request detail | `.../project/{projectId}/requests/{requestId}` | `guest-request-detail.tsx`, `intake-request-detail.tsx`, `intake-stepper.tsx` |
| Staff intake, workspace | `.../workspace/{id}/intake` | `staff-intake-page.tsx` |
| Staff intake, project tab | `.../project/{projectId}/intake` | same, `ProjectLayout activeView="intake"` |
| Staff request detail | `.../project/{projectId}/intake/{requestId}` | `staff-request-detail.tsx`, `attach-task-dialog.tsx` |
| Guest invitation | workspace settings / members | `apps/web/src/components/team/invite-team-member-modal.tsx`, `members-table.tsx` |

Shared: `intake-summary.tsx`, `guest-request-list.tsx`, `intake-request-list.tsx`,
`intake-activity-list.tsx`, `intake-status-badge.tsx`, `request-note-dialog.tsx`,
`intake-request-form-modal.tsx`, `intake-groups.ts`, `intake-status.ts`.
Sidebar gating: `apps/web/src/components/intake/intake-surfaces.ts`,
`nav-main.tsx`, `nav-projects.tsx`.
Copy: `i18n/en-US.json` under `intake.*`.
API: `apps/api/src/intake/` (list, get, create, update, transition,
attach-task, activity, projects), counts computed in `list-intake-requests.ts`.
Design prototype: `docs/dashboard/prototype/overview.html`.

## States the UI must express

- loading (skeletons), empty (per group, and whole scope), error (load failed),
  success.
- Guest: 3 summary counts + "All", banner when something awaits confirmation,
  stepper with 5 steps and one contextual action (Confirm / Need feedback).
- Staff: status filter chips, grouped list, triage actions, task attach,
  progress of linked tasks.

## Notes / unclear points

- The guest portal lives at two routes (`my-requests`, project `requests`);
  whether guests can reach a project page directly affects navigation clarity
  — verify in Phase 05.
- No in-app notification centre for guests: updates ride polling (30 s) plus
  Telegram/email out of scope here.
