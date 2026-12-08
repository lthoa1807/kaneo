# Implementation Plan: sync-upstream-2026-11
Version: 8 | Status: CLOSED (2026-12-08) — P1–P9 executed, approved and merged via PR #27

## Technical solution overview

**Cách (O2, người dùng chốt):** không merge. Áp nội dung upstream theo 5 lớp bằng
commit thường, mỗi commit scoped và gate được:

```bash
git checkout upstream/main -- <paths của lớp>   # nhận nội dung upstream
git rm <paths upstream đã xoá>                  # checkout không xoá file
# resolve / adapt / regenerate
wf commit P<n> -m "sync: <lớp>"
```

Người dùng chạy `git merge --no-ff upstream/main` sau G4 để ghi lineage.
`--no-ff` là bắt buộc: sau khi đã áp đủ nội dung, tree trùng upstream nên merge
thường sẽ báo "Already up to date" và **không tạo merge commit**.

**Thứ tự và tính xanh:** P1 → P2 → P3 → P4 → P5. Chỉ **P5** hứa full CI xanh,
chạy bằng **`fork-ci.yml` của repo `origin`** (job `check` + `integration`) —
không dùng `ci.yml`/`ci-result` của upstream, fork không có các job đó. Các commit trước là trạng thái trung gian có thể chưa build trọn (ví dụ P4
lấy `project-views.ts` của upstream trước khi P5 trả `intake` về union), nên gate
của P1–P4 là **scoped**: lint + typecheck/test đúng package bị đổi, theo giới hạn
WSL ở `project-context.md`. Đây là đánh đổi đã biết của O2, không phải thiếu sót.

**Nguồn sự thật cho từng lớp:** `git diff --name-only 8d9eea2d..upstream/main`
chia theo thư mục, trừ 38 file conflict và 9 file upstream xoá (đã liệt kê ở
`requirement-spec.md` §7). Trước khi commit mỗi lớp, chạy lại lệnh này để lấy
danh sách chính xác, không chép tay.

## Phase list

| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Artifacts và dossier DB | - | i18n union, drizzle renumber + regenerate, `database/index.ts` union, `routeTree.gen.ts` regenerate |
| P2 | API | P1 | `apps/api/src` theo cấu trúc upstream (`public-routes` + `authenticated-routes`), route fork còn đủ |
| P3 | Packages, plugin system, infra, tests | P2 | `packages/plugin-sdk`, `plugin-loader`, `plugins/`, `examples/`, `catalog/`, CI workflows, lockfile |
| P4 | Web | P3 | `apps/web/src` theo upstream: plugin views, backlog, calendar drag |
| P5 | Semantic + OpenAPI + final gates | P4 | `create-task`/`move-project`/integration schema hợp nhất, `openapi.json`, `fork-ci.yml` xanh |

---

## P1 - Artifacts và dossier DB

### Objective

Dựng lại các file sinh và dossier migration trên nền upstream, để mọi lớp sau
commit lên một trạng thái artifact nhất quán.

### Scope

`i18n/**`, `apps/api/drizzle/**`, `apps/api/src/database/**`,
`apps/web/src/routeTree.gen.ts`,
`apps/api/src/plugins/tangled/outcome-types.ts` (v3: file type tự chứa, 24 dòng,
0 import — `database/schema.ts` cần nó để typecheck)

### Dependencies

Không.

### Tasks

- [ ] `git checkout upstream/main -- apps/api/drizzle/` → nhận 74–78 của upstream
- [ ] Xoá 4 SQL local cũ (`0074_project_custom_fields`, `0075_repair_project_include_subtasks`,
      `0076_lumpy_squadron_supreme`, `0077_mute_nighthawk`) và 3 snapshot local
- [ ] `git rm apps/api/src/database/session-lock-budget.ts`
      + `tests/api/database/session-lock-budget.test.ts` (để P3)
- [ ] Merge `apps/api/src/database/schema.ts` + `relations.ts` thành union
      (bảng custom field + intake của fork, bảng plugin + tangled của upstream)
