# Production: deploy bản `sync/upstream-2026-11`

Runbook cho VPS đang chạy image fork cũ. Viết từ lần deploy + test thật trên UAT
ngày 2026-12-08. Đọc hết một lượt trước khi chạy lệnh đầu tiên.

**Điều bắt buộc hiểu trước:** drizzle quyết định migration nào đã chạy bằng
`max(created_at)` trong `drizzle.__drizzle_migrations`, **không** bằng số thứ tự
file. DB cài từ fork cũ có cursor lớn hơn `when` của 5 migration upstream, nên
API sẽ log `✅ Database migrated successfully` mà **không** tạo bảng/cột nào —
im lặng, không lỗi. Phải lùi cursor **trước** khi container mới start.

UAT đã gặp đúng lỗi này (xem `dogfood-output/uat-upstream-20261208/report.md`,
Finding 1). Runbook này là bản đã bổ sung bước đó vào đúng chỗ.

**Thời gian:** 5–10 phút. **Gián đoạn:** từ bước 3 đến bước 6 (~2–5 phút).

---

## 0. Chuẩn bị (không sửa gì)

- [ ] Xác định thư mục compose + service:

```bash
c=$(docker ps --format '{{.ID}} {{.Image}}' | grep -i kaneo | grep -vi postgres | awk '{print $1}' | head -1)
docker inspect "$c" --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}'
docker inspect "$c" --format '{{index .Config.Labels "com.docker.compose.project.config_files"}}'
```

Ghi lại thư mục; mọi lệnh dưới chạy trong đó.

- [ ] Nạp tên DB (compose không export `.env` cho shell host):

```bash
cd <thư-mục-compose>
DB_USER=$(docker compose exec -T postgres printenv POSTGRES_USER)
DB_NAME=$(docker compose exec -T postgres printenv POSTGRES_DB)
printf 'user=%s db=%s\n' "$DB_USER" "$DB_NAME"
```

- [ ] Kiểm tra dung lượng: còn trống **≥ 3×** DB size (`df -h .` và
  `select pg_size_pretty(pg_database_size(current_database()))`).

- [ ] Xác định image đích. Sau khi merge vào `main`, workflow `Fork Images`
  build và push `sha-<12 ký tự>` + `latest`. **Pin theo `sha-`**, không dùng
  `latest`:

```sh
gh run list --workflow=fork-images.yml --branch main --limit 3
docker manifest inspect ghcr.io/lthoa1807/kaneo-fork:sha-<12> | grep -m1 digest
```

Ghi lại digest vào biên bản deploy.

---

## 1. Ghi lại trạng thái trước deploy

```bash
docker compose ps
docker compose images
docker inspect "$(docker compose ps -q kaneo)" --format '{{.Image}}'   # rollback point
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc \
  'select (select count(*) from workspace), (select count(*) from project), (select count(*) from task);'
```

Lưu output (counts + image ID) — dùng để so sánh ở bước 5.

**Phân loại lineage ngay tại đây:**

| Cursor | Nghĩa | Làm gì |
|---|---|---|
| `1793798733016` | DB đã được lùi cursor trước đó | bỏ qua |
| `1795991540874` | DB cài từ fork cũ, chưa sync | **bắt buộc** |
| `1796277790520` | đã lỡ deploy bản mới mà không lùi cursor | **bắt buộc** |
| không có bảng `drizzle.__drizzle_migrations` | DB mới, chưa cài | bỏ qua |

Kiểm tra nhanh vật thể thật sự có hay không (cursor có thể đúng mà schema vẫn
thiếu nếu ai đó sửa tay):

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc "
select 'plugin_storage', to_regclass('public.plugin_storage') is not null
union all select 'workspace_plugin', to_regclass('public.workspace_plugin') is not null
union all select 'label_deletion', to_regclass('public.label_deletion') is not null
union all select 'tangled_integration_state', to_regclass('public.tangled_integration_state') is not null
union all select 'tangled_task_ownership', to_regclass('public.tangled_task_ownership') is not null
union all select 'task.status_revision', exists(select 1 from information_schema.columns where table_name='task' and column_name='status_revision')
union all select 'job_lease.last_scheduled_at', exists(select 1 from information_schema.columns where table_name='job_lease' and column_name='last_scheduled_at');"
```

Tất cả `t` = đã có đủ, deploy bình thường. Có `f` = phải làm bước 3.

---

## 2. Backup (bắt buộc, không tắt app bằng `down`)

```bash
umask 077
backup_dir="backups/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$backup_dir"
docker compose stop kaneo                 # giữ container/volume, chỉ tắt writer
docker compose ps
docker compose images > "$backup_dir/images.txt"
docker compose config > "$backup_dir/compose.resolved.yml"
cp compose.yml .env "$backup_dir/"
cp compose.override.yml "$backup_dir/" 2>/dev/null || true
docker compose exec -T postgres sh -c \
  'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom' \
  > "$backup_dir/database.dump"
