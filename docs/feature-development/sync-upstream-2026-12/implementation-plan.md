# Implementation Plan: sync-upstream-2026-12

Version: 2 | Status: DRAFT

> v2 áp 7 finding của Ponytail review (xem Change history). Phạm vi yêu cầu không đổi.

## Technical solution overview

Merge nội dung `upstream/main` (`227bb5a7e`) vào branch `sync/upstream-2026-12` theo
**6 lớp tuần tự**, mỗi lớp một commit thường, để review và revert độc lập. Cùng cách
với sync 2026-11: nội dung upstream được áp theo path, merge commit thật (`--no-ff`)
do **người dùng** bấm sau G4 để ghi lineage.

Thứ tự: artifact DB + locale (P1) → packages/plugin/infra/mobile (P2) → API + tests
(P3) → web (P4) → test activity (P5) → CI fixes (P6).

Ba điểm kỹ thuật quyết định toàn bộ plan:

1. **Migration**: upstream và fork cùng đánh số `0079–0081`. Drizzle áp theo
   `when > max(created_at)`, không theo số. Chọn **upstream trước, fork sau**:
   upstream giữ nguyên `0079–0081` byte-for-byte (BR-04); ba migration fork đổi thành
   `0082–0084` với `when` mới `> 1797221392383` và làm idempotent. Chuỗi snapshot sau
   khi đổi tên dừng ở trạng thái schema **fork**, nên `schema.ts` của upstream tạo ra
   một migration **`0085` reconcile** (cùng pattern `0080`/`0081` của upstream).
   DB fork đã chạy `when` cũ sẽ bỏ qua migration upstream nếu không lùi cursor, nên
   runbook có một bước `delete ... where created_at >= 1796277790520`.
2. **Activity một nguồn**: upstream `b30be21ed` xoá 7 subscriber khỏi
   `activity/index.ts` và ghi activity trong transaction. Merge theo upstream; giữ
   hành vi `currentUserId` của fork và `intake_activity`; test chứng minh đúng 1 row
   cho mỗi mutation.
3. **CI của fork là gate duy nhất** (`fork-ci.yml`, PR-only). Người dùng push branch
   và mở draft PR; agent chỉ đọc `gh run`.

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Artifacts: drizzle dossier + locale union + runbook | - | Journal 79–85 hợp lệ, 3 migration fork idempotent, 2 DB trạng thái migrate sạch, i18n union |
| P2 | Packages, plugins, infra, mobile | P1 | Path upstream ngoài api/web khớp `upstream/main`, lockfile cài được |
| P3 | API surface + tests + OpenAPI | P2 | `apps/api/src/**` khớp upstream + giữ phần fork, `tests/**` đồng bộ, `openapi.json` regenerate |
| P4 | Web surface | P2 | `apps/web/**` khớp upstream + giữ phần fork (palette, intake, dashboard) |
| P5 | Activity single-source regression test | P3 | Đúng 1 activity row cho create/status/move/comment |
| P6 | CI fixes + PR body | P4, P5 | `fork-ci.yml` xanh: `check` + 4 shard `integration`; PR body sẵn sàng |

---

## P1 - Artifacts: drizzle dossier + locale union + runbook

### Objective
Làm cho migration chain hợp lệ với cả upstream và fork, và gộp i18n 21 locale, trước
khi áp bất kỳ code nào. Đây là phase rủi ro dữ liệu cao nhất.

### Scope
`apps/api/drizzle/**`, `apps/api/src/database/**`, `i18n/**`

### Dependencies
Không.

### Tasks
- [ ] `_journal.json`: giữ upstream `0079–0081` nguyên `idx`/`when`/`tag`; thêm
      `0082–0084` cho ba migration fork với `when` = `1797300000001..3`, `idx` liền mạch.
- [ ] Rename 3 file SQL fork (`0079_rainy_stone_men.sql` …) và 3 snapshot
      (`meta/0079..0081_snapshot.json`) sang `0082–0084`. Không sửa nội dung SQL trừ
      idempotency.
- [ ] Sửa `prevId`/`id` của 3 snapshot vừa rename để chuỗi nối tuyến tính
      `0081 → 0082 → 0083 → 0084`; nếu drizzle-kit báo chain gãy thì sửa đúng chỗ đó,
      không tạo snapshot giả.
