# Project Context: plugin-theme-christmas

## Current system
- Architecture / framework / technology: pnpm monorepo. `apps/api` Hono + Drizzle/PostgreSQL, `apps/web` React + Vite + TanStack Query + Zustand, `packages/plugin-sdk` (server + web plugin SDK), `packages/plugin-loader`, `packages/libs` (typed client), plugin bundles in `plugins/` and `examples/plugins/`.
- Coding conventions: one responsibility per file, thin Hono handlers + controllers, Zod schemas on routes, TanStack Query hooks + fetchers in web, static i18n keys in `i18n/en-US.json`, user-facing copy translatable. See `AGENTS.md` and `REPO_MAP.md`.
- Repository structure: `apps/api/src/plugin-host/` (registry, loader, enablement per workspace, controllers, routes), `apps/web/src/lib/plugins/` (host + runtime), `packages/plugin-sdk/src/{web,ui,server,settings}`, example plugin `plugins/gantt`.
- Relevant database schema: `workspace_plugin` (`workspaceId`, `pluginId`, `enabled`, `settings`) is the only plugin state; there is **no per-user preference table** (only notification preferences: `user_notification_preference`).
- Relevant existing APIs: plugin list + workspace enablement (`apps/api/src/plugin-host/controllers/list-plugins.ts`, `update-workspace-plugin.ts`), plugin web bundle and asset serving (`apps/api/src/plugin-host/assets/`, `routes/`), plugin settings validation via `@kaneo/plugin-sdk`.
- Authentication / Authorization: better-auth session; workspace actions go through `requireWorkspacePermission`. Plugin enablement is workspace-scoped and validated against plugin settings.
- Current design system: Tailwind v4 tokens in `apps/web/src/index.css`; `theme` = light/dark/system and `palette` = `kaneo` | `modern` (`:root[data-palette="modern"]`). Applied by `apps/web/src/components/providers/theme-provider/index.tsx`; palette selected in `settings/preferences/palette-row.tsx` and `account/theme-picker.tsx`.
- User preference storage today: localStorage only — `apps/web/src/store/user-preferences.ts` (`user-preferences`, Zustand persist), with `migrate-preferences.ts` versioning and `color-palette.ts` normalization.
- Related modules: plugin web runtime `load-plugin.ts`, `normalize-web-definition.ts`, `inject-plugin-stylesheet.ts`, `select-contributions.ts`, `plugins-for-workspace.ts`; plugin contribution types in `packages/plugin-sdk/src/web/types.ts` (projectViews, taskPanels, pages, commands, settingsPanel, translations — **no theme extension point**).
- Testing infrastructure, test commands: Vitest (`vp run test:run` per package), API integration tests in `tests/api-integration/` (PostgreSQL). Focused: `pnpm --filter @kaneo/web test`, `pnpm --filter @kaneo/api test`, `pnpm --filter @kaneo/plugin-sdk test`.
- Build commands: package scripts via `vp run`, root `pnpm typecheck` per package. `apps/web` full typecheck is memory-heavy on this WSL box (~9.7 GB) — CI for heavy gates.

## Git
- Current branch: `main`
- Base SHA: `3eccbccd4209bf89ecf7cda06b0bb758ecc32beb`
- Pre-existing uncommitted changes (list files): none (`git status --short` empty)

## Skills available in the environment
| Skill | Available | Notes |
|---|---|---|
| Superpowers | yes | brainstorming, writing-plans, TDD, verification |
| Hallmark | yes | prototype UI mới ở S2 (chỉ dùng cho UI mới được duyệt) |
| senior-ux-control | yes | S2: rà soát luồng thao tác / trải nghiệm người dùng khi thêm tính năng (8-phase UX/UI review) |
| ui-ux-pro-max | yes | S2: tra cứu style/palette/UX guideline, kiểm tra độ đầy đủ của thao tác người dùng |
| ui-styling / design | yes | S2 tham khảo khi dựng prototype (Tailwind + primitives hiện có) |
| Astryx (does the project use Astryx?) | no | project uses Tailwind + coss/shadcn-style primitives, not StyleX |
| Modern Web Guidance | no (`modern-web-guidance` CLI missing) | fallback: MDN / official docs |
| Ponytail | yes | active, level `full` |
| Open Code Review (`ocr`) | yes | `ocr` on PATH; tactus runs it in delegation mode |
| Plannotator | yes | remote mode: relay the `http://localhost:<port>` URL, no browser opened |
| Repo-declared workflow skills (from AGENTS.md) | none | `## Workflow skills` section exists but is empty |

## Proposed profile
- `full`: theme có hiệu ứng/hình ảnh (tuyết, trang trí, banner) nên cần S2 UX/UI + prototype để duyệt thiết kế trước khi implement. Ban đầu đề xuất `standard`, người dùng đổi sang `full` ngày 2026-12-15 (chat).
- S2 dùng `senior-ux-control` để rà soát luồng thao tác, `ui-ux-pro-max` + `hallmark` để dựng/kiểm prototype, theo feedback G1.
