# Implementation Plan: sync-upstream-2026-12-25

Version: 1 | Status: DRAFT

## Technical solution overview

Merge nội dung `upstream/main` (`f1dd9c3cd`, 168 commit) vào branch
`sync/upstream-2026-12-25` (từ `main@af582e7a8`) theo **5 lớp tuần tự**, mỗi lớp
một commit thường để review/revert độc lập. Merge commit thật (`--no-ff`) do
**người dùng** bấm sau G4 để ghi lineage.

Thứ tự: i18n + CI/config (P1) → packages/plugins/scripts/mobile/docs/site + lockfile
(P2) → API + tests + OpenAPI (P3) → web (P4) → CI fixes + PR body (P5).

Điểm kỹ thuật chính:

1. **Không có migration DB** trong đợt này (`apps/api/drizzle` upstream không đổi).
   Không sửa drizzle, không cần runbook cursor; chỉ xác nhận `git diff ... -- apps/api/drizzle` rỗng.
2. **Conflict ngữ nghĩa**:
   - `create-task.ts`: nhận `parentTaskId`/`creationId` + transaction subtask của upstream,
     giữ `intakeRequestId` + hook `withinTransaction` của fork; đúng một activity
     `created`.
   - `use-user-websocket.ts`: giữ invalidate `projectFieldKeys` của fork + nhận
     `refreshParentIndicators` của upstream.
   - `tests/api-integration/helpers/database.ts`: giữ `retryOnDeadlock` của fork,
     nhận reset DELETE + LOCK nhanh của upstream.
3. **CI của fork là gate duy nhất** (`fork-ci.yml`, PR-only, `main` + paths-ignore);
   `ci.yml` giữ chính sách fork, không thêm `maintenance/*` (user chốt 2026-12-25).
4. **Lockfile** conflict do bump dependency → regenerate bằng `pnpm install` sau khi
   đã merge toàn bộ `package.json` (P2), không nâng thêm gì ngoài merge (BR-05).

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Artifacts: i18n union + repo config + CI policy | - | i18n union, `ci.yml` giữ chính sách fork, metadata upstream |
| P2 | Packages, plugins, scripts, mobile, docs, site + lockfile | P1 | Path upstream ngoài api/web khớp, lockfile cài được |
| P3 | API surface + tests + OpenAPI | P2 | `apps/api/src/**` khớp upstream + giữ fork, `tests/**` đồng bộ, `openapi.json` regenerate |
| P4 | Web surface | P2 | `apps/web/**` khớp upstream + giữ fork (palette, intake, dashboard, christmas) + test websocket |
| P5 | CI fixes + PR body | P3, P4 | `fork-ci.yml` xanh: `check` + 4 shard `integration`; PR body sẵn sàng |

---

## P1 - Artifacts: i18n union + repo config + CI policy

### Objective
Gộp i18n 23 file (3 conflict ko-KR/tr-TR/uk-UA) và xử lý conflict `.github/workflows/ci.yml`
trước khi áp code, để mọi phase sau có copy đúng.

### Scope
`i18n/**`, `.github/**`, `AGENTS.md`, `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`,
`Dockerfile.kaneo`, `.dockerignore`, `.env.sample`, `charts/**`, `patches/**`,
`renovate.json`, `release.config.js`

### Dependencies
Không.

### Tasks
- [ ] `i18n/en-US.json` là nguồn; nhận khoá upstream (`serverUrl*`, `workspacePlugins`,
      subtask/context menu, …) và giữ khoá fork (`intake`, `workspaceProjectFields`,
      christmas/effects).
- [ ] Resolve 3 conflict locale `ko-KR`/`tr-TR`/`uk-UA` theo **union**: nhận bản dịch
      upstream, giữ nguyên key fork (không revert về tiếng Anh).
- [ ] 20 locale còn lại: merge, kiểm tra `vi-VN` còn key fork.
- [ ] `.github/workflows/ci.yml`: giữ `main` + `paths-ignore` của fork (BR-04, không
      thêm `maintenance/*`); nhận các thay đổi workflow khác của upstream trong `.github/`
      nếu không đổi runner/chính sách fork.