- [ ] Làm `0082–0084` idempotent: `CREATE TABLE/INDEX IF NOT EXISTS`,
      `ADD COLUMN IF NOT EXISTS` (hiện `0080_naive`, `0081_slippery` là ALTER trần).
- [ ] **Reconcile `0085`**: `pnpm --filter @kaneo/api db:generate --name
      0085_reconcile_upstream_2026_12`; soi SQL, phải chứa đúng 5 delta upstream
      (`uniqueIndex workspace_role_workspace_id_role_uidx`, `label.workspace_label_id`,
      `detached_github_issue`, `task.completed_before_archive`,
      `apikey.rate_limit_window_start`); làm idempotent; commit cả file SQL + snapshot.
- [ ] `apps/api/src/database/schema.ts` + `index.ts`: nhận thay đổi upstream, giữ
      bảng/cột fork.
- [ ] i18n: nhận bản dịch upstream cho 21 locale, union key fork; `en-US.json` là
      nguồn; resolve `es-ES`/`zh-CN` theo bản dịch upstream (không để tiếng Anh như
      hiện tại ở fork).
- [ ] Viết `runbook-production-deploy.md`: query đọc cursor → `delete from
      drizzle.__drizzle_migrations where created_at >= 1796277790520` → deploy →
      verify object (unique index `workspace_role_workspace_id_role_uidx`, cột
      `apikey.rate_limit_window_start`, bảng plugin/label/tangled + bảng intake/custom field).

### Expected Files
`apps/api/drizzle/0082*.sql`, `0083*.sql`, `0084*.sql`, `0085*.sql`,
`apps/api/drizzle/meta/*`, `apps/api/src/database/schema.ts`,
`apps/api/src/database/index.ts`, `i18n/*.json`,
`docs/feature-development/sync-upstream-2026-12/runbook-production-deploy.md`

### Acceptance Criteria
AC-09 (journal 79–85), AC-10, AC-11, AC-12, AC-15

### Test Requirements
- `db:generate` chạy **hai lần**: lần đầu sinh đúng `0085`, lần hai không sinh file
  và không cảnh báo chain.
- `db:migrate` trên 2 DB bắt buộc:
  (a) DB mới tinh (không có row `drizzle.__drizzle_migrations`);
  (b) dump DB fork (`cursor = 1797221392383`) + bước cursor trong runbook.
  Mỗi DB assert object, không chỉ exit code.
- Kịch bản thứ ba (DB đã chạy maintenance 2.53 của upstream) **không dựng được
  local** (không có tag/release); thay bằng review SQL `0080`/`0081` và ghi rõ ở G4
  là "không kiểm local".
- `pnpm i18n:check`.
- `git diff --quiet upstream/main -- apps/api/drizzle/0079_unique_workspace_roles.sql apps/api/drizzle/0080_reconcile_tangled_maintenance.sql apps/api/drizzle/0081_reconcile_253_maintenance.sql` → rỗng.

### Risk Assessment
- Sai thứ tự `when` hoặc chain `prevId` gãy → fresh DB bỏ qua migration im lặng.
  Chặn bằng `db:generate` hai lần + assert object sau `db:migrate`.
- `0079` dedupe `workspace_role`: giữ row `updated_at` mới nhất; nếu DB fork có role
  trùng thì mất row cũ — đúng ý upstream, ghi rõ trong runbook.
- i18n merge dễ làm rơi key fork (`intake`, `workspaceProjectFields`); chặn bằng
  `i18n:check` + grep key.

### Rollback / Migration
- Cursor chỉ bị `delete` khi chạy runbook; backup trước theo
  `2026-11-30-update-kaneo-vps-existing.md`.
- Nếu cursor lùi sai: stop API container, sửa lại `created_at`, start lại. Không sửa
  tay bảng nghiệp vụ.

---

## P2 - Packages, plugins, infra, mobile

### Objective
Đưa toàn bộ thay đổi upstream ngoài `apps/api` và `apps/web` vào, để API/web có
dependency đúng trước khi merge code.

