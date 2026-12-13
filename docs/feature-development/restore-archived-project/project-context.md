# Project Context: restore-archived-project

## Current system
- Architecture / framework / technology: pnpm monorepo. `apps/api` — Hono API + PostgreSQL (drizzle) + WebSocket events + optional Redis; `apps/web` — React + TanStack Query/Router, typed Hono client from `@kaneo/libs`; `packages/permissions` — permission vocabulary. No backend change in this feature.
- Coding conventions: one component per file, pure helpers in their own module; fetchers in `apps/web/src/fetchers/`, mutation hooks in `apps/web/src/hooks/mutations/`, TanStack Query invalidation on success; user-facing copy from static i18n keys.
- Repository structure: `REPO_MAP.md` is the index. This feature touches `apps/web/src/components/project-list/`, `apps/web/src/components/project-table/`, the projects route and their tests.
- Relevant database schema: `projectTable.archivedAt` (nullable timestamp). No migration.
- Relevant existing APIs: `PUT /project/{id}/unarchive` (`unarchiveProject` controller) — checks key conflicts and returns 409 with a readable message; `GET /project?includeArchived=true` lists archived rows. Both already shipped (PR #34 / #37).
- Authentication / Authorization: restore requires `project:update` server-side. Web gates with `canUpdateProjects()` (`useWorkspacePermission`). The menu is display-only gating; the API stays the authority.
- Current design system: `components/ui/menu` (Base UI `Menu`, `MenuItem`, `MenuPopup`, `MenuTrigger`) and `components/ui/alert-dialog` via the shared `settings/confirm-dialog`. Archived badge reuses `workspace:projects.table.archived`.
- Related modules: `apps/web/src/routes/.../projects.tsx` (Overview rows via `SortableProjectRow`, row `onClick` opens the board), `apps/web/src/components/project-table/project-fields-table-row.tsx` (Fields view row), `apps/web/src/components/settings/project-general/project-danger-zone.tsx` (existing restore with `ConfirmDialog`, key source), `apps/web/src/components/nav-projects.tsx` (existing ⋯ menu pattern).
- Existing i18n keys (no new keys needed): `settings:projectGeneral.restoreProject`, `restoreModalTitle`, `restoreModalDescription`, `restoreModalConfirm`, `restoring`, `toastRestored`, `toastRestoreError` exist in every locale.
- Testing infrastructure, test commands: vite-plus (`vp test run --config vitest.config.ts`), tests beside code. Focused single-file runs are the norm on this WSL box.
- Build commands: `pnpm --filter @kaneo/web exec vp test run ...`; lint `pnpm exec vp check`; **no full `apps/web` tsc locally** (~4.6 GB RSS trap on a 9.7 GB WSL box — CI runs typecheck).

## Git
- Current branch: `feat/restore-archived-project` (created from `main`, base `702a70bce9b8`)
- Base SHA: `702a70bce9b8`
- Pre-existing uncommitted changes: an uncommitted WIP of a previous inline-restore attempt, which the user approved replacing:
  - modified: `apps/web/src/components/project-table/project-fields-table-row.tsx`
  - modified: `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx`
  - modified: `apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx`
  - untracked: `apps/web/src/components/project-list/restore-project-button.tsx`
  - untracked: `apps/web/src/components/project-list/restore-project-button.test.tsx`
  - The agent's shell cannot `git restore` / `rm` (permission denied); the user was handed the revert commands and runs them before `wf start`.

## Skills available in the environment
| Skill | Available | Notes |
|---|---|---|
| Superpowers | Yes | brainstorming / writing-plans used to analyze the solution; tactus bounds execution |
| Hallmark | Yes | not needed (no new page) |
| Astryx (does the project use Astryx?) | No | not installed |
| Modern Web Guidance | Yes | may be consulted for the menu/dialog interaction |
| Ponytail | Yes | active, level full |
| Open Code Review (`ocr`) | Yes | decision mode via `ocr delegate` in S5 |
| Plannotator | Yes | plan and diff review |
| Repo-declared workflow skills (from AGENTS.md) | None | AGENTS.md workflow-skills section is empty |

## Proposed profile
- `light` (confirmed by the user in chat):
- Reason: single UI slice — a ⋯ menu with one item and the existing confirm dialog on two list views. No backend, DB, i18n key or locale changes; reuses the existing mutation hook and dialog.
