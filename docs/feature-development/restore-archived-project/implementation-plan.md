# Implementation Plan: restore-archived-project
Version: 1 | Status: DRAFT

## Technical solution overview

Archived projects are visible in the Projects page (Overview and Fields views) when "Include archived" is on, but the only restore action lives deep in Project Settings → Danger zone. The user picked a **⋯ menu on archived rows** (approach 3): a small dropdown with one item, "Restore project", that opens the existing `ConfirmDialog` and calls the existing `useUnarchiveProject` mutation. No API, database, i18n-key or locale change: `PUT /project/{id}/unarchive`, the mutation hook (with its cache invalidation), the dialog and all `settings:projectGeneral.restore*` keys already exist.

The one real hazard is event bubbling: in the Overview the row itself is a click target that opens the board, and the Base UI menu/dialog are React portals, so their clicks bubble through the React tree to the row. The action is therefore wrapped in an element that stops `click` and `pointer-down` propagation.

## Phase list
| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Restore from archived rows | - | Archived rows in both project list views offer ⋯ → Restore project → confirm → project returns to the list |

---

## P1 - Restore from archived rows

### Objective

A user with `project:update` can restore an archived project directly from the row it sees on the Projects page, in both Overview and Fields views, after a confirmation dialog. Users without the permission see no action.

### Scope
`apps/web/src/components/project-list/**`, `apps/web/src/components/project-table/**`, `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects*`

### Dependencies

None. The WIP inline-restore attempt is reverted by the user before `wf start` (see `project-context.md`).

### Tasks
- [ ] Add `restore-project-menu.tsx` (`RestoreProjectMenu`, props `projectId` + `projectName`): ⋯ `MenuTrigger` (aria-label from an existing i18n key, or a new `workspace:projects.table.projectActions` if none fits), one `MenuItem` "Restore project", `ConfirmDialog` (`restoreModalTitle` / `restoreModalDescription` with the name / `restoreModalConfirm` / `restoring`, `destructive={false}`), and `useUnarchiveProject` with the existing `toastRestored` / `toastRestoreError` toasts (`ArchiveRestoreIcon`).
- [ ] Wrap the menu + dialog in a `span` with `className="contents"` that calls `stopPropagation` on `click` and `pointer-down`, so neither menu items nor dialog buttons trigger the Overview row's board navigation. Comment the why in one line.
- [ ] Overview (`projects.tsx`): render `<RestoreProjectMenu>` next to the Archived badge when `project.archivedAt` and `canUpdateProjects()`; keep the badge as-is.
- [ ] Fields view (`project-fields-table-row.tsx`): same, gated by the existing `canEdit` prop.
- [ ] Tests: new `restore-project-menu.test.tsx` (menu opens, restore opens the dialog, confirm calls the mutation and shows the success toast, failure shows the API message, clicks do not reach a parent `onClick`); extend `projects.test.tsx` and `project-fields-table.test.tsx` so archived rows render the action and active rows do not (mock the new component in the parent tests).

### Expected Files
- `apps/web/src/components/project-list/restore-project-menu.tsx` (new)
- `apps/web/src/components/project-list/restore-project-menu.test.tsx` (new)
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx`
- `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx`
- `apps/web/src/components/project-table/project-fields-table-row.tsx`
- `apps/web/src/components/project-table/project-fields-table.test.tsx`

### Acceptance Criteria

(From the user's direction in chat; profile `light` has no requirement spec.)
- AC1: On an archived row, in both Overview and Fields view, a user with `project:update` sees a ⋯ menu whose "Restore project" item opens a confirmation dialog naming the project.
- AC2: Confirming unarchives the project, shows the existing success toast, and the row stops showing the Archived badge without a page reload; cancelling changes nothing.
- AC3: A user without `project:update` sees no menu; a failed restore (e.g. the 409 key conflict) shows the server message in an error toast.
- AC4: Clicking the ⋯ trigger, a menu item, or a dialog button does not navigate to the project board from the Overview row.
- AC5: No new i18n keys, no locale changes, no API/DB changes; focused tests and scoped lint pass (typecheck left to CI).

### Test Requirements

- `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/components/project-list/restore-project-menu.test.tsx 'src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx' src/components/project-table/project-fields-table.test.tsx`
- `pnpm exec vp check` on the touched files (format + lint).
- Do not run `apps/web` typecheck locally (WSL memory trap); Fork CI covers it.

### Risk Assessment

- Low. Display + one mutation already used by Project Settings. The permission check is UI-only; the API still enforces `project:update`.
- Event bubbling into the row navigation is the only interaction hazard; the wrapper stops it and a test asserts it.
- Restoring a project whose key was reused returns 409; surfaced through the error toast, nothing is mutated.

### Rollback / Migration

No database touch. Revert the commit; the ⋯ menu disappears and archived rows return to badge-only.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-13 | Initial draft for G3 after approach 3 was chosen in chat | - |