### Scope
`packages/**`, `plugins/**`, `examples/**`, `catalog/**`, `charts/**`, `scripts/**`,
`.github/**`, `apps/mobile/**`, `apps/site/**`, `apps/docs/**`,
`apps/api/package.json`, `apps/web/package.json`, `package.json`, `pnpm-lock.yaml`,
`pnpm-workspace.yaml`, `.dockerignore`, `.gitignore`, `CONTRIBUTING.md`,
`ENVIRONMENT_SETUP.md`, `renovate.json`

### Dependencies
P1 (dossier trước để không commit snapshot khi schema chưa chốt).

### Tasks
- [ ] Áp thay đổi upstream cho các path trên; giữ file fork sở hữu
      (`apps/site` chỉ nhận phần upstream; `docs/feature-development` không đụng).
- [ ] `.github/workflows/ci.yml`: giữ trigger của fork (`main` + `paths-ignore`,
      không thêm `develop`); nhận phần job/setup còn lại của upstream nếu áp được
      không đổi runner (BR-05).
- [ ] `pnpm install --frozen-lockfile` sau khi merge lockfile + package.json.
- [ ] Mobile: nhận code upstream, không sửa UI; xác nhận `apps/mobile/package.json`
      còn script `typecheck`.

### Expected Files
644 path upstream trừ `apps/api/**`, `apps/web/**`, `i18n/**`, `docs/**`; cộng
`pnpm-lock.yaml`.

### Acceptance Criteria
AC-02 **giới hạn trong path của P2** (không có token `apps/api`/`apps/web`/`i18n`);
AC-03 phần không xoá file. AC-02 toàn bộ chỉ chốt ở G4 sau P4.

### Test Requirements
- `pnpm install --frozen-lockfile` exit 0.
- Lint scoped trên các file vừa đổi: `pnpm exec vp check <path>` (không chạy repo-wide).
- `pnpm --filter @kaneo/permissions test` (package bị cả hai phía sửa).
- Mobile: `pnpm --filter @kaneo/mobile typecheck` (chạy local nếu RAM còn ≥ 2 GB, nếu
  không để job `check` của CI).

### Risk Assessment
- `.gitignore`/`pnpm-workspace.yaml` merge tay dễ mất override của fork (hono,
  markdown-it, …). Diff lại từng dòng override.
- `apps/site`/`apps/docs` là site public: build lỗi sẽ lộ ra ở CI `check`; local không
  build.
- `tests/**` **không** nằm ở P2 nữa (chúng import module API mới → đi với P3).

### Rollback / Migration
Không chạm DB. Revert commit P2 độc lập.

---

## P3 - API surface + tests + OpenAPI

### Objective
Áp toàn bộ thay đổi `apps/api` của upstream, resolve 4 conflict ngữ nghĩa phía API,
đồng bộ `tests/**`, regenerate OpenAPI.

