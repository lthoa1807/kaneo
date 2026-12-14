# Project Context: sync-upstream-2026-12

## Current system

- Architecture / framework / technology: monorepo pnpm + Vite+ (`vp`), Node 24. API là
  Hono + Drizzle/PostgreSQL (`apps/api`), web là React + TanStack Router/Query
  (`apps/web`), mobile là Expo (`apps/mobile`), docs/site Astro (`apps/docs`,
  `apps/site`), packages dùng chung (`packages/*`). Realtime qua WebSocket do API
  phát; Redis tuỳ chọn.
- Coding conventions: theo `AGENTS.md` (module nhỏ, một trách nhiệm mỗi file, copy
  i18n tĩnh, `createRoute` + Zod + `requireWorkspacePermission`, `publishEvent`
  cho realtime). Fork giữ thêm điều kiện: UI/CI/UAT riêng của fork
  (`fork-ci.yml`, `fork-images.yml`, `uat-image.yml`) không đổi policy.
- Repository structure: xem `REPO_MAP.md`. Vùng fork sở hữu: `apps/api/src/intake`,
  `apps/api/src/project-field`, `apps/api/src/custom-field`,
  `apps/api/src/instance*`, `apps/api/src/plugins` (telegram intake),
  `apps/web/src/components/{intake,dashboard,custom-fields,project-fields,instance}`,
  `scripts/stack`, `docs/feature-development`, `docs/dashboard`.
- Relevant database schema: `apps/api/src/database/schema.ts` + barrel `index.ts`;
  migration SQL trong `apps/api/drizzle` (hiện tới `0081_slippery_gravity.sql`);
  drizzle áp theo `when > max(created_at)` trong `drizzle.__drizzle_migrations`,
  **không** theo số thứ tự file.
- Relevant existing APIs: auth/instance admin (fork), intake portal (fork), custom
  fields (fork), plugin host (upstream + plugin telegram của fork), labels,
  calendar feeds, MCP/OAuth, websocket broadcast (`apps/api/src/ws/index.ts`).
- Authentication / Authorization: Better Auth (`apps/api/src/auth.ts`), API key
  (`verify-api-key.ts`), workspace permission + instance roles; guest role chỉ
  vào guest portal.
- Current design system: Tailwind + component nội bộ trong `apps/web/src/components/ui`,
  theme/plugin UI của upstream, palette CSS của fork (dễ bị merge làm rơi — lần
  trước đã từng rơi).
- Related modules: `packages/libs` (client), `packages/permissions`,
  `packages/planka-import`, `packages/cli`, `charts/kaneo`, `tests/api`,
  `tests/api-integration`.
- Testing infrastructure, test commands: unit `pnpm --filter <pkg> test`; API
  integration cần Postgres (`tests/api-integration`, chạy shard trên CI); e2e
  Playwright trong `tests/e2e`; lint `pnpm lint` (`vp check`); typecheck
  `pnpm typecheck`; `pnpm i18n:check`; `pnpm openapi:check`.
- Build commands: `pnpm build`; image workflow `fork-images.yml`; UAT stack Docker
  :5174 theo `DEV_RUNBOOK.md`.

## Git

- Current branch: `main` (sạch, không có thay đổi uncommitted/untracked)
- Base SHA: `a1e91cd78` (= `origin/main`, 2026-12-14); merge-base với upstream:
  `654267a92`
- Upstream đích: `upstream/main` = `227bb5a7e` (2026-12-13), 28 commit mới
  (27 non-merge)
- Fork-only: 165 non-merge commit (161 HOALT, 4 nevermindmore) trên 198 commit;
  827 file khác base
- Pre-existing uncommitted changes: không có
- Remote: `origin` = `lthoa1807/kaneo`, `upstream` = `usekaneo/kaneo`
  (fetch only)

## Skills available in the environment

| Skill | Available | Notes |
|---|---|---|
| Superpowers | yes | brainstorming, systematic-debugging, verification-before-completion, … |
| Hallmark | yes | không dùng (không thiết kế mới) |
| Astryx (does the project use Astryx?) | no | repo không dùng |
| Modern Web Guidance | yes | chỉ khi sửa UI |
| Ponytail | yes | level `full` đang bật cho session |
| Open Code Review (`ocr`) | yes | `ocr delegate` cho review diff phase |
| Plannotator | yes | remote mode, không tự mở browser; đưa URL `localhost:<port>` cho user |
| Repo-declared workflow skills (from AGENTS.md) | yes | `tactus`, `e2e-browser-handoff`, `ci-gates` (Fork CI qua PR draft), `opencli-*`, `orca-*`, `agent-desktop` (không dùng) |

## Proposed profile

- `standard` / (không downgrade/upgrade)
- Reason: thay đổi lan toàn repo (API, web, mobile, DB migration, CI) nhưng không
  có thiết kế UX/UI mới; gate G1/G3/G4 như lần sync 2026-11 đã chốt với user.