- [ ] Metadata: nhận thay đổi upstream cho README/CHANGELOG/CONTRIBUTING/AGENTS.md
      (giữ mục WSL/AGENTS hiện có của fork), Dockerfile, charts, patches, renovate,
      release.config.js.

### Expected Files
`i18n/*.json`, `.github/**`, `AGENTS.md`, `README.md`, `CHANGELOG.md`,
`CONTRIBUTING.md`, `Dockerfile.kaneo`, `.dockerignore`, `.env.sample`, `charts/**`,
`patches/**`, `renovate.json`, `release.config.js`

### Acceptance Criteria
AC-04 (i18n), AC-09, AC-11 (`ci.yml` giữ chính sách fork)

### Test Requirements
- `pnpm i18n:check` pass.
- `grep -n "maintenance/" .github/workflows/ci.yml` rỗng;
  `grep -n "paths-ignore" .github/workflows/ci.yml` có.
- `grep -c "workspaceProjectFields\|intake" i18n/vi-VN.json` > 0;
  `ko-KR`/`tr-TR`/`uk-UA` chứa `serverUrlHint` + `workspacePlugins`.
- Không còn marker conflict: `grep -n '<<<<<<<\|>>>>>>>' i18n .github` rỗng.

### Risk Assessment
- Union i18n dễ làm rơi key fork → chặn bằng `i18n:check` + grep key.
- Sửa `ci.yml` theo upstream sẽ đổi trigger → giữ policy fork, chỉ nhận phần không
  đổi runner.

### Rollback / Migration
Không chạm DB. Revert commit P1 độc lập.

---

## P2 - Packages, plugins, scripts, mobile, docs, site + lockfile

### Objective
Đưa thay đổi upstream ngoài `apps/api`/`apps/web` vào và regenerate lockfile để
API/web có dependency đúng trước khi merge code.

### Scope
`packages/**`, `plugins/**`, `examples/**`, `catalog/**`, `scripts/**`,
`apps/mobile/**`, `apps/site/**`, `apps/docs/core/**`, `apps/docs/docs.json`,
`apps/api/package.json`, `apps/web/package.json`, `package.json`,
`pnpm-workspace.yaml`, `pnpm-lock.yaml`

### Dependencies
P1.

### Tasks
- [ ] Áp thay đổi upstream cho các path trên; giữ file fork sở hữu
      (`plugins/christmas`, `scripts/stack`, `docs/feature-development` không đụng).
- [ ] `packages/permissions`, `packages/cli`, `packages/mcp`,
      `packages/plugin-loader`, `packages/plugin-sdk`: nhận thay đổi upstream, giữ
      effects contribution của fork.
- [ ] `plugins/gantt/src/web/translations/{ko-KR,tr-TR,uk-UA}.ts`: nhận bản dịch upstream.
- [ ] `package.json`/`pnpm-workspace.yaml`: nhận bump version + override (minimatch,
      glob, node-forge, mongodb 7.8.0, …); không nâng thêm ngoài merge.
- [ ] `pnpm-lock.yaml`: giải conflict bằng `pnpm install` (không sửa tay).

### Expected Files
Các path trong scope trên.

### Acceptance Criteria
AC-02 (giới hạn path P2), AC-03 (không xoá file fork), AC-07

### Test Requirements
- `pnpm install --frozen-lockfile` exit 0.
- `pnpm --filter @kaneo/permissions test` pass.
- `pnpm --filter @kaneo/plugin-sdk test` (hoặc package chứa test effects) pass.
- `pnpm exec vp check <file vừa đổi>` (scoped, không repo-wide).
- Mobile: `pnpm --filter @kaneo/mobile typecheck` — chạy local nếu RAM ≥ 2 GB, không
  thì để job `check` của CI.

### Risk Assessment
- Lockfile resolve tay/máy khác nhau → regenerate bằng `pnpm install`, kiểm
  `--frozen-lockfile`.
- `pnpm-workspace.yaml` merge dễ mất override của fork → diff từng dòng override.
- `plugins/christmas` là của fork: xác nhận `plugins/**` merge không xoá.

