# VPS: lùi cursor migration trước `db:migrate`

Áp dụng **một lần**, cho DB đã cài từ fork **trước** bản sync `sync-upstream-2026-11`.
Bản cài mới không cần bước này.

## Vì sao

Drizzle không xét số thứ tự file khi quyết định áp migration. Nó đọc
`max(created_at)` trong `drizzle.__drizzle_migrations` rồi chỉ áp entry có
`when > created_at` (`drizzle-orm@0.45.4`, `pg-core/dialect.cjs:59-70`).

Trước bản sync, fork có 4 migration local đánh số 0074–0077 nhưng timestamp của
0077 (`1795991540874`) **muộn hơn** cả 5 migration của upstream
(`1795806906994` … `1795887239165`). DB đã chạy fork cũ vì thế có cursor
`1795991540874`, và sau khi deploy bản mới **cả 5 migration của upstream sẽ bị bỏ
qua im lặng**: không có `plugin_storage`, `workspace_plugin`, `label_deletion`,
`tangled_integration_state`, `tangled_task_ownership`, không có
`task.status_revision` và `job_lease.last_scheduled_at`. Không lỗi nào trong log.

## Điều kiện trước khi làm

- Đã backup xong theo `2026-11-30-update-kaneo-vps-existing.md` (Task 1), gồm
  `database.dump` đọc được.
- Đã ghi lại image ID đang chạy (rollback point).
- **Chưa** deploy image mới (API tự chạy `migrate()` lúc khởi động — cursor phải
  lùi xong trước khi container mới start).

## Bước 0: nạp tên DB (mọi lệnh dưới dùng `$DB_USER` / `$DB_NAME`)

Docker compose chỉ *đọc* `.env` để interpolate, **không export** biến cho shell
host. Nên đọc tên DB từ chính container — shell host không cần `POSTGRES_*`:

```bash
DB_USER=$(docker compose exec -T postgres printenv POSTGRES_USER)
DB_NAME=$(docker compose exec -T postgres printenv POSTGRES_DB)
printf 'user=%s db=%s\n' "$DB_USER" "$DB_NAME"
```

Hai biến chỉ sống trong shell hiện tại — mở terminal mới thì chạy lại khối này.

## Kiểm tra trạng thái hiện tại (chỉ đọc)

Chạy trong thư mục compose trên VPS:

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
```

Kỳ vọng với DB fork cũ: `cursor = 1795991540874`.

Nếu `cursor` đã **≤ 1793798733016** thì bước này đã được làm trước đó — bỏ qua
phần dưới, deploy bình thường.

## Bước một lần

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -v ON_ERROR_STOP=1 -c \
  'delete from drizzle.__drizzle_migrations where created_at > 1793798733016;'
```

`1793798733016` là `when` của `0073_thick_talisman` — mốc cuối mà cả hai phía
đều đã áp. Xoá các dòng sau mốc đó khiến drizzle áp lại 0074–0078 của upstream
(lần đầu, không cần idempotent) và `0079_rainy_stone_men` của fork (đã viết
idempotent nên an toàn dù bảng/cột đã tồn tại).

Kiểm lại ngay:

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
```

Kỳ vọng: `cursor = 1793798733016`.

## Sau khi deploy image mới

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) from drizzle.__drizzle_migrations;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  '\dt plugin_storage' -c '\dt workspace_plugin' -c '\dt label_deletion' \
  -c '\dt tangled_integration_state' -c '\dt tangled_task_ownership'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  '\d task' | grep status_revision
```

Cả năm `\dt` phải tìm thấy bảng, và `task.status_revision` phải có. Thiếu một cái
nghĩa là cursor chưa lùi đúng — rollback về image cũ trước khi có người dùng ghi
dữ liệu mới.

## Nếu quên bước này

Deploy vẫn chạy, request vẫn trả lời, nhưng plugin/Tangled/label deletion sẽ hỏng
dần khi có người dùng chúng. Chữa bằng cách: lùi cursor như trên rồi **restart**
container API để `migrate()` chạy lại. Không cần rollback image.
