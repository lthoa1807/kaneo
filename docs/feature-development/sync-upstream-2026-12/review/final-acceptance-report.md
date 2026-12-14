# Final acceptance report — sync `upstream/main` → fork (`sync/upstream-2026-12`)

Người viết: agent · Ngày: 2026-12-14 · Base: `654267a92` · Upstream: `227bb5a7e` (2026-12-13) ·
HEAD: `43eb4f940f2575daebdb2e9b546e3adbaeeeafd4` (= `origin/sync/upstream-2026-12`)

## 1. Kết luận ngắn

28 commit upstream (27 non-merge, **644 path**) **đã vào đủ**: 0 path upstream bị bỏ quên,
13 file conflict đã giải, không xoá file fork nào. `Fork CI` run **`49407876007`** trên
`43eb4f940`: **cả 5 job success** (`Lint, typecheck, build` + `API integration (1..4)`).
PR #44 (draft) đang `MERGEABLE`.

Còn **2 bước người dùng chạy**: (1) `git merge --no-ff` để ghi lineage `227bb5a7e`,
(2) chạy cursor + migration trên DB production theo `runbook-production-deploy.md` sau khi
deploy. Migration đã được chứng minh trên 2 DB local ở P1 (fresh + giả lập fork).

## 2. Commit chain (mỗi phase một commit, đã duyệt)

| Phase | Nội dung | Commit |
|---|---|---|
| P1 | Drizzle dossier `0079–0085`, schema merge, locale union, runbook | `743634ad6` |
| P2 | Packages, plugins, infra, mobile, tests | `297a426e6` |
| P3 | API surface, tests, OpenAPI | `87c792ad0` |
| P4 | Web surface, tests | `e2344af95` |
| P5 | Activity single-source regression test | `6e15a8690` |
| P6 | CI fix round 1 (unique index `0079` vs test cũ) | `43eb4f940` |

## 3. Acceptance criteria

| AC | Nội dung | Bằng chứng | Kết quả |
|---|---|---|---|
| AC-01 | Sau merge, commit merge có parent thứ hai `227bb5a7e` | Trước G4: `git merge-base --is-ancestor upstream/main HEAD` = false; không commit nào có parent `227bb5a7e`. `git log --merges upstream/main..HEAD` = 33 merge **có sẵn trong lịch sử `main` của fork** (từ các PR trước), không phải merge do sync tạo | **chờ bạn merge** |
| AC-02 | Phủ đủ path upstream; path còn khác chỉ là conflict/fork-owned | 644 path upstream đổi; `comm` báo **0 path bị bỏ sót**. Còn **55 path khác** = 9 file conflict (`ci.yml`, `_journal.json`, `delivery-copy.ts`, `create-task.ts`, `ws/index.ts`, `use-user-websocket.ts`, `es-ES`, `zh-CN`, `tests/.../database.ts`) + 23 file i18n union + `openapi.json` regenerate + `.gitignore` + 21 file fork sở hữu (intake/plugin/instance/project-field/settings). `activity/index.ts` và 3 snapshot `0079–0081` nay **byte-identical** với upstream | **đạt** |
| AC-03 | Không xoá file fork | `git diff --name-status main...HEAD` trên 10 nhóm path bảo vệ (`intake`, `project-field`, `custom-field`, `instance*`, 5 thư mục component web, `fork-*.yml`, `uat-image.yml`): **0 deletion** | **đạt** |
| AC-04 | Không marker conflict | `git grep -lE '^(<<<<<<<|>>>>>>>) ' HEAD -- apps packages tests i18n .github` = **0** | **đạt** |
| AC-05 | Test file mới của API pass; `attach-intake-task` pass, đúng 1 activity + 1 `intake_activity` | Test mới P3/P5 chạy local; `attach-intake-task` nằm trong shard integration — shard 1–4 success | **đạt (CI)** |
| AC-06 | `project-field-realtime` + ws broadcast authorization pass | shard 1–4 success (cả 4 file thuộc `tests/api-integration`) | **đạt (CI)** |
| AC-07 | Reminder lead time + intake status + `notification-text` | reminder/intake là integration (shard success); `notification-text` là web unit → bước "Run web unit tests" trong job `check` success | **đạt (CI)** |
| AC-08 | `use-user-websocket`: cả 2 nhánh invalidate đúng | `use-user-websocket-lifecycle.test.tsx` chạy trong web unit (job `check`) success; conflict giữ cả `WORKSPACE_PROJECTS_CHANGED` + `WORKSPACE_LABELS_UPDATED` | **đạt (CI)** |
| AC-09 | Journal liên tục, `when` tăng; 3 migration upstream byte-identical | `_journal.json`: 86 entry, `idx` 0..85 liền; `when` tăng 78→85; 3 file `0079/0080/0081` **identical**. 3 inversion `when` có sẵn từ upstream (0005→0006, 0024→0025→0026) — left as-is | **đạt** |
| AC-10 | DB fresh: migrate exit 0, unique index, cột mới | P1: dựng DB trắng, `db:migrate` exit 0; `workspace_role` unique index; `apikey.rate_limit_window_start`; `label.workspace_label_id` + FK + partial index | **đạt (P1)** |
| AC-11 | DB giả lập fork: lùi cursor → migrate exit 0, object đủ | P1: cursor `1797221392383` → lùi 3 row → migrate 86 row, đủ object; SQL/rollback trong runbook | **đạt (P1)** |
| AC-12 | `i18n:check` pass; locale có bản dịch upstream + key fork | `i18n:check` trong job `check` success; 23 file i18n khác upstream = union key fork (P1) | **đạt (CI)** |
| AC-13 | `openapi:check` pass; `openapi.json` trong diff; `routeTree` không đổi | `openapi:check` trong job `check` success; `apps/docs/openapi.json` có trong diff; `routeTree.gen.ts` **unchanged vs `a1e91cd78`** (main trước sync) | **đạt (CI)** |
| AC-14 | `check` + 4 shard integration success | run **`49407876007`** @ `43eb4f940`: 5/5 job success | **đạt (CI)** |
| AC-15 | Runbook có query trước/sau, SQL cursor, object list | `runbook-production-deploy.md`: query đọc cursor, SQL lùi cursor `delete … created_at >= 1796277790520`, danh sách object + rollback | **đạt (tài liệu)** |
| AC-16 | Không còn `subscribeToEvent` trong activity; mỗi mutation đúng 1 row; comment có `workspaceId` | `grep -c subscribeToEvent apps/api/src/activity/index.ts` = **0**; `activity-single-source.test.ts` (P5) có negative control: thêm lại 7 subscriber → test **fail**, bỏ ra → pass; `comment.test.ts` 13 pass | **đạt (P5 + CI)** |
| AC-17 | Mobile typecheck pass trong `check`, hoặc ghi rõ không có gate | `pnpm typecheck` (= `vp run -r typecheck`) trong job `check` success, gồm `apps/mobile`; không test UI mobile | **đạt (CI)** |