### Rollback / Migration
Không chạm DB. Revert commit P2 độc lập.

---

## P3 - API surface + tests + OpenAPI

### Objective
Áp toàn bộ thay đổi `apps/api` của upstream, resolve 2 conflict API
(`create-task.ts`, `tests/.../database.ts`), đồng bộ `tests/**`, regenerate OpenAPI.

### Scope
`apps/api/**`, `tests/**`, `apps/docs/openapi.json`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/api/src/**` (trừ `database/**` không đổi).
- [ ] `task/controllers/create-task.ts`: nhận `parentTaskId` + `creationId` +
      transaction subtask của upstream, đồng thời giữ `intakeRequestId` + hook
      `withinTransaction` của fork; ghi đúng một activity `created`.
- [ ] `ws/index.ts`: giữ batch authorization + broadcast `project-field`/`intake` của
      fork, nhận thay đổi realtime upstream.
- [ ] `tests/api-integration/helpers/database.ts`: giữ `retryOnDeadlock` của fork,
      nhận reset DELETE + LOCK của upstream.
- [ ] `tests/**`: áp thay đổi upstream (subtask, task, integration).
- [ ] Mở rộng test có sẵn: `tests/api-integration/intake-tasks.test.ts` thêm case
      task có `parentTaskId` + `intakeRequestId` (đúng 1 activity `created` +
      `intake_activity`), không tạo file mới.
- [ ] `pnpm openapi:check:fix`, commit `apps/docs/openapi.json`.

### Expected Files
`apps/api/**`, `tests/**`, `apps/docs/openapi.json`

### Acceptance Criteria
AC-04, AC-05, AC-10, AC-11 (drizzle không đổi), AC-03

### Test Requirements
- `pnpm --filter @kaneo/api test` (unit).
- Integration: `intake-tasks.test.ts` + 4 shard trên CI (bao gồm helper reset mới
  chứng minh AC-08); local chạy nếu có Postgres và RAM đủ.
- `pnpm openapi:check` pass.
- `grep -rn '<<<<<<<\|>>>>>>>' apps/api tests` rỗng.
- `git diff --quiet 227bb5a7e..HEAD -- apps/api/drizzle` → rỗng.

### Risk Assessment
- `create-task.ts`: thứ tự activity/subtask hook sai → mất activity hoặc ghi trùng;
  chặn bằng test mở rộng.
- `ws/index.ts` dễ mất block `project-field`/`intake` của fork; đọc lại diff từng
  block + test realtime hiện có.
- `database.ts` reset mới có thể flaky/deadlock nếu mất retry; giữ `retryOnDeadlock`
  và để shard integration trên CI xác nhận.
- Typecheck API/web toàn bộ dễ treo WSL; local chỉ scoped, để CI.

### Rollback / Migration
Không chạm DB schema. Revert commit P3 độc lập; openapi regenerate lại.

---

## P4 - Web surface

### Objective
Áp thay đổi `apps/web` của upstream, resolve 2 conflict web (`use-user-websocket.ts`,
`use-custom-field-filters.test.tsx`), giữ toàn bộ UI fork.

### Scope
`apps/web/**`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/web/src/**`.
- [ ] `hooks/use-user-websocket.ts`: giữ import/invalidate `projectFieldKeys` của
      fork, nhận `refreshParentIndicators` của upstream.
- [ ] `hooks/use-custom-field-filters.test.tsx`: giữ cleanup comment/afterEach của
      fork (RTL cleanup) theo bản upstream.
- [ ] Mở rộng `hooks/use-user-websocket-lifecycle.test.tsx` cho cả `PROJECT_FIELD*`
      (projectFieldKeys) và event subtask (`refreshParentIndicators`), không tạo file mới.
- [ ] Giữ palette CSS fork, component intake/dashboard/custom-fields/project-fields/
      instance, plugin UI christmas.
- [ ] `routeTree.gen.ts`: regenerate nếu upstream thêm/xoá route; nếu không thì giữ
      nguyên (không sửa tay).

### Expected Files
`apps/web/src/**` (gồm `routeTree.gen.ts` nếu đổi)

### Acceptance Criteria
AC-03, AC-06, AC-10 (routeTree), AC-13

### Test Requirements
- `pnpm --filter @kaneo/web test -- <file hook test>` (scoped): test websocket pass.
- `grep -rn '<<<<<<<\|>>>>>>>' apps/web` rỗng.
- `git diff --quiet main -- apps/web/src/routeTree.gen.ts` hoặc diff khớp route file mới.
- Typecheck web chạy trên CI (local có thể treo).

### Risk Assessment
- Auto-merge có thể làm rơi CSS palette hoặc component fork (đã từng xảy ra). Chặn
  bằng `git diff --stat main...HEAD` + test web.
- Resolve `use-user-websocket` sai → mất invalidation của một phía; test P4 bắt.

### Rollback / Migration
Không chạm DB. Revert commit P4 độc lập.

---

## P5 - CI fixes + PR body

### Objective
Đưa `fork-ci.yml` về xanh sau khi người dùng push branch và mở draft PR.

### Scope
`apps/**`, `packages/**`, `plugins/**`, `tests/**`, `i18n/**`, `.github/**`,
`scripts/**`

### Dependencies
P3, P4.

### Tasks
- [ ] Viết PR body (`/tmp/opencode/sync-upstream-2026-12-25-pr.md`): tóm tắt 168
      commit, 9 conflict, 3 conflict ngữ nghĩa, không đổi schema DB.
- [ ] Người dùng chạy `git push -u origin sync/upstream-2026-12-25` và
      `gh pr create --draft ... --body-file ...`.
- [ ] Đọc `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12-25 --limit 1`,
      `gh run view <id> --log-failed`.
- [ ] Sửa lỗi do merge làm rơi, tối đa 3 vòng fix; quá 3 vòng thì dừng báo user.
      Mỗi vòng fix bắt đầu **sau** `wf start`.

### Expected Files
Chỉ file gây lỗi CI + PR body trong `/tmp`.

### Acceptance Criteria
AC-12; AC-01/AC-02 toàn bộ chốt ở S6/G4 sau khi người dùng merge.

### Test Requirements
- `gh run view <id> --json jobs`: `check` + 4 shard `integration` success.
- Ghi run id vào `execution/p05.md`.

### Risk Assessment
- CI fork chỉ chạy `check` + `integration`; không có `docker-build`/`smoke` — không
  hứa gate đó (BR-04).
- Nếu lỗi do upstream code + fork data, quay lại phase tương ứng thay vì vá ở P5.

### Rollback / Migration
Không chạm DB; fix là commit riêng.

---

## Simplicity check

- Không tạo migration/runbook mới vì upstream không đổi drizzle (BR-11).
- Không thêm phase test riêng: 3 conflict ngữ nghĩa chứng minh bằng cách mở rộng test
  có sẵn ở P3/P4 (đúng mẫu sync 2026-12).
- Không tạo test/helper mới ngoài 1 case mở rộng + 1 case websocket mở rộng.
- Không nâng dependency ngoài merge, không đổi runner/trigger CI fork.
- Không đụng code mobile UI, chỉ merge code + để CI typecheck.

## Corrections carried into G3

1. **AC-02** (spec) nêu 372 path upstream; P1/P2/P3/P4 kiểm theo scope từng phase,
   AC-02 toàn bộ chỉ chốt ở S6/G4.
2. **AC-01**: trước G4 `git log --merges upstream/main..HEAD` rỗng; sau merge của
   người dùng, commit merge có parent thứ hai `f1dd9c3cd`.
3. **Push/PR**: người dùng push branch và mở draft PR; agent chỉ đọc `gh run` (FR-13,
   AC-12).
4. **AC-10/AC-11**: upstream không đổi drizzle và không thêm route file → xác nhận
   bằng `git diff` thay vì migrate/regenerate tay.
5. **CI `ci.yml`**: giữ `main` + paths-ignore (user chốt 2026-12-25), không thêm
   `maintenance/*`.

## Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-25 | Bản đầu từ spec G1 + dry-run merge `upstream/main@f1dd9c3cd` vào `main@af582e7a8` | — |