- [ ] Merge `apps/api/src/database/index.ts`: giữ cả `pluginStorageTable` và
      `projectCustomFieldValueTable`
- [ ] `pnpm --filter @kaneo/api db:generate` → sinh **một** migration gộp (0079)
- [ ] Làm 0079 idempotent: `CREATE TABLE IF NOT EXISTS`,
      `ADD COLUMN IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`, FK bằng
      `DO $$ … EXCEPTION WHEN duplicate_object THEN NULL; END $$;`
- [ ] Giữ bằng tay dòng `ALTER TABLE "project" ADD COLUMN IF NOT EXISTS "include_subtasks" …`
      từ `0075_repair` — `db:generate` không sinh lại
- [ ] i18n: script một lần (không commit) đọc 2 phía từ git stages
      (`:2:` local, `:3:` upstream), deep-merge JSON với upstream thắng khi trùng
      key, ghi lại 21 file conflict; `en-US.json` đã auto-merge nên chỉ cần kiểm
- [ ] Regenerate `apps/web/src/routeTree.gen.ts` (không merge tay)
- [ ] Ghi bước SQL cursor vào 2 chỗ: bản tracked
      `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md`, và chép
      cùng nội dung vào runbook VPS untracked
      (`docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md` — file này
      thuộc `baseline_dirty` nên `wf commit` không cho commit nó, đó là lý do có
      bản tracked)

### Expected Files

- `i18n/*.json`, `i18n/schema.json`
- `apps/api/drizzle/*.sql`, `apps/api/drizzle/meta/*`
- `apps/api/src/database/{schema,relations,index}.ts`
- `apps/web/src/routeTree.gen.ts`
- `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md` (tracked; thư mục feature được `wf commit` miễn scope-check)
- `docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md` (untracked, sửa nhưng không commit)

### Acceptance Criteria

- AC-04 (i18n key cả hai phía, `pnpm i18n:check` pass)
- AC-08 (migrate trên DB dựng lại từ `main`: `plugin_storage`, `workspace_plugin`,
  `label_deletion`, `tangled_*`, `task.status_revision` đều tồn tại)
- AC-09 (`db:generate` lần hai không sinh file)
- AC-14 (bước cursor nằm trong runbook)
- AC-11 (routeTree không còn marker)

### Test Requirements

- `pnpm i18n:check`
- `pnpm --filter @kaneo/api db:generate` hai lần, lần hai không sinh file
- `pnpm --filter @kaneo/api typecheck` (scoped, không chạy web)
- Dựng DB từ `main` + chạy bước cursor + `db:migrate` → kiểm bảng/cột

### Risk Assessment

Rủi ro cao nhất của cả feature. Migrator gate bằng `when > max(created_at)`
(requirement §4 BR-03), nên sai timestamp thì 5 migration upstream bị bỏ qua
**im lặng**. `db:generate` sạch không chứng minh DB cũ upgrade được.

### Rollback / Migration

Backup trước khi thử trên DB có dữ liệu. Nếu 0079 sai: sửa file 0079 (file của
fork, được phép), không sửa 74–78 của upstream.

---

## P2 - API

### Objective

`apps/api/src` chạy theo cấu trúc upstream, route riêng của fork vẫn đăng ký.

### Scope

`apps/api/src/**`, `apps/api/package.json`

### Dependencies

P1.

### Tasks

- [ ] `git checkout upstream/main -- apps/api/src` **rồi restore** file fork-only:
      `comm -23 <(git diff --name-only 8d9eea2d..main -- apps/api/src) <(git diff --name-only 8d9eea2d..upstream/main -- apps/api/src)`
      rồi `git checkout HEAD -- <các path đó>`. B1: `checkout <ref> -- <dir>` ghi đè
      cả file upstream không đụng (81 file fork-owned ở P2)
