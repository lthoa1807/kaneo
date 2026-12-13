# P1 brief

## Phase

P1 - Restore from archived rows

## Objective

A user with `project:update` can restore an archived project directly from the row
it appears on in the Projects page (Overview and Fields views), after a confirmation
dialog. Users without the permission see no action.

## Scope

`apps/web/src/components/project-list/**`, `apps/web/src/components/project-table/**`,
`apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects*`

## Tasks

- [x] `restore-project-menu.tsx`: ⋯ trigger, one "Restore project" item, `ConfirmDialog`,
      `useUnarchiveProject`, existing toasts.
- [x] Wrapper stopping `click` and `pointer-down` so the Overview row does not navigate.
- [x] Overview: render next to the Archived badge when the user can update projects.
- [x] Fields view: render next to the Archived badge when `canEdit`.
- [x] Tests: component test + parent list tests.

## Acceptance criteria

- AC1: archived row in both views offers ⋯ → Restore project → dialog with project name.
- AC2: confirm unarchives, success toast, badge disappears without reload; cancel does nothing.
- AC3: no menu without `project:update`; 409 key conflict shown in the error toast.
- AC4: clicks never navigate to the board from the Overview row.
- AC5: no i18n/API/DB changes; focused tests + scoped lint pass.

## Expected files

- `apps/web/src/components/project-list/restore-project-menu.tsx` (new)
- `apps/web/src/components/project-list/restore-project-menu.test.tsx` (new)
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx`
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx`
- `apps/web/src/components/project-table/project-fields-table-row.tsx`
- `apps/web/src/components/project-table/project-fields-table.test.tsx`
