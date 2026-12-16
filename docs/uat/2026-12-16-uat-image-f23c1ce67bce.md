# UAT update — image `sha-f23c1ce67bce` (christmas effect pack), 2026-12-16

Chạy image mà GitHub Actions build từ `main` sau khi merge PR #45, trên stack UAT
có dữ liệu sẵn, để xác nhận pack trang trí hoạt động trong bản build thật (không
phải dev server) trước khi deploy production.

> Biên bản này là cho build **trước** commit bỏ garland 2 góc, khung viền và sửa
> chiều Santa/tuần lộc. Bản deploy phải là tag mới của nhánh fix và phải UAT lại
> theo `runbook-production-deploy.md` trước khi lên production.

## Môi trường

| | |
| --- | --- |
| Image | `ghcr.io/lthoa1807/kaneo-fork:sha-f23c1ce67bce` |
| Digest | `sha256:e76671e4ffa5744c836f577b790e8a33f36bd09f4a2dd18587387d4aac2692dd` |
| Commit | `f23c1ce67` (squash merge PR #45), Fork Images run `49718303017` success |
| Image trước | `ghcr.io/lthoa1807/kaneo-fork:sha-3eccbccd4209` (merge `sync/upstream-2026-12`) |
| App version | `2.50.0` (không đổi) |
| Compose project | `kaneo-uat`, cổng 5174, volume `kaneo-uat_postgres_data` |
| Dữ liệu | 1 workspace, 8 project, 602 task, 4 user, **86 migration** / cursor `1797300000004` — giữ nguyên, không seed lại |
| Stack | `./scripts/stack/up.sh uat ghcr.io/lthoa1807/kaneo-fork:sha-f23c1ce67bce` |
| Browser | `agent-browser`, session `uat-christmas`, login `uat1@example.test` (owner của workspace UAT) |

Thay đổi so với image trước: `effects` contribution (SDK + runtime), Preferences →
Effects, banner mùa, `defaultEnabled: false` cho built-in plugin, `@kaneo/christmas`.
**Không có migration mới** và **không có biến môi trường mới**: `git diff 3eccbccd4..f23c1ce67`
rỗng cho `apps/api/drizzle` và `.env.sample`.

Để đăng nhập được, password của `uat1..uat4@example.test` trong DB UAT
(gitignored, không phải prod) được đặt lại bằng bcrypt cost 10 — UAT DB only.

## Kết quả test

| Bước | Kết quả |
| --- | --- |
| Health | `/api/health` → `{"status":"ok"}`, container `healthy` |
| Pack nằm trong image | Log boot: `🧩 Loaded built-in plugin @kaneo/christmas 0.1.0 as "christmas"`; bundle web chứa `data-effects` (asset `layout-*.js`, `settings-*.js`) |
| Mặc định tắt | Settings → Plugins: region "Christmas" hiện với switch **Enable Christmas** = off; bảng `workspace_plugin` rỗng |
| Bật bằng UI (owner) | Click switch → bảng có row `christmas, enabled=t`; `<html data-effects="plugin:christmas:christmas">` xuất hiện ngay, không cần reload |
| Stylesheet của pack | Đúng 1 stylesheet khớp `christmas` được inject từ API |
| Trang trí — dashboard | `body::after` snow (`radial-gradient`), `body::before` garland 2 góc dưới, khung viền trên `[data-effects-slot="content"]`, 3 slot `workspace`/`header`/`content`, `data-effects-icon="workspace"` = 1; icon Santa ở `header::after`, sleigh ở `workspace::after` |
| Trang trí — Settings | Chỉ `header` + `content` (settings shell không có workspace row) — đúng thiết kế |
| `prefers-reduced-motion` | `set media reduced-motion` → `body::after` và `[data-effects-slot="workspace"]::after` = `display: none`; khung + garland **vẫn còn** (đúng "chỉ phần chuyển động dừng") |
| Preferences → Effects | 3 lựa chọn Follow workspace / On / Off + checkbox "Banner visible"; mặc định Follow workspace |
| Off là per-user | Chọn Off → `data-effects` mất ngay; điều hướng sang trang khác vẫn không có attribute dù 3 slot vẫn render (effects off ⇒ zero visual change). Chọn lại Follow workspace → attribute trở lại |
| Banner | Banner "Christmas is on" có nút Dismiss; bấm → biến mất, `data-effects` giữ nguyên |

Ảnh chụp (chỉ trên máy chạy UAT, không commit): `/tmp/opencode/uat-christmas-light.png`,
`-dark.png`, `-banner.png`, `-reduced.png`.

**Chưa test lần này** (đã test ở S4 trên dev): tắt plugin ở cấp workspace khi user
đang bật effects (chiều ngược lại của bước "bật"); upload/không S3; mobile; MCP.
Đổi theme khi effects bật: S4 đã kiểm 4 tổ hợp palette × light/dark.

## Lưu ý khi deploy production

Lệnh từng bước: `docs/feature-development/plugin-theme-christmas/runbook-production-deploy.md`.

1. **Pin theo SHA:** `ghcr.io/lthoa1807/kaneo-fork:sha-f23c1ce67bce`, không dùng `latest`.
2. **Không có migration, không có env mới** so với image sync `sha-3eccbccd4209`.
   Nếu prod **chưa** ở image sync đó thì deploy theo
   `docs/feature-development/sync-upstream-2026-12/runbook-production-deploy.md`
   trước (bước lùi cursor là bắt buộc), rồi mới lên image này.
3. **Pack mặc định TẮT** (`defaultEnabled: false`): deploy xong prod không đổi gì.
   Trang trí chỉ xuất hiện khi owner/admin bật Settings → Plugins → Christmas.
   Tắt lại cũng là thao tác UI, không cần deploy.
4. **Per-user là localStorage:** bật plugin rồi, user mặc định ở "Follow workspace";
   ai chọn Off thì giữ Off qua reload. Không có cấu hình server nào khác.
5. **Rollback = đổi image**, DB không bị chạm: quay lại image trước là đủ, không
   cần restore dump. Tắt khẩn cấp mà không deploy: tắt switch của plugin.
