# VPS: lùi cursor migration trước `db:migrate` (sync 2026-12)

Áp dụng **một lần**, cho DB đã cài từ fork **trước** bản sync `sync-upstream-2026-12`.
Bản cài mới không cần bước này.

## Vì sao

Drizzle quyết định áp migration bằng `when > max(created_at)` trong
`drizzle.__drizzle_migrations`, không theo số thứ tự file.

Sau sync:

| idx | migration | `when` |
|---|---|---|
| 79–81 | upstream: `0079_unique_workspace_roles`, `0080_reconcile_tangled_maintenance`, `0081_reconcile_253_maintenance` | `1796904338036` … `1797178246224` |
| 82–84 | fork (đổi số): `0082_rainy_stone_men`, `0083_naive_lockheed`, `0084_slippery_gravity` | `1797300000001` … `1797300000003` |
| 85 | `0085_reconcile_upstream_2026_12` | `1797300000004` |

DB cài từ fork cũ có cursor `1797221392383`, **lớn hơn** `when` của 79–81. Nếu
deploy mà không lùi cursor, ba migration upstream bị bỏ qua im lặng: thiếu unique
index `workspace_role_workspace_id_role_uidx`, cột `apikey.rate_limit_window_start`,
`label.workspace_label_id`, bảng `detached_github_issue`, cột
`task.completed_before_archive`. Không có lỗi nào trong log.

## Điều kiện trước khi làm

- Đã backup DB (Task 1 của `2026-11-30-update-kaneo-vps-existing.md`), dump đọc được.
- Đã ghi lại image ID đang chạy (điểm rollback).
- **Chưa** deploy image mới (API chạy `migrate()` lúc khởi động, nên cursor phải lùi
  xong trước khi container mới start).

## Bước 0: nạp tên DB

```bash
DB_USER=$(docker compose exec -T postgres printenv POSTGRES_USER)
DB_NAME=$(docker compose exec -T postgres printenv POSTGRES_DB)
printf 'user=%s db=%s\n' "$DB_USER" "$DB_NAME"
```

## Kiểm tra trạng thái hiện tại (chỉ đọc)

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
```

Kỳ vọng: `cursor = 1797221392383`.

Nếu `cursor <= 1796277790520` thì bước này đã làm trước đó — deploy bình thường.

## Bước một lần

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -v ON_ERROR_STOP=1 -c \
  'delete from drizzle.__drizzle_migrations where created_at >= 1796277790520;'
```

Sau đó deploy image mới; API chạy migration lúc khởi động.

## Verify sau deploy

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c "
select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;
select indexname from pg_indexes where tablename='workspace_role';
select column_name from information_schema.columns
  where table_name='apikey' and column_name='rate_limit_window_start';
select column_name from information_schema.columns
  where table_name='task' and column_name in ('completed_before_archive','intake_request_id');
select to_regclass('public.detached_github_issue') as detached_github_issue;
select to_regclass('public.intake_request') as intake_request,
       to_regclass('public.intake_activity') as intake_activity,
       to_regclass('public.project_custom_field_value') as project_custom_field_value,
       to_regclass('public.workspace_custom_field_definition') as workspace_custom_field_definition;
select column_name from information_schema.columns
  where table_name='workspace_custom_field_definition' and column_name in ('description','label');
select column_name from information_schema.columns
  where table_name='project' and column_name in ('intake_enabled','last_intake_request_number');
select count(*) as archive_trigger from pg_trigger where tgname='task_archive_completion_trigger';
"
```

Kỳ vọng:
- cursor = `1797300000004`, và có row `created_at` `1797300000001` … `1797300000004`.
- `workspace_role_workspace_id_role_uidx` tồn tại; `workspace_role_workspaceId_idx` đã bị drop.
- Có đủ cột/bảng ở các câu trên; mọi `to_regclass` trả về khác `NULL`.
- `archive_trigger = 1`: đây là object **duy nhất** mà `0085` không tái tạo (trigger +
  function `record_task_archive_completion` chỉ có trong `0081`). Nếu bằng `0`, bước lùi
  cursor đã bị bỏ: `completed_before_archive` sẽ không bao giờ được cập nhật mà không có
  lỗi nào trong log.

## Lưu ý dữ liệu

`0079` dedupe `workspace_role`: nếu DB có row trùng `(workspace_id, role)`, nó giữ
row có `updated_at` mới nhất và **xoá** các row còn lại (đúng ý upstream). Backup là
đường lùi duy nhất.

## Rollback

1. `docker compose up -d` lại image ID cũ.
2. Nếu schema đã bị migrate: restore dump đã backup. Không sửa tay bảng nghiệp vụ.
