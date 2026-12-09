# Project Context: include-archived-projects

## Current system
- Architecture / framework / technology: pnpm monorepo. `apps/api` — Hono API (owns domain behavior + authorization), PostgreSQL via drizzle, WebSocket events (`publishEvent`), Redis optional. `apps/web` — React + TanStack Query/Router, typed Hono client from `@kaneo/libs`. `apps/mobile` — Expo. `packages/permissions` — permission vocabulary.
- Coding conventions: Hono handlers thin, behavior in controllers; `createRoute` + Zod schemas + `HTTPException`; `requireWorkspacePermission` for workspace actions. Web: fetchers in `apps/web/src/fetchers/`, mutation hooks in `hooks/mutations/`, TanStack Query invalidation for cache updates; user-facing copy in static i18n keys (`i18n/en-US.json` is source, all locales must keep key parity — `i18n:check` gate). Comments only for constraints.
- Repository structure: see `REPO_MAP.md`. This feature touches `apps/web/src/components/project-table/`, `apps/web/src/routes/.../projects.tsx`, `apps/web/src/hooks/queries/project/use-get-projects.ts`, `i18n/*.json`.
- Relevant database schema: none touched (no DB/migration changes).
- Relevant existing APIs: `GET /project` list supports `includeArchived=true` (used by Fields view); `PUT /project/{id}/unarchive` exists (#34). No backend change needed.
- Authentication / Authorization: list endpoint scoped by workspace membership; UI toggles are display-only — authorization stays server-side.
- Current design system: `components/ui/*` (Badge `variant="secondary" size="sm"`, Checkbox, Button). Archived badge reuses `workspace:projects.table.archived`.
- Related modules: `project-table-toolbar.tsx` (existing "Include archived" checkbox for Fields view — pattern to reuse), `projects.tsx` route (search params / view switch), `nav-projects.tsx` (sidebar, must stay unchanged).
- Testing infrastructure, test commands: vite-plus (`vp test run --config vitest.config.ts`), tests beside code (`*.test.tsx`). Focused single-file runs are the norm on this WSL box.
- Build commands: `pnpm --filter @kaneo/web exec vp test run ...`; lint `pnpm exec vp check`; **no full `tsc` for apps/web locally** (~4.6 GB RSS trap on this 9.7 GB WSL box — CI runs it).

## Git
- Current branch: main
- Base SHA: 14422e8cc (merge of PR #34)
- Pre-existing uncommitted changes (list files): untracked only — `docs/feature-development/include-archived-projects/` (this wf state) and `screenshots/restore-project/` (10 PNGs from the #34 smoke test, produced on user request; not part of this feature).

## Skills available in the environment
| Skill | Available | Notes |
|---|---|---|
| Superpowers | Yes | family present under `~/.free-pi/agent/skills`; auto-commit behavior is bounded by tactus rules |
| Hallmark | Yes | not needed here (no new page design) |
| Astryx (does the project use Astryx?) | No | not installed |
| Modern Web Guidance | Yes | trigger for the toggle/params UI work if needed |
| Ponytail | Yes | active, level full — smallest complete change |
| Open Code Review (`ocr`) | Yes | `ocr` CLI verified working; use delegate mode |
| Plannotator | Yes | MCP tools loaded; gate reviews may go through it |
| Repo-declared workflow skills (from AGENTS.md) | None | AGENTS.md section is a commented example |

## Proposed profile
- `light` / `standard` / `full`: **light** (confirmed by user in chat: "light")
- Reason: one toggle + one query param on an existing page, no backend, no DB, reuses existing patterns (toolbar checkbox, badge, `useGetProjects` options) and i18n key `workspace:projects.table.archived`.