- [ ] Kiểm sau khi checkout: `comm -23 <(git diff --name-only HEAD -- apps/api) <(git diff --name-only 8d9eea2d..upstream/main -- apps/api)` phải **rỗng**
- [ ] `git rm` 2 file upstream đã bỏ: `apps/api/src/database/session-lock-budget.ts`,
      `apps/api/src/integrations/response.ts` (không còn importer nào)
- [ ] Thêm `/intake`, `/project-field` vào `authenticated-routes.ts` — **không**
      thêm `/config`: upstream đã mount trong `index.ts` (public, trước auth
      middleware), thêm nữa là mount trùng (M1)
- [ ] Xác nhận logic `Content-Disposition` của fork đã có nhà ở
      `public-asset-routes.ts`, không còn helper mồ côi trong `index.ts`
- [ ] Giữ `intake/` và `project-field/` của fork (upstream không có)

### Expected Files

- `apps/api/src/**` (trừ 6 file để dành P5)
- `apps/api/package.json`

### Acceptance Criteria

- AC-05 (route fork trong `authenticated-routes.ts`)
- AC-02 (không xoá file intake/project-field/custom-field của fork)
- AC-15 (path upstream sở hữu khớp `upstream/main`, trừ file conflict)
- AC-06 (api typecheck) **chuyển sang P3**: P2 không thể xanh trước khi có
  `@kaneo/plugin-sdk` + `@kaneo/plugin-loader` (P3 scope). P2 đóng với 45 lỗi đã
  phân loại, **không phải regression của P2** (H2)

### Test Requirements

- `pnpm --filter @kaneo/api typecheck` (kỳ vọng **đỏ** ở P2 — 45 lỗi, gate thực ở P3)
- `pnpm --filter @kaneo/api test` (unit)
- `pnpm openapi:check` (kỳ vọng đỏ cho tới P5 — ghi lại, không sửa)

### Risk Assessment

`apps/api/src/index.ts` local 1213 dòng bị tách thành `public-routes.ts` +
`authenticated-routes.ts`; chỉ 12 dòng local là thật (2 import + 2 mount + 3 type
union), nên rủi ro thấp. Rủi ro chính là bỏ sót route fork.

### Rollback / Migration

Không đụng DB.

---

## P3 - Packages, plugin system, infra, tests

### Objective

Đưa plugin system và hạ tầng của upstream vào, để P4 build được trên đó.

### Scope

`packages/**`, `plugins/**`, `examples/**`, `catalog/**`, `tests/**`,
`apps/mobile/**`, `apps/site/**`, `apps/docs/**`, `.github/**`, `scripts/**`,
`deploy/**`, `charts/**`, `Dockerfile.kaneo`, `compose.yml`, `package.json`,
`pnpm-lock.yaml`, `pnpm-workspace.yaml`, `README.md`, `CONTRIBUTING.md`,
`ENVIRONMENT_SETUP.md`, `.trufflehog-exclude`

### Dependencies

P2.

### Tasks

- [ ] `git checkout upstream/main -- packages plugins examples catalog tests apps/mobile apps/site apps/docs scripts deploy charts .github`
- [ ] `git rm` các file upstream xoá ngoài `apps/web`:
      `tests/api/database/session-lock-budget.test.ts`
- [ ] **Không đụng** 3 workflow riêng của fork: `.github/workflows/fork-ci.yml`,
      `fork-images.yml`, `uat-image.yml` (`git checkout upstream/main -- .github`
      không xoá file upstream không có, nhưng kiểm lại sau khi chạy)
- [ ] Nhận `package.json` + `pnpm-lock.yaml` của upstream; `pnpm install`
- [ ] Kiểm `apps/docs/openapi.json` **không** thuộc lớp này (P5 sở hữu)

### Expected Files

- như Scope

### Acceptance Criteria

- AC-12 một phần: `pnpm lint` scoped chạy local; job `check` của `fork-ci.yml` chạy `pnpm lint` toàn repo trên CI
- `pnpm install` sạch với lockfile của upstream

### Test Requirements