echo "exit=$?"
test -s "$backup_dir/database.dump" || echo "LỖI: dump rỗng — DỪNG"
docker compose exec -T postgres pg_restore --list < "$backup_dir/database.dump" \
  > "$backup_dir/database.contents"
wc -l < "$backup_dir/database.contents"   # phải > 0
```

Copy bản nén ra ngoài VPS (`rclone`/`scp`) và **xác nhận đã tới nơi** trước khi
đi tiếp. Chi tiết từng bước + giải thích: Task 1 của
`docs/superpowers/plans/2026-11-30-update-kaneo-vps-existing.md`.

> Dump này chụp cursor **cũ**. Đó là điều mong muốn: restore nó thì image cũ chạy
> lại được ngay.

---

## 3. Lùi cursor — trước khi container mới start

Chỉ làm khi bước 1 kết luận cần (hoặc có vật thể `f`). App đang `stop` từ bước 2,
nên không có ai ghi vào schema.

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select id, hash, created_at from drizzle.__drizzle_migrations where created_at > 1793798733016 order by created_at;'
```

Xem danh sách rồi mới xoá:

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -v ON_ERROR_STOP=1 -c \
  'delete from drizzle.__drizzle_migrations where created_at > 1793798733016;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
```

Kỳ vọng: `cursor = 1793798733016`. Số dòng còn lại phụ thuộc việc fork cũ đã
đánh số lệch bao nhiêu — **đừng dùng số dòng làm gate**, chỉ dùng cursor.

`1793798733016` là `when` của `0073_thick_talisman` — migration cuối mà fork cũ
và upstream cùng đã áp. Xoá các dòng sau mốc đó làm drizzle áp lại
`0074–0079`; `0079_rainy_stone_men` viết idempotent
(`CREATE TABLE IF NOT EXISTS`, `ADD COLUMN IF NOT EXISTS`, `DO $$ ... EXCEPTION
WHEN duplicate_object`) nên bảng/cột của fork còn trên DB không gây lỗi.

---

## 4. Deploy image

- [ ] Trỏ image trong `compose.override.yml` (giữ `compose.yml` nguyên):

```yaml
services:
  kaneo:
    image: ghcr.io/lthoa1807/kaneo-fork:sha-<12>
```

```bash
docker compose config | grep -A2 'kaneo:'
docker compose pull kaneo
docker compose up -d kaneo
```

- [ ] Theo dõi log tới khi healthy:

```bash
docker compose logs --tail=100 -f kaneo     # Ctrl-C khi thấy API is ready
for i in $(seq 1 48); do
  s=$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q kaneo)")
  [ "$s" = healthy ] && break
  sleep 5
done; echo "$s"
curl --fail --silent --show-error https://<domain>/api/health
```

Migration lần đầu có thể mất 30–90 s. `❌ Database migration failed!` → dừng,
sang bước 7 (Trường hợp A).

---

## 5. Xác minh — không tin dòng "migrated successfully"

UAT chứng minh dòng log đó vẫn in ra khi chẳng có gì được tạo. Kiểm vật thể thật:

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc "
select 'plugin_storage', to_regclass('public.plugin_storage') is not null
union all select 'workspace_plugin', to_regclass('public.workspace_plugin') is not null
union all select 'label_deletion', to_regclass('public.label_deletion') is not null
union all select 'tangled_integration_state', to_regclass('public.tangled_integration_state') is not null
union all select 'tangled_task_ownership', to_regclass('public.tangled_task_ownership') is not null
union all select 'task.status_revision', exists(select 1 from information_schema.columns where table_name='task' and column_name='status_revision')
union all select 'job_lease.last_scheduled_at', exists(select 1 from information_schema.columns where table_name='job_lease' and column_name='last_scheduled_at')
union all select 'trigger task_status_revision_trigger', exists(select 1 from pg_trigger where tgname='task_status_revision_trigger');"
```

**Gate:** 8/8 phải là `t` và `cursor = 1796277790520`. Đừng dùng `applied` làm
gate: trên UAT nó chỉ nhảy 79 → 80 dù 4 bảng + 2 cột được tạo, vì `0079` đã
chạy trước đó và các số hiệu cũ bị xoá. Thiếu bất kỳ dòng nào → bước 7 Trường hợp
A.

