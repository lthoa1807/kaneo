# Production deploy — image của pack christmas

Lệnh cụ thể để đưa image đã test trên UAT lên VPS đang chạy Kaneo. Chạy **tuần tự**
trong thư mục compose, mỗi khối một shell. Đọc hết trước khi chạy lệnh đầu tiên.

- Image đích: `ghcr.io/lthoa1807/kaneo-fork:$TAG` — `TAG` là tag của lần build
  `fork-images` cho commit cần deploy (đặt ở bước 2).
- Digest: đọc bằng `docker buildx imagetools inspect ghcr.io/lthoa1807/kaneo-fork:$TAG`
  và so với digest đã ghi ở UAT; đừng chép digest cũ trong tài liệu này.
- Nội dung: `effects` contribution + Preferences → Effects + banner mùa +
  `@kaneo/christmas` (built-in, **mặc định tắt**).
- **Không có migration mới, không có biến môi trường mới.** Rollback chỉ đổi image.
- Điều kiện tiên quyết: prod **đã** ở image `sha-3eccbccd4209` (merge
  `sync/upstream-2026-12`, cursor `1797300000004`, 86 migration). Nếu chưa, deploy
  `docs/feature-development/sync-upstream-2026-12/runbook-production-deploy.md`
  trước — bước lùi cursor là bắt buộc, bỏ qua sẽ làm mất migration 0079–0081.
- Downtime: ~1–2 phút (recreate container `kaneo`, Postgres giữ nguyên).
- Bằng chứng UAT: `docs/uat/2026-12-16-uat-image-f23c1ce67bce.md` là biên bản cho
  build **trước** bản sửa garland/khung/toggle; UAT lại tag mới trước khi deploy.

---

## 0. Trước khi làm (chỉ đọc)

### 0.1 Vào thư mục compose

```sh
cd /opt/kaneo
pwd && ls -la
```

Kiểm đúng chỗ (output lạ thì dừng):

```sh
c=$(docker ps --format '{{.ID}} {{.Image}}' | grep -i kaneo | grep -vi postgres | awk '{print $1}' | head -1)
docker inspect "$c" --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}'
```

### 0.2 Nạp tên DB

```sh
DB_USER=$(docker compose exec -T postgres printenv POSTGRES_USER)
DB_NAME=$(docker compose exec -T postgres printenv POSTGRES_DB)
printf 'user=%s db=%s\n' "$DB_USER" "$DB_NAME"
docker compose ps
```

Hai biến chỉ sống trong shell hiện tại; mở terminal mới thì chạy lại khối này.

### 0.3 Ghi trạng thái trước deploy

```sh
docker compose images
docker inspect "$(docker compose ps -q kaneo)" --format '{{.Image}}'   # rollback point
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc \
  'select (select count(*) from workspace), (select count(*) from project), (select count(*) from task);'
```

Kỳ vọng: `applied = 86`, `cursor = 1797300000004`. Khác → **dừng**, xem điều kiện
tiên quyết ở đầu file. Lưu lại image ID cũ và counts.

### 0.4 Dung lượng

```sh
df -h .
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc \
  'select pg_size_pretty(pg_database_size(current_database()));'
```

Cần trống ≥ 3× DB size.

### 0.5 Xem compose pin image kiểu gì

```sh
grep -n "image:" compose.yml
grep -n "KANEO_IMAGE" .env 2>/dev/null
cat compose.override.yml 2>/dev/null
```

Có `KANEO_IMAGE_TAG` trong `.env` → bước 2 sửa `.env`. Image hard-code → bước 2 sửa
`compose.override.yml`.

### 0.6 Đăng nhập GHCR (bỏ qua nếu package public)

```sh
docker login ghcr.io -u lthoa1807
# dán PAT có read:packages khi được hỏi; không gõ PAT vào dòng lệnh
```

---

## 1. Backup (bắt buộc)

Dù lần này không có migration, backup vẫn là điểm lùi duy nhất nếu `.env`/volume bị
đụng nhầm.

```sh
umask 077
backup_dir="backups/$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$backup_dir"
echo "$backup_dir"

docker compose images > "$backup_dir/images.txt"
docker inspect "$(docker compose ps -q kaneo)" --format '{{.Image}}' > "$backup_dir/container-image-id.txt"
docker compose config > "$backup_dir/compose.resolved.yml"
cp compose.yml "$backup_dir/"
cp compose.override.yml "$backup_dir/" 2>/dev/null || true
cp .env "$backup_dir/"

docker compose exec -T postgres \
  sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom' \
  > "$backup_dir/database.dump"
test -s "$backup_dir/database.dump" || echo "LỖI: dump rỗng"
ls -l "$backup_dir"
```

Copy ra ngoài VPS:

```sh
tar -czf "$backup_dir.tar.gz" "$backup_dir"
rclone copy "$backup_dir.tar.gz" remote:kaneo-backups/
```

---

## 2. Trỏ image mới

Đặt tag của build cần deploy một lần trong shell đang dùng (tag lấy từ lần chạy
`fork-images` của commit đó):

```sh
TAG=sha-<12>
```

Chọn **một** trong hai nhánh theo bước 0.5.

### 2.a Compose đọc `KANEO_IMAGE_TAG` từ `.env`