- `pnpm install`
- `pnpm lint` scoped trên `packages/plugin-sdk`, `packages/plugin-loader`, `plugins/gantt`
- test của `packages/plugin-sdk`

### Risk Assessment

Plugin system upstream là WIP (BR-09): build xanh là đủ, không kỳ vọng hoàn chỉnh.
Nếu `--frozen-lockfile` fail → dừng, báo, không tự nâng version (BR-06).

### Rollback / Migration

Không đụng DB.

---

## P4 - Web

### Objective

`apps/web` chạy theo upstream: plugin views, backlog, calendar drag-reschedule,
gantt thành plugin.

### Scope

`apps/web/**`

### Dependencies

P3.

### Tasks

- [ ] `git checkout upstream/main -- apps/web/src` (trừ các file để dành P5:
      `components/project/views/project-views.ts`,
      `components/project/views/project-scope-toggle.tsx`,
      `components/project/views/project-scope-link.tsx`,
      `components/common/project-layout.tsx`, `components/nav-main.tsx`,
      `hooks/use-user-websocket.ts`, `store/user-preferences.ts`,
      `store/migrate-preferences.ts`)
- [ ] `git rm` 6 file upstream xoá trong `apps/web`:
      `components/gantt/gantt-task-bar.tsx`, `components/gantt/gantt-window.test.tsx`,
      `components/kanban-board/select-reorder-board.ts` (+ `.test.ts`),
      `hooks/use-task-filters.ts`, `store/project.ts`
- [ ] `apps/web/package.json` theo upstream
- [ ] Không regenerate `routeTree.gen.ts` ở đây (P1 sở hữu; nếu upstream thêm
      route mới thì ghi lại thành việc của P5)

### Expected Files

- `apps/web/src/**`, `apps/web/package.json`

### Acceptance Criteria

- AC-15 (path upstream sở hữu khớp `upstream/main`, trừ file conflict)
- Module gantt nội bộ không còn (`git grep -l '@/components/gantt' -- apps/web/src` rỗng)

### Test Requirements

- `pnpm --filter @kaneo/web test` cho các file test đi cùng (scoped)
- typecheck `apps/web` **trên CI** (`tsconfig.app.json`), không chạy local

### Risk Assessment

WSL không chạy nổi typecheck `apps/web` toàn bộ; bằng chứng phải đến từ job
`check` của `fork-ci.yml`. Guest portal dùng chung `project-layout` với
board/backlog nên resolve sai sẽ làm hỏng đường guest — `fork-ci.yml` **không có
job e2e/smoke**, nên phải kiểm tay đường `/requests` theo
`docs/feature-development/guest-request-tracking/review/e2e-runbook.md` và ghi
kết quả vào `execution/p05.md`.

### Rollback / Migration

Không đụng DB.

---

## P5 - Semantic, OpenAPI, final gates

### Objective

Hợp nhất các chỗ hai bên cùng sửa về nghiệp vụ, sinh lại OpenAPI, và lấy bằng
chứng CI xanh.

### Scope

`apps/api/src/task/controllers/create-task.ts`,
`apps/api/src/intake/controllers/attach-intake-task.ts`,
`apps/api/src/project/controllers/move-project.ts`,
`apps/api/src/integrations/**`, `apps/api/src/telegram-integration/schema.ts`,
`apps/web/src/components/project/views/**`,
`apps/web/src/components/common/project-layout.tsx`,
`apps/web/src/components/nav-main.tsx`, `apps/web/src/hooks/use-user-websocket.ts`,
`apps/web/src/store/**`, `apps/web/src/routeTree.gen.ts`,
`apps/docs/openapi.json`

### Dependencies

P4.

### Tasks

- [ ] `create-task`: trả `{ createdTask, workspaceId }` của upstream **và** giữ
      `withinTransaction` của fork; grep mọi caller, cập nhật theo
- [ ] `attach-intake-task`: dùng `createdTask`, giữ ghi `intake_activity` trong
      cùng transaction
- [ ] `move-project`: bắn `project-field.value_changed` cho 2 workspace **và**
      `project.moved` của upstream
