# Implementation Plan: include-archived-projects
Version: 1 | Status: DRAFT

## Technical solution overview

Archived projects are currently invisible in the UI unless the workspace has project fields (Fields view table). The route `projects.tsx` already validates an `includeArchived` search param (used by the Fields view) and `useGetProjects` already supports `includeArchived: true` (query key `["projects", workspaceId, "including-archived"]`). The fix wires the existing pieces together on the Overview view: pass the param into the query, add a Checkbox toggle in the shared `headerActions` (visible in both the empty and populated branches), and show the existing **Archived** badge on archived rows. Drag reorder is disabled while archived rows are shown, because the reorder mutation assumes the active list. No backend, DB, or i18n changes (reuses `workspace:projects.table.includeArchived` and `workspace:projects.table.archived`, which already exist in every locale).

## Phase list
| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Overview include-archived toggle | - | |

---

## P1 - Overview include-archived toggle

### Objective

On the Projects page Overview view, an "Include archived" toggle shows archived projects (with the Archived badge) alongside active ones; disabling hides them again. Sidebar unchanged.

### Scope
`apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects*`

### Dependencies

None (single phase).

### Tasks
- [ ] In `RouteComponent`, pass `includeArchived: Boolean(search.includeArchived)` into `useGetProjects` (hook already handles the key switch).
- [ ] Add a `Checkbox` + label (i18n `workspace:projects.table.includeArchived`) to `headerActions`, next to `ProjectsViewSwitch`; `onCheckedChange` navigates with `search: { includeArchived: checked || undefined }` (reuse the existing navigate pattern of `switchView`).
- [ ] In the title cell of `SortableProjectRow`, render the **Archived** badge (`Badge variant="secondary" size="sm"`, i18n `workspace:projects.table.archived`) when `project.archivedAt` is set — mirror of `project-fields-table-row.tsx:88`.
- [ ] Disable drag reorder while archived rows are shown: `canReorder={canReorder && !search.includeArchived}` on `SortableProjectRow` (the reorder mutation indexes into the active list only).
- [ ] Tests in `projects.test.tsx`: (a) hook receives `includeArchived` true/false per toggle state; (b) archived row renders the Archived badge; (c) row is not draggable while the toggle is on.

### Expected Files
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx`
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx`

### Acceptance Criteria

(ACs follow issue #35; no requirement-spec stage in profile `light`.)
- AC1: Workspace without project fields — enabling the toggle shows archived projects on Overview with the Archived badge.
- AC2: Disabling hides them; sidebar list unchanged.
- AC3: No new i18n keys (reuse existing), `i18n:check` stays green.
- AC4: Focused unit tests + `vp check` (format/lint) pass; typecheck left to CI (WSL memory trap).

### Test Requirements

- Extend `projects.test.tsx` (route-level, mocking `useGetProjects` like the existing mocks).
- Run: `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx` plus `pnpm exec vp check` on the touched scope.

### Risk Assessment

- Low: display-only change; authorization untouched (server-side).
- Reorder interaction is the only behavioral hazard — mitigated by disabling drag while the toggle is on.
- Toggle state is in the URL (shareable, back-button friendly); no persistence beyond the param.

### Rollback / Migration

No database touch. Revert the single commit.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-09 | Initial draft for G3 review | - |
