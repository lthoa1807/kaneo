# Project Context: sync-upstream-2026-12-25

## Current system

- Architecture / framework / technology: monorepo pnpm + Vite+ (`vp`), Node 24. API là
  Hono + Drizzle/PostgreSQL (`apps/api`), web là React + TanStack Router/Query
  (`apps/web`), mobile là Expo (`apps/mobile`), docs/site Astro (`apps/docs`,
  `apps/site`), packages dùng chung (`packages/*`), plugin chính thức (`plugins/*`).
  Realtime qua WebSocket do API phát; Redis tuỳ chọn.
- Coding conventions: theo `AGENTS.md` (module nhỏ, một trách nhiệm mỗi file, copy
  i18n tĩnh, `createRoute` + Zod + `requireWorkspacePermission`, `publishEvent`
  cho realtime). Fork giữ thêm: UI/CI/UAT riêng (`fork-ci.yml`, `fork-images.yml`,
  `uat-image.yml`) không đổi policy.
- Repository structure: xem `REPO_MAP.md`. Vùng fork sở hữu: `apps/api/src/intake`,
  `apps/api/src/project-field`, `apps/api/src/custom-field`,
  `apps/api/src/instance*`, `apps/api/src/plugins` (telegram intake), `plugins/christmas`,
  `packages/plugin-sdk` (effects contribution), `apps/web/src/components/{intake,dashboard,custom-fields,project-fields,instance}`,
  `scripts/stack`, `docs/feature-development`, `docs/dashboard`.
- Relevant database schema: `apps/api/src/database/schema.ts` + barrel `index.ts`;
  migration SQL trong `apps/api/drizzle` (hiện tới `0081`). Upstream đợt này **không**
  đổi `apps/api/drizzle`.
- Relevant existing APIs: auth/instance admin (fork), intake portal (fork), custom
  fields + project fields (fork), plugin host + plugin telegram + plugin christmas
  (fork), subtasks/context menus (upstream mới), labels, calendar feeds, MCP/OAuth,
  Tangled integration, websocket broadcast (`apps/api/src/ws/index.ts`).
- Authentication / Authorization: Better Auth 1.7.29 → 1.7.30 (merge mang theo),
  API key rate-limit window, workspace permission + instance roles, guest role chỉ
  vào guest portal.
- Current design system: Tailwind + component nội bộ trong `apps/web/src/components/ui`,
  theme/plugin UI của upstream, palette CSS + theme christmas của fork (dễ bị merge
  làm rơi — đã từng rơi lần trước).
- Related modules: `packages/libs` (client), `packages/permissions`,
  `packages/plugin-loader`, `packages/plugin-sdk`, `packages/cli`, `packages/mcp`,
  `charts/kaneo`, `tests/api`, `tests/api-integration`.
- Testing infrastructure, test commands: unit `pnpm --filter <pkg> test`; API
  integration cần Postgres (`tests/api-integration`, chạy shard trên CI); lint
  `pnpm lint` (`vp check`); typecheck `pnpm typecheck`; `pnpm i18n:check`;
  `pnpm openapi:check`.
- Build commands: `pnpm build`; image workflow `fork-images.yml`; UAT stack Docker
  :5174 theo `DEV_RUNBOOK.md`.

## Git

- Current branch: `sync/upstream-2026-12-25` (tạo từ `main`, sạch)
- Base SHA: `af582e7a8` (= `origin/main`, 2026-12-25); merge-base với upstream:
  `227bb5a7e` (= `upstream/main` của lần sync 2026-12)
- Upstream đích: `upstream/main` = `f1dd9c3cd` (2026-12-25), 168 commit mới
  (139 non-merge), 372 file, +13940/-6294
- Fork-only từ lần sync trước (`3eccbccd4..HEAD`): 3 commit (plugin effects +
  christmas pack #45–#47), 115 file, +5120/-97
- Dry-run merge `upstream/main` vào `HEAD`: 9 file conflict, 41 file hai phía cùng sửa
- Pre-existing uncommitted changes: không có
- Remote: `origin` = `lthoa1807/kaneo`, `upstream` = `usekaneo/kaneo` (fetch only)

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
| karpathy-guidelines | yes | dùng ở S1/S3/S4/S5 |
| Repo-declared workflow skills (from AGENTS.md) | yes | `tactus`, `e2e-browser-handoff`, `ci-gates`, `ocr-delegate` |

## Proposed profile

- `standard`
- Reason: thay đổi lan repo (API, web, mobile, packages, plugins, CI, i18n) nhưng
  không có thiết kế UX/UI mới của fork; gate G1/G3/G4 như hai lần sync trước.