- [ ] `integrations/schema.ts` + `event-schemas.ts`: base của upstream, thêm
      `telegramEventToggles` (extend `intakeRequestCreated`)
- [ ] `telegram-integration/schema.ts`: import từ `integrations/event-schemas`
- [ ] `project-views.ts`: base upstream, trả `"intake"` vào union +
      `PROJECT_ROUTE_PATHS`; bỏ `"gantt"` khỏi `ProjectView`/`TaskLayout`;
      `tasksViewFor` nhận thêm `pluginLayouts`
- [ ] `project-scope-toggle.tsx`, `project-scope-link.tsx`, `project-layout.tsx`:
      base upstream + nhánh intake
- [ ] `nav-main.tsx`: giữ guard `ready` của fork + nav inbox/plugin của upstream
- [ ] `use-user-websocket.ts`: union 2 nhánh `if`
- [ ] `user-preferences.ts` + `migrate-preferences.ts`: base upstream, palette đi
      vào `migratePreferences`
- [ ] Regenerate `routeTree.gen.ts`
- [ ] `pnpm openapi:check:fix`, commit `apps/docs/openapi.json`
- [ ] `ocr delegate preview --from main` + `ocr delegate rule` trên file đã đổi
- [ ] Push branch, để **`fork-ci.yml`** (repo `origin`) chạy; đọc `gh run view <id> --json jobs`

### Expected Files

- như Scope

### Acceptance Criteria

- AC-03 (gantt rời union, URL `/gantt` redirect giữ `taskId`)
- AC-06 (typecheck api local, typecheck web trên CI)
- AC-07 (integration `attach-intake-task`: task + `intake_activity` trong cùng transaction)
- AC-10 (`openapi:check` pass, `openapi.json` trong diff)
- AC-01 (trước G4: `git diff upstream/main HEAD` chỉ còn path fork sở hữu)
- AC-12 (mọi job của `fork-ci.yml` success)

### Test Requirements

- `pnpm --filter @kaneo/api typecheck`
- unit test api + web scoped
- **trên CI, `fork-ci.yml`:** job `check` (lint, `i18n:check`, `openapi:check`,
  typecheck toàn repo gồm `apps/web`, build) và job `integration` (4 shard, có
  `attach-intake-task`)
- **không có trên fork:** e2e/smoke, docker-build, storage — không hứa, kiểm tay
  đường `/requests` theo `e2e-runbook.md`

### Risk Assessment

Chỗ dễ ghi sai dữ liệu nhất là `create-task`: đổi shape trả về mà sót caller thì
`attach-intake-task` ghi activity sai transaction. `move-project` bắn thiếu event
thì board không cập nhật sau khi chuyển workspace.

### Rollback / Migration

Không đụng DB (migration đã ở P1).

---

## P6 - CI fixes

### Objective

Đóng 3 regression merge mà CI (`Fork CI` run `47132620523`) phát hiện và 2 lỗi typecheck,
để lấy bằng chứng xanh trước G4.

### Scope

`apps/api/src/index.ts`,
`apps/api/src/utils/workspace-access-middleware.ts`,
`apps/web/src/components/nav-main.tsx`,
`apps/web/src/components/project/views/**`

### Dependencies

P5.

### Tasks

- [ ] `index.ts`: khôi phục `Content-Disposition` trong `exposeHeaders` (fork có, P2 lấy
      upstream làm mất). 3 endpoint set header này: `calendar-feed/index.ts:65`,
      `project-field/index.ts:337`, `public-asset-routes.ts:124`
- [ ] `workspace-access-middleware.ts`: thêm case `"intakeRequest"` vào `lookupScope()`
      (join `intake_request → project`), vì `LookupResource` đã khai từ P2 nhưng switch
      thiếu nhánh → mọi `fromIntakeRequest()` trả 404
- [ ] `project-views.ts`: `resolveProjectView` nhận `Exclude<ProjectRoute, "intake">`
      (hợp đồng của fork) để `"intake"` không lọt vào return