## 4. Conflict đã giải (13 file)

6 conflict ngữ nghĩa: `ci.yml` (giữ trigger fork, lấy job upstream), `activity/index.ts` (theo
upstream: bỏ 7 subscriber), `delivery-copy.ts` (copy upstream + intake của fork),
`create-task.ts` (`createActivities(..., tx)` + hook `withinTransaction` của fork),
`ws/index.ts` (giữ batch authorization của fork, lấy refactor `ProjectConnection`),
`use-user-websocket.ts` (giữ **cả** 2 nhánh). 4 file drizzle (`_journal.json` + meta snapshot),
2 locale (`es-ES`, `zh-CN`), `tests/api-integration/helpers/database.ts` (giữ `drainEventWork`
+ reflect bảng bằng catalog).

## 5. CI đỏ đã sửa (ghi lại để không tái diễn)

| Vòng | Fail | Root cause |
|---|---|---|
| P6 | run `49400714508` shard 3: `project-field-table-security` × 1 (661/662 pass) | Test **của fork** `INSERT` cùng `(workspace_id, "limited")` 2 lần; upstream `0079` thêm unique index → 23505. Sửa: pha "allow" `UPDATE` row đã có |

## 6. Việc người dùng chạy (sau G4)

1. `git merge --no-ff 227bb5a7e` (hoặc merge PR #44 bằng merge commit) để AC-01 có lineage.
2. Production: đọc cursor, lùi cursor theo `runbook-production-deploy.md`, deploy image, verify
   8/8 object + `/api/plugins` 200.
3. Mobile: chưa test UI (AC-17 chỉ hứa typecheck).

## 7. Không chứng minh được local

- **DB maintenance của upstream**: không dựng được (không có dump) → không kiểm. Đã kiểm 2 DB
  còn lại (fresh, giả lập fork), đúng correction #5 của plan.
- **API unit suite** (2130 test) không chạy trong `fork-ci.yml`; P3 chạy local. CI chỉ chạy web
  unit + 4 shard integration.
- **Telegram / webhook thật**: không có credential, không test.