Kiểm plugin bằng browser (API cần auth nên curl từ host chỉ ra 401, không chứng
minh được gì): đăng nhập, mở **Settings → Workspace → Plugins** phải thấy Gantt
0.1.0; mở `/plugin/gantt/timeline` phải render timeline. UAT trước fix: trang
Plugins trắng và API `/api/plugins` trả 500.

```bash
# cron job: UAT fail mỗi phút trước fix
docker compose logs --since=10m kaneo 2>&1 | grep -c 'Cron job .* failed'    # phải 0
docker compose logs --since=10m kaneo 2>&1 | grep -c 'last_scheduled_at.*does not exist'  # phải 0
```

- [ ] Dữ liệu cũ còn nguyên (so với bước 1):

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc \
  'select (select count(*) from workspace), (select count(*) from project), (select count(*) from task);'
```

- [ ] **Đăng nhập bằng một tài khoản thật** (migration `0074` sửa bảng `account`:
  gộp credential row legacy, xoá row thừa). Trên UAT login hoạt động sau migration;
  trên production phải xác nhận trước khi báo xong. Thử cả một tài khoản admin và
  một member thường.

- [ ] Smoke 5 phút trên UI (đúng các đường UAT đã test):
  - Board: tạo 1 task, đổi status, reload → còn.
  - Intake staff (`/<ws>/<project>/intake`) mở được; Project settings có switch
    `Accept guest requests`.
  - Guest portal (`/<ws>/<project>/requests`): nếu project đã bật, guest gửi được
    request và staff triage được (Mark reviewed → Approve → Attach task →
    Start work → Mark delivered).
  - Custom fields: Settings → Project fields tạo 1 field, giá trị propagate sang
    danh sách project.
  - Gantt: `/gantt` redirect `/plugin/gantt/timeline`, không trắng trang.
  - Console browser: 0 error; Network: không 4xx/5xx ngoài dự kiến.

- [ ] Ghi lại biên bản: thời điểm, tag + digest trước/sau, cursor trước/sau,
  `applied` trước/sau, ai xác nhận smoke.

---

## 6. Sau deploy

- Giữ backup ≥ 2 tuần, bản nén ngoài VPS tới khi hài lòng.
- Không đổi `AUTH_SECRET`, `POSTGRES_PASSWORD`, `NOTIFICATION_SECRET_ENCRYPTION_KEY`.
- Theo dõi log 24 h:

```bash
docker compose logs --since=24h kaneo 2>&1 | grep -iE 'Cron job .* failed|migration failed|ERROR' | tail -20
```

---

## 7. Khi có sự cố

### Trường hợp A — container lên nhưng thiếu vật thể (lỗi UAT gặp)

Dấu hiệu: log sạch, `applied`/`cursor` không đổi hoặc thiếu bảng, `/api/plugins`
500, cron fail. **Không cần rollback image, không mất dữ liệu.** App mới chỉ chưa
có schema mới, chưa ai ghi được dữ liệu phụ thuộc nó.

```bash
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -v ON_ERROR_STOP=1 -c \
  'delete from drizzle.__drizzle_migrations where created_at > 1793798733016;'
docker compose restart kaneo
# rồi chạy lại toàn bộ bước 5
```

Đã làm đúng thế này trên UAT: 80 migration, đủ 5 bảng + `status_revision` +
`last_scheduled_at`, `/api/plugins` 200, cron sạch.

### Trường hợp B — migration lỗi hoặc schema hỏng, cần quay lại bản cũ

Chỉ khi bước 5 không thể sửa bằng Trường hợp A.

```bash
cd <thư-mục-compose>
backup_dir=backups/<thư-mục-đã-tạo>
docker compose stop kaneo
docker compose exec -T postgres dropdb -U "$DB_USER" "$DB_NAME"
docker compose exec -T postgres createdb -U "$DB_USER" "$DB_NAME"
docker compose exec -T postgres pg_restore -U "$DB_USER" -d "$DB_NAME" \
  --no-owner --no-privileges < "$backup_dir/database.dump"
sed -i 's#^    image: .*#    image: <image-cũ-từ-images.txt>#' compose.override.yml
docker compose up -d kaneo
docker compose ps
```

Mọi thay đổi sau thời điểm dump mất; người dùng có thể phải đăng nhập lại. Không
dùng `docker compose down -v`.

---

## Không làm

- Không sửa `compose.yml` tracked — chỉ `compose.override.yml`.
- Không `db:generate`, không sửa file migration.
- Không `down -v`, không đổi secret để "thử lại".
- Không deploy `:latest`; pin `sha-`.
- Không coi `Database migrated successfully` là bằng chứng.
- Không chạy bước 3 khi DB mới/cursor đã đúng — xoá nhầm sẽ replay 6 migration
  (idempotent nên vẫn an toàn, nhưng vô ích và làm nhiễu biên bản).