- [ ] `project-layout.tsx` + `use-go-to-project-view.ts`: call site xử `"intake"`
- [ ] `nav-main.tsx`: `NavItem.icon` dùng đúng type upstream
      `ComponentType<{ className?: string; "aria-hidden"?: true }>`, render `aria-hidden`

### Expected Files

- như Scope

### Acceptance Criteria

- AC-06 (`apps/api` typecheck) **exit 0**
- AC-12 (`pnpm lint`) exit 0
- `tests/api-integration/{cors,intake-tasks,intake-assignee}.test.ts` **pass**
- `tsc` `apps/web` (job `check` của `fork-ci.yml`) xanh

### Test Requirements

- `pnpm --filter @kaneo/api exec vp test run` (unit)
- `pnpm --filter @kaneo/api exec vp run test:integration:run` — 3 file trên, local; 4 shard trên CI
- web scoped: `project-layout`, `project/views`, `calendar`, `backlog-list-view`
- **không chạy local:** `tsc` `apps/web` + full integration suite (WSL 9.7 GB) → CI

### Risk Assessment

`Content-Disposition` thiếu thì **hỏng im lặng** (không lỗi server, chỉ hỏng tải file ở
browser), nên giữ `cors.test.ts` xanh. `lookupScope` thiếu case thì 404 hàng loạt — thêm
resource mới mà quên case sẽ lặp lại: tách helper khi thêm resource thứ 8.

### Rollback / Migration

Không đụng DB.

---

## P7 - Post-merge harden

### Objective

Vá 2 lỗi merge còn lại mà full integration suite phát hiện (`lookupScope` thiếu
`projectField`) và đóng lớp lỗi im lặng của `switch`, cộng 1 patch nhỏ để AC-12
(`fork-ci.yml` xanh) đạt được.

### Scope

`apps/api/src/utils/workspace-access-middleware.ts`,
`apps/api/src/activity/index.ts`

### Dependencies

P6.

### Tasks

- [ ] `lookupScope()`: thêm `case "projectField"` (lookup
      `schema.workspaceCustomFieldDefinitionTable`, trả `{ workspaceId, projectId: null }`)
      — **fork đã có case này, P2 làm rơi**; hiện 3 route `fromProjectField`
      (`apps/api/src/project-field/index.ts:225,245,273`) trả 404
- [ ] `lookupScope()`: `default` đổi thành `const _exhaustive: never = resource` để resource mới
      thiếu case thành **lỗi typecheck**, không còn 404 im lặng
- [ ] `activity/index.ts` subscriber `task.status_changed`: `data.type ?? "status_changed"`, kèm
      comment `shortcut:` ghi rõ đây là lệch upstream (upstream test
      `tests/api-integration/plugin-host.test.ts:454` emit payload **không có** `type`, và code
      upstream y hệt ta nên upstream/main đỏ cùng lỗi)

### Expected Files

- như Scope

### Acceptance Criteria

- AC-06 (`apps/api` typecheck) **exit 0**
- 7 file integration đang đỏ xanh hết: `plugin-host`, `plugin-purge`,
  `plugin-workspace-update-race`, `project-field-lifecycle`, `project-field-definitions`,
  `native-auth-boundary`, `integration-label-echo-loop`
- AC-12: `fork-ci.yml` cả 5 job success

### Test Requirements

- `pnpm --filter @kaneo/api typecheck`
- `vp test run --config vitest.integration.config.ts` trên **đúng 7 file trên** (local, DB sạch)
- full 4 shard trên CI

### Risk Assessment

`default: never` là ràng buộc compile: thêm resource vào `LookupResource` mà quên case sẽ **vỡ
build**, không phải 404 lúc chạy — đúng hướng. Patch `activity` là điểm lệch upstream **duy
nhất** của phase này; phải giữ comment `shortcut:` để lần sync sau biết mà bỏ khi upstream sửa.

### Rollback / Migration

Không đụng DB.

---

## P8 - Integration leftovers

### Objective