### Scope
`apps/api/**`, `tests/**`, `apps/docs/openapi.json`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/api/src/**` (trừ `database/**` đã ở P1).
- [ ] `activity/index.ts`: theo upstream — **xoá 7 subscriber**, nhận
      `updateComment`/`deleteComment` có `workspaceId`; không giữ workaround
      `data.type ?? "status_changed"`.
- [ ] `task/controllers/create-task.ts`: ghi `createActivities(..., tx)` của upstream
      **và** gọi hook `withinTransaction(tx, task)` của fork; đúng 1 activity.
- [ ] `ws/index.ts`: giữ batch authorization của fork (permission map, api key,
      archived workspace, instance admin) và nhận refactor `ProjectConnection` của
      upstream; giữ broadcast `project-field`.
- [ ] `notification-preferences/delivery-copy.ts`: giữ `formatReminderLeadTime`
      (kể cả `minutes = 0` → `contentSoon`) **và** nhãn intake status/guest reply.
- [ ] `tests/**`: áp thay đổi upstream; `tests/api-integration/helpers/database.ts`
      giữ cả `retryOnDeadlock` (fork) và `drainEventWork` (upstream).
- [ ] Mở rộng 3 test có sẵn thay vì tạo file mới:
      `delivery-copy.test.ts` (reminder 0/1440 + intake status),
      `project-field-realtime.test.ts` (broadcast + quyền),
      `intake-tasks.test.ts` (task + intake_activity cùng transaction).
- [ ] `pnpm openapi:check:fix`, commit `apps/docs/openapi.json`.

### Expected Files
`apps/api/src/**`, `tests/**`, `apps/api/vitest.config.ts` nếu upstream đổi,
`apps/docs/openapi.json`

### Acceptance Criteria
AC-04, AC-05, AC-06, AC-07, AC-13 (OpenAPI), AC-16 (phần `updateComment`), AC-03

### Test Requirements
- `pnpm --filter @kaneo/api test` (unit; gồm `delivery-copy.test.ts`).
- `git grep -n "subscribeToEvent" -- apps/api/src/activity` → rỗng.
- Integration liên quan (`tests/api-integration/{intake,project-field,ws,task}*`) để
  CI shard chạy; local chỉ chạy file nhỏ nếu có Postgres.
- `pnpm openapi:check`.

### Risk Assessment
- `ws/index.ts` là file lớn nhất, dễ mất block `project-field` (đã từng xảy ra ở P9
  sync trước). Chặn bằng test `project-field-realtime` + đọc lại diff từng block.
- Xoá subscriber mà quên đường ghi mới → mất lịch sử task; P5 bắt bằng test đúng 1 row.
- API typecheck toàn bộ từng treo máy WSL; local chỉ scoped, để CI.

### Rollback / Migration
Không chạm DB (schema ở P1). Revert P3 độc lập; openapi regenerate lại.

---

## P4 - Web surface

### Objective
Áp thay đổi `apps/web` của upstream, giữ toàn bộ UI fork.

### Scope
`apps/web/**`

### Dependencies
P2.

### Tasks
- [ ] Áp thay đổi upstream cho `apps/web/src/**`.
- [ ] `use-user-websocket.ts`: giữ `resetQueries` + invalidate labels (upstream) **và**
      invalidate `projects`/`assigned-tasks` cho `WORKSPACE_PROJECTS_CHANGED` (fork).
- [ ] Mở rộng `use-user-websocket-lifecycle.test.tsx` cho cả hai nhánh (labels +
      projects), không tạo file mới.
- [ ] Giữ palette CSS của fork (`index.css`), component intake/dashboard/custom-fields/
      project-fields, i18n key fork.
- [ ] Không sửa `routeTree.gen.ts` bằng tay: upstream **không** thêm/xoá route file,
      nên file này phải không đổi (`git diff --quiet main -- apps/web/src/routeTree.gen.ts`).

### Expected Files
`apps/web/src/**` (trừ `routeTree.gen.ts` nếu không đổi)

### Acceptance Criteria
AC-03, AC-08, AC-13 (routeTree không đổi), AC-17

### Test Requirements
- `pnpm --filter @kaneo/web test` (unit; gồm `use-user-websocket-lifecycle.test.tsx`).
- `pnpm --filter @kaneo/web typecheck` chạy trên CI (local có thể treo).

### Risk Assessment
- Merge auto có thể làm rơi CSS palette hoặc component fork (đã từng xảy ra). Chặn
  bằng `git diff --stat` so với `main` và test web.
- `use-user-websocket` resolve sai → mất invalidation của một phía; test P4 bắt.

### Rollback / Migration
Không chạm DB. Revert P4 độc lập.

---

## P5 - Activity single-source regression test

### Objective
Chứng minh việc xoá 7 subscriber không làm mất và không nhân đôi activity.

### Scope
(đăng ký với `wf` rộng hơn nhu cầu thực tế; `wf` không có lệnh sửa scope phase)
`tests/api-integration/**`

### Dependencies
P3.

### Tasks
- [ ] Thêm **một** test mới: tạo task / đổi status / move / comment → đúng **1**
      activity row mỗi mutation, không có row từ subscriber.
- [ ] Ghi bằng chứng vào `execution/p05.md`.

### Expected Files
`tests/api-integration/activity-single-source.test.ts`

### Acceptance Criteria
AC-16 (đúng một activity row), BR-11

### Test Requirements
- Test trên pass, có case create + status + move + comment (không chỉ một case).
- Chạy local nếu có Postgres; nếu không, CI shard `integration`.

### Risk Assessment
- Test viết theo hành vi fork cũ (2 row) sẽ "xanh giả". Assert số row chính xác,
  không assert `>= 1`.

### Rollback / Migration
Không chạm DB production; test dùng DB tạm.

---

## P6 - CI fixes + PR body

### Objective
Đưa `fork-ci.yml` về xanh sau khi người dùng push và mở draft PR.

### Scope
`apps/**`, `packages/**`, `tests/**`, `i18n/**`, `.github/**`, `scripts/**`

### Dependencies
P4, P5.

### Tasks
- [ ] Viết `/tmp/opencode/sync-upstream-2026-12-pr.md`: tóm tắt 28 commit, 13 conflict,
      hành vi thay đổi (activity single-source, migration cursor), 2 DB đã kiểm.
- [ ] Người dùng chạy: `git push -u origin sync/upstream-2026-12` và
      `gh pr create --draft ... --body-file /tmp/opencode/sync-upstream-2026-12-pr.md`.
- [ ] Đọc `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12 --limit 1`,
      `gh run view <id> --log-failed`.
- [ ] Sửa từng lỗi do merge làm rơi (như P6–P9 lần trước), tối đa 3 vòng fix; quá 3
      vòng thì dừng báo người dùng.
- [ ] Mỗi vòng fix phải bắt đầu **sau** `wf start` (bài học baseline_dirty lần trước).

### Expected Files
Chỉ file gây lỗi CI + PR body trong `/tmp`.

### Acceptance Criteria
AC-14; AC-02 toàn bộ và AC-01 chốt ở S6/G4 (sau khi người dùng merge).

### Test Requirements
- `gh run view <id> --json jobs`: `check` + 4 shard `integration` success.
- Ghi run id vào `execution/p06.md`.

### Risk Assessment
- CI fork chỉ chạy `check` + `integration`; không có `docker-build`/`smoke` — không
  hứa gate đó (BR-05).
- Nếu lỗi do upstream code + fork data (migration), quay lại P1 thay vì vá ở P6.

### Rollback / Migration
Không chạm DB; fix là commit riêng.

---

## Corrections carried into G3 (spec v1 wording)

Spec v1 đã được duyệt ở G1; các điểm dưới đây là **làm rõ cách verify**, không đổi
phạm vi. G3 phủ luôn các điểm này.

1. **AC-02**: loại **57 path hai phía cùng sửa** (không phải 13), rồi mới so byte với
   `upstream/main` cho 587 path còn lại. Kiểm tra toàn bộ chỉ chạy ở S6/G4; P2 chỉ
   kiểm path thuộc scope P2.
2. **AC-01**: trước G4 `git log --merges upstream/main..HEAD` rỗng; sau khi người dùng
   merge, commit merge có parent thứ hai `227bb5a7e`.
3. **Push/PR**: người dùng push branch và mở draft PR; agent không có quyền (FR-16,
   AC-14).
4. **FR-14/BR-11**: mở rộng 4 test có sẵn (3 ở P3, 1 ở P4) + 1 test activity mới (P5).
5. **AC-10/AC-11**: ma trận DB — fresh và fork dump + cursor kiểm bắt buộc; DB
   maintenance upstream không dựng được local, ghi rõ ở G4.
6. **AC-17**: `pnpm typecheck` (`vp run -r typecheck`) đã bao gồm `apps/mobile`; AC là
   "mobile typecheck success trong job check", không hứa build/UI mobile.
7. **FR-13 routeTree**: upstream không thêm/xoá route file và không đụng
   `routeTree.gen.ts`; AC đổi thành "file không đổi" thay vì regenerate.
8. **Migration order**: upstream giữ `0079–0081`, fork chuyển `0082–0084`, reconcile
   `0085`; cursor `delete where created_at >= 1796277790520`.
9. **`ci.yml`**: workflow upstream-style dùng runner `blacksmith-*` không chạy được
   trên fork; **không sửa trong sync này** (nightly còn gọi), ghi backlog.
10. **P5 không xoá được**: `wf` không có lệnh `phase-remove` và `state.json` do người
    dùng sửa, nên P5 thu về đúng một test thay vì bỏ hẳn.

## Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-14 | Bản đầu từ spec G1 + kết quả dry-run merge | — |
| 2 | 2026-12-14 | Áp Ponytail review finding 1–7: thêm `0085` reconcile, `tests/**` sang P3, AC-02 giới hạn scope P2, bỏ 4 file test trùng, sửa mapping AC, kịch bản DB thứ ba ghi "không kiểm local", ghim tên migration | P5 co lại thành 1 test (không xoá được phase); không đổi phạm vi yêu cầu |
