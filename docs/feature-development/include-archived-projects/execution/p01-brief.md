# P1 Brief: Overview include-archived toggle

(Extract of implementation-plan.md P1 — the only content authorized for this phase.)

### Objective

On the Projects page Overview view, an "Include archived" toggle shows archived projects (with the Archived badge) alongside active ones; disabling hides them again. Sidebar unchanged.

### Scope
`apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects*`

### Tasks
- [ ] Pass `includeArchived: Boolean(search.includeArchived)` into `useGetProjects` in `RouteComponent`.
- [ ] Add a `Checkbox` + label (i18n `workspace:projects.table.includeArchived`) to `headerActions`; `onCheckedChange` navigates with `search: { includeArchived: checked || undefined }` (mirror `switchView`).
- [ ] In the title cell of `SortableProjectRow`, render the **Archived** badge (`Badge variant="secondary" size="sm"`, i18n `workspace:projects.table.archived`) when `project.archivedAt` is set.
- [ ] Disable drag reorder while archived rows are shown: `canReorder={canReorder && !search.includeArchived}`.
- [ ] Tests in `projects.test.tsx`: hook receives includeArchived per toggle state; archived row renders the badge; row not draggable while toggle on.

### Expected Files
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx`
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx`

### Acceptance Criteria
- AC1: Workspace without project fields — toggle shows archived projects on Overview with the Archived badge.
- AC2: Disabling hides them; sidebar unchanged.
- AC3: No new i18n keys; `i18n:check` stays green.
- AC4: Focused unit tests + `vp check` on scope pass; typecheck left to CI.

### Test Requirements
- Extend `projects.test.tsx`; run the single file with `vp test run`, plus `vp check` on the touched scope.