Đóng 2 fail integration còn lại sau P7. Cả hai **không phải nợ upstream** — đã kiểm bằng
`git show upstream/main:<path>`, chúng là lỗi của lần sync này.

### Scope

`apps/api/src/project/index.ts`,
`tests/api-integration/session-lock-budget.test.ts`

### Dependencies

P7.

### Tasks

- [ ] `project/index.ts` (PUT `/{id}`): khôi phục `intakeEnabled` trong destructure + truyền vào
      `updateProjectCtrl` (fork có 2 chỗ, merge làm rơi) → hiện PUT trả `intakeEnabled: false`
      dù body gửi `true`
- [ ] Xoá `tests/api-integration/session-lock-budget.test.ts`: test của **fork** cho module
      `database/session-lock-budget.ts` mà upstream đã xoá (thay bằng `request-lease.ts` +
      4 test riêng đang xanh). Giữ lại là test đỏ cho code không còn tồn tại

### Expected Files

- như Scope (1 sửa + 1 xoá)

### Acceptance Criteria

- `apps/api` `tsc --noEmit` **exit 0** (chạy trên CI — local máy này treo)
- `project-intake-flag.test.ts` và `session-lock-budget.test.ts` không còn trong fail list
- AC-12: `fork-ci.yml` cả 5 job success

### Test Requirements

- **Chỉ CI** (4 shard). Local `tsc`/`lint` treo (execve EBUSY) → không chạy lại trên máy này

### Risk Assessment

`intakeEnabled` là cờ bật portal cho project: thiếu nó thì bật intake qua UI trả 200 nhưng không
lưu, người dùng tưởng đã bật. Xoá test stale không làm mất coverage vì `request-lease*` (4 file)
đã phủ mô hình lease thay thế.

### Rollback / Migration

Không đụng DB.

---

## P9 - Board payload and realtime

### Objective

Đóng 2 fail integration còn lại của CI run `47242918850`. Cả hai đã kiểm bằng
`git show main:<path>` (không đoán): merge làm rơi 2 mẩu của fork.

### Scope

`apps/api/src/task/controllers/get-tasks.ts`,
`apps/api/src/ws/index.ts`

### Dependencies

P8.

### Tasks

- [ ] `get-tasks.ts:463`: thêm `intakeEnabled: project.intakeEnabled` cạnh
      `includeSubtasks` — `main:...:472` có, merge làm rơi → board payload trả
      `intakeEnabled: undefined` (fail `project-intake-flag.test.ts:73`)
- [ ] `ws/index.ts`: khôi phục khối project-field của `main:` —
      `async function broadcastProjectFieldChange()` (import `listProjectFieldRecipients`,
      đọc `data.workspaceId`, `broadcastToUser`) + 2 `subscribeToEvent`
      `"project-field.definition_changed"` / `"project-field.value_changed"` → broadcast
      `PROJECT_FIELD_DEFINITIONS_CHANGED` / `PROJECT_FIELD_VALUES_CHANGED`. Merge làm rơi
      **toàn bộ** (grep `project-field` trong `ws/index.ts` = 0) → realtime test timeout
      (`project-field-realtime.test.ts:82`). Không port gantt

### Expected Files

- như Scope

### Acceptance Criteria

- AC-06 (`apps/api` typecheck) **exit 0** — trên CI
- `project-intake-flag.test.ts` + `project-field-realtime.test.ts` **pass**
- AC-12: `fork-ci.yml` cả 5 job success

### Test Requirements

- **Chỉ CI** (4 shard). Local `tsc`/`lint` treo (execve EBUSY) → không chạy

### Risk Assessment

`broadcastProjectFieldChange` gửi **chỉ** `workspaceId`, không kèm project/field id, để member bị
giới hạn không học được project không có quyền — giữ nguyên như `main:`, không "cải tiến".
`intakeEnabled` là cờ của portal: thiếu thì màn settings/board không biết portal đang bật.

### Rollback / Migration

