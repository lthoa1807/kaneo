# P1 review — OCR delegate mode, round 1
Feature: sync-upstream-2026-11 | Date: 2026-12-03 | Phase: P1 (BLOCKED)

**Công cụ:** `ocr delegate preview` + `ocr delegate rule` (delegate mode, v1.14.4). Không
dùng `ocr review` native, không gọi provider ngoài, không code nào rời máy. Warning
`git 2.34.1 < 2.41` là vô hại ở delegate mode.

**Phạm vi:** 41 file reviewable / 54 tổng (+27687/−4687). Đã đọc toàn bộ 5 file TS trong
`apps/api/src/database/`, đối chiếu 4 snapshot bằng script, và chạy migrate thật trên
Postgres 18.

## Findings

### Blocker

| # | Vị trí | Chuyện gì | Sửa một dòng |
|---|---|---|---|
| B1 | `apps/api/src/database/schema.ts:21` | `import type { TangledOutcome } from "../plugins/tangled/outcome-types"` — module chưa tồn tại (thuộc P2 scope). API typecheck đỏ đúng 1 lỗi TS2307. | Mở rộng scope P1 thêm `apps/api/src/plugins/tangled/outcome-types.ts` (24 dòng, 0 import) hoặc defer typecheck sang P2. **Đã `wf block P1`**, chờ người dùng. |

### High

| # | Vị trí | Chuyện gì | Sửa một dòng |
|---|---|---|---|
| H1 | `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md:34,52,66` | Mọi lệnh dùng `psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"`. Docker compose chỉ *đọc* `.env` để interpolate, **không export** biến cho shell host. Trên VPS shell không có `POSTGRES_USER` → lệnh thành `psql -U "" -d ""`, fail hoặc rơi vào default user. Người vận hành sẽ tưởng DB hỏng. | Thay bằng giá trị thật, hoặc bọc `set -a; . ./.env; set +a` trước khối lệnh. |

### Medium

| # | Vị trí | Chuyện gì | Sửa một dòng |
|---|---|---|---|
| M1 | `apps/api/drizzle/0079_rainy_stone_men.sql:73-107` | 9 khối `DO $$ … duplicate_object` bọc FK. 8 khối nằm trên bảng do chính migration này `CREATE TABLE IF NOT EXISTS` (FK đã có từ 0074/0076/0077 cũ, hoặc bảng mới thì `ALTER` chạy một lần) → không bao giờ chạm nhánh exception. Chỉ khối trên `task` là cần: `task` có từ trước, `intake_request_id` là cột mới. | Xoá 8 khối, giữ 1 khối `task_intake_request_id_intake_request_id_fk`. Bớt 24 dòng, không đổi hành vi. |
| M2 | `apps/api/src/database/claim-request-lease.ts:21` | `result.rowCount === 1` — `rowCount` có thể là `null` với một số driver; ở node-postgres thì được set nên chạy đúng, nhưng phép so sánh coi `null` là "không claim được" thay vì lỗi. | `return (result.rowCount ?? 0) === 1;` — nhưng chỉ khi thấy driver trả null; hiện **không** phải defect. |
| M3 | `apps/api/src/database/with-request-lease.ts:158` | Release lỗi chỉ `console.error` và trả `false`; lease nằm lại tới hết hạn (2 phút). Tự lành nhờ gate `expires_at < now` lúc acquire. | Không cần sửa. Ghi nhận vì đây là đường im lặng duy nhất còn lại. |

## Đã chứng minh (không phải ý kiến)

| Bằng chứng | Lệnh | Kết quả |
|---|---|---|
| Snapshot union không mất gì | so `0077_snapshot` (fork cuối) + `0078_snapshot` (upstream cuối) với `0079_snapshot` | 0 cột mất, 0 bảng mất, +4 bảng đúng là của fork |
| Chuỗi snapshot nối đúng | `0079.prevId == 0078.id` | `7faaa9af…` khớp |
| Journal không trùng số | đếm 80 entry, `uniq -d` tag | sạch, `0079_rainy_stone_men` là entry cuối |
| **AC-08 đường hỏng** | dựng DB từ `main` (78 row, cursor `1795991540874`) rồi `drizzle-kit migrate` **không** reset cursor | `migrations applied successfully` nhưng **thiếu cả 5 bảng upstream** và `task.status_revision` — đúng failure mode im lặng ở spec §9.1 |
| **AC-08 đường sửa** | cùng DB, chạy `delete from drizzle.__drizzle_migrations where created_at > 1793798733016` rồi `migrate` | 80 row; đủ 9 bảng (`intake_*`, `*_custom_field_*`, `plugin_storage`, `workspace_plugin`, `label_deletion`, `tangled_*`) và 6 cột (`task.status_revision`, `task.intake_request_id`, `project.intake_enabled`, `project.last_intake_request_number`, `project.include_subtasks`, `job_lease.last_scheduled_at`) |
| **AC-09** | `db:generate` lần 2 và lần 3 | `No schema changes, nothing to migrate` |
| **AC-04** | `pnpm i18n:check` | 21 locale OK |
| Lint/format scoped | `vp check src/database` | 12 file đúng format, 0 warning |
| Không marker sót | `git grep '^<<<<<<<\|^>>>>>>>'` | rỗng |
| `routeTree.gen.ts` khớp routes | 77 file route / 77 import / 0 marker | no-op ở P1, regenerate ở P4–P5 |

## Ponytail review phần nội dung (spec + plan)

1. **Plan P1 over-specified 2 task** — `routeTree.gen.ts` regenerate là no-op (chưa có
   route nào đổi) và `git rm session-lock-budget.ts` không làm được trong scope P1 vì 2
   importer nằm ngoài. Cả hai đã ghi thành deviation, **không** sửa plan đã duyệt.
2. **M1 là dòng thừa đúng nghĩa ponytail**: 24 dòng bảo vệ một nhánh không tới được.
3. **Bước cursor là thứ duy nhất không được cắt** — đã chứng minh bằng test âm ở trên;
   nếu cắt, mất 5 bảng mà không có lỗi nào.

## Chưa kiểm chứng được

- Typecheck `apps/web` và job `check`/`integration` của `fork-ci.yml`: phải chạy trên CI,
  chưa có commit nào để push (phase BLOCKED, chưa được commit).
- `db:migrate` chạy qua đường API khởi động (`migrate()` trong `apps/api/src/index.ts`):
  mới test qua `drizzle-kit migrate`, cùng gate nhưng khác entrypoint.