```sh
cp .env ".env.bak-$(date -u +%Y%m%dT%H%M%SZ)"
sed -i "s#^KANEO_IMAGE_TAG=.*#KANEO_IMAGE_TAG=$TAG#" .env
grep -n 'KANEO_IMAGE_TAG' .env
```

### 2.b Image hard-code → dùng `compose.override.yml`

```sh
{
  echo "# Deploy image: pin theo SHA, xem runbook plugin-theme-christmas"
  echo "services:"
  echo "  kaneo:"
  echo "    image: ghcr.io/lthoa1807/kaneo-fork:$TAG"
  echo "    pull_policy: always"
} > compose.override.yml
```

Nếu override đã có sẵn từ lần trước, chỉ sửa dòng `image:` thay vì ghi đè file.

### 2.c Xác nhận và pull

```sh
docker compose config | grep -A3 'kaneo:'
docker compose pull kaneo
```

Kỳ vọng: `image: ghcr.io/lthoa1807/kaneo-fork:$TAG`. Chỉ pull `kaneo`,
không pull `postgres`.

---

## 3. Khởi động và xác minh

```sh
docker compose up -d kaneo
docker compose logs -f --tail=200 kaneo
```

Log kỳ vọng: `🔄 Migrating database...` → `✅ Database migrated successfully!` →
`API is ready` → nginx. Log phải có `🧩 Loaded built-in plugin @kaneo/christmas 0.1.0`
— thiếu dòng này là image sai hoặc bundle plugin lỗi.

```sh
for i in $(seq 1 24); do
  s=$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q kaneo)")
  [ "$s" = healthy ] && break
  sleep 5
done
echo "$s"
curl --fail --silent --show-error https://<domain>/api/health
# chưa có domain/TLS: curl --fail --silent http://127.0.0.1:5173/api/health
```

Xác nhận schema và dữ liệu **không** đổi:

```sh
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -c \
  'select count(*) as applied, max(created_at) as cursor from drizzle.__drizzle_migrations;'
docker compose exec -T postgres psql -U "$DB_USER" -d "$DB_NAME" -tAc \
  'select (select count(*) from workspace), (select count(*) from project), (select count(*) from task);'
```

Kỳ vọng: `applied = 86`, `cursor = 1797300000004`, counts khớp bước 0.3.

---

## 4. Bật pack (sau deploy, không cần deploy lại)

Mặc định `@kaneo/christmas` **tắt**, nên bước này là thứ duy nhất làm prod thay đổi
giao diện. Chỉ owner/admin của workspace làm được.

1. Đăng nhập → Settings → Plugins → region **Christmas** → bật **Enable Christmas**.
2. Mở một project: thấy tuyết, icon Santa cạnh tên workspace (sidebar), xe trượt tuyết
   chạy qua hàng workspace, banner "Christmas is on". Không có garland 2 góc dưới,
   không có khung viền quanh vùng nội dung, và **không có icon nào trong header/trên
   nút Create Project** (đã bỏ sau UAT).
3. Preferences → Effects: **Follow workspace** (mặc định) / On / Off + "Banner visible".
   Chọn Off → mọi trang trí biến mất, kể cả sau reload.
4. Máy bật "giảm chuyển động" (OS-level) → tuyết và xe trượt tuyết biến mất,
   icon Santa tĩnh vẫn còn.

Tắt ngay mà không deploy: cùng switch đó, off. Không có thay đổi schema, không có
biến môi trường, không cần restart.

---

## 5. Rollback

### 5.a App lỗi (image mới không dùng được)

Không đụng DB — chỉ trả image về bản cũ đã ghi ở bước 0.3:

```sh
# 2.a: sửa lại KANEO_IMAGE_TAG trong .env
# 2.b: sửa lại dòng image: trong compose.override.yml
docker compose config | grep -A3 'kaneo:'
docker compose up -d kaneo
docker compose ps
curl --fail --silent http://127.0.0.1:5173/api/health
```

### 5.b Giao diện mùa gây vấn đề

Không cần rollback image: tắt switch **Enable Christmas**. User đã chọn Off vẫn ở Off;
user khác về trạng thái bình thường ngay.

### 5.c DB hỏng (chỉ khi bị đụng nhầm, không phải do deploy này)

Giữ nguyên `AUTH_SECRET` và `POSTGRES_PASSWORD`, không `docker compose down -v`:

```sh
backup_dir=backups/<thư-mục-backup-ở-bước-1>   # shell mới thì phải set lại
docker compose stop kaneo
docker compose exec -T postgres dropdb -U "$DB_USER" "$DB_NAME"
docker compose exec -T postgres createdb -U "$DB_USER" "$DB_NAME"
docker compose exec -T postgres pg_restore -U "$DB_USER" -d "$DB_NAME" --no-owner --no-privileges \
  < "$backup_dir/database.dump"
docker compose up -d kaneo
```

---

## Ghi chú vận hành

- **Pin theo SHA**, không `latest`: cùng tag với UAT, đúng cái đã test.
- **Không đổi `POSTGRES_PASSWORD`** của volume đã init; không `down -v` trên prod.
- **Postgres không restart** trong lần deploy này.
- Giữ backup + bản nén ngoài VPS tối thiểu 2 tuần.
- Nếu sau này có pack thứ hai, `data-effects` chỉ nhận một pack: hai pack bật cùng
  lúc thì pack load trước thắng, không trộn.