Không đụng DB.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-03 | Lập từ `requirement-spec.md` v2 (O2) | — |
| 2 | 2026-12-03 | Người dùng sửa cách verify: dùng `fork-ci.yml` của repo `origin`, không dùng `ci.yml`/`ci-result` của upstream. Quote: "trên repo origin có Ci fork riêng, sử dụng flow này" | Đổi gate của P3/P4/P5 sang 2 job `check` + `integration`; bỏ `smoke`/`docker-build`/`storage` (fork không có), đường guest chuyển sang kiểm tay. Không đổi thứ tự, scope hay nội dung phase. |
| 3 | 2026-12-03 | P1 BLOCKED: `database/schema.ts` import `../plugins/tangled/outcome-types`, file đó nằm ngoài scope P1. Người dùng chọn A — mở rộng scope. Quote: "thực hiện hướng A" | Thêm đúng 1 file vào scope P1 (`outcome-types.ts`). Không đổi P2–P5, không đổi thứ tự. Ghi lại 2 deviation của P1: `session-lock-budget.ts` chuyển việc xoá sang P2 (2 importer ngoài scope), `routeTree.gen.ts` regenerate là no-op (chưa route nào đổi). |
| 4 | 2026-12-03 | CI `Fork CI` run `47132620523` đỏ sau P5: 2 regression merge thật (`lookupScope` thiếu case `intakeRequest` → 404 toàn bộ `/intake/requests/{id}/*`; `index.ts` mất `Content-Disposition` trong `exposeHeaders` → tải file qua browser hỏng) + 2 lỗi `TS2322` khi hợp nhất `nav-main`/`project-views`. Quote: "yes" | Thêm phase **P6 — CI fixes** (depends P5). Không đổi P1–P5, không đổi thứ tự đã commit. Detail: `review/p05-review.md` (Medium #5, #6) + `execution/p05.md`. |
| 5 | 2026-12-03 | Full integration suite local (DB sạch) sau P6 còn **24 fail / 7 file**. Review (OCR delegate + ponytail) chỉ ra: (a) `lookupScope()` thiếu `case "projectField"` — fork đã có, P2 làm rơi → 3 route project-field 404 và kéo theo plugin tests; (b) `default: return null` khiến thiếu case là 404 im lặng, đã lặp 2 lần; (c) `plugin-host` 7 fail là **nợ upstream** (test + subscriber + events đều identical `upstream/main`). Quote: "dựa trên review, giờ nên làm gì tiếp" | Thêm phase **P7 — Post-merge harden** (depends P6, scope 2 file). Không đổi P1–P6. |
| 6 | 2026-12-03 | CI `47168460626` sau P7: `check` xanh + shard 2,3 xanh; shard 1,4 đỏ 2 test. Triage từ log CI: (a) `project-intake-flag` — PUT project làm rơi `intakeEnabled` (fork có 2 chỗ, merge mất) nên body `true` bị bỏ, đọc lại `false`; (b) `session-lock-budget` — test **fork** cho module `database/session-lock-budget.ts` mà upstream đã xoá. Quote: "chạy xong chưa" | Thêm phase **P8 — Integration leftovers** (depends P7, scope 1 sửa + 1 xoá). Không đổi P1–P7. Local `tsc`/`lint` bắt đầu treo (execve EBUSY) → mọi gate còn lại dồn CI. |
| 7 | 2026-12-04 | CI `47242918850` sau P8: `check` xanh, shard 2,3 xanh; shard 1,4 còn **2 fail**, cả hai là mẩu fork bị merge làm rơi (đã `git show main:` xác nhận, không phải nợ upstream): `get-tasks.ts` thiếu `intakeEnabled` (board payload `undefined`), `ws/index.ts` mất **toàn bộ** khối project-field nên realtime timeout. Quote: "xong" | Thêm phase **P9 — Board payload and realtime** (depends P8, scope 2 file). Không đổi P1–P8. Ghi lại trap: fix phải stage **sau** `wf start` (P6, P8 đều mất commit vì dirty-before-start). |
