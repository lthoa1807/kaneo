# P2 review — OCR delegate mode, round 1

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P2

**Công cụ:** `ocr delegate preview --format json` + `ocr delegate rule --format json`
(delegate mode; không provider ngoài, không code rời máy).

**Phạm vi:** 150 file / 112 reviewable (+4575/−597), phần lớn là áp nguyên văn upstream
(145 file trong scope P2). Điểm rủi ro thật chỉ là 4 file có cả hai phía sửa
(`.gitignore`, `ci.yml` — 2 file còn lại thuộc `tests/**`, chuyển P3) và phần rename
patch `better-auth`.

## Findings

### Blocker / High

Không có.

### Medium

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| M1 | `.github/workflows/*.yml` (23 file) | Nhận bản upstream nên các workflow còn dùng runner `blacksmith-*` và nhánh `develop`. Fork không chạy được chúng; gate thật là `fork-ci.yml`. | Đúng phạm vi đã chốt ở plan (mục 9): **không sửa trong sync này**, ghi backlog. Không gate nào phụ thuộc các workflow đó. |
| M2 | `apps/docs/openapi.json` | Cố ý **không** áp bản upstream: file sinh từ route của API, mà route chỉ đồng bộ ở P3. | P3 task "pnpm openapi:check:fix" sinh lại; `openapi:check` đỏ từ giờ tới P3 là dự kiến. |
| M3 | `patches/**`, `deploy/**` | Hai path này không có trong scope P2 (`state.json`) nhưng bắt buộc phải áp: rename patch đi kèm bump `better-auth@1.7.29` (nếu thiếu, `pnpm install --frozen-lockfile` fail) và entrypoint graceful shutdown. | Người dùng đã chọn "thêm scope" (chat 2026-12-14). Nếu `state.json` chưa kịp sửa, `wf review` sẽ cảnh báo out-of-scope — đúng như báo cáo này. |

### Low

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| L1 | `pnpm install` output | "Agent skills awaiting approval: @tanstack/react-router, dotenv" — thông tin của pnpm 12, không phải lỗi. | Không xử lý. |
| L2 | 38 file mới | Phần lớn là `packages/cli`, `scripts/contribution-eligibility`, `apps/mobile`. Chưa typecheck/build local (theo yêu cầu "để CI"). | Job `check` của `fork-ci.yml` chạy typecheck + build. |

## Đã chứng minh (không phải ý kiến)

| Bằng chứng | Cách kiểm | Kết quả |
|---|---|---|
| Lockfile hợp lệ với workspace mới | `pnpm install --frozen-lockfile` | exit 0, "Lockfile is up to date", 3m58s |
| Lockfile không lệch bản upstream | `git diff upstream/main -- pnpm-lock.yaml` | rỗng |
| `package.json` (root/api/web) == upstream | `git diff --stat upstream/main -- ...` | rỗng |
| `pnpm-workspace.yaml` == upstream | `git diff upstream/main -- pnpm-workspace.yaml` | rỗng (fork không có override riêng bị mất) |
| Patch `better-auth@1.7.29` khớp hash upstream | `git hash-object` vs `git rev-parse upstream/main:...` | khớp |
| `deploy/kaneo-entrypoint.sh` khớp hash upstream | như trên | khớp |
| `ci.yml` = upstream + trigger của fork | `git diff upstream/main -- .github/workflows/ci.yml` | chỉ khác block `on.push` (`[main]` + `paths-ignore`) |
| `.gitignore` = upstream + block của fork | `git diff upstream/main -- .gitignore` | có `.kaneo-dev/` của upstream; block fork (ux-control, dogfood, runbook) còn nguyên |
| Không mất file fork sở hữu | `git diff --name-only upstream/main -- <scope>` | chỉ còn file upstream không có (`fork-ci.yml`, docs mdx, `permissions/src`, stack scripts) — chưa bị ghi đè |
| `permissions/src/**` không bị upstream đụng | `grep packages/permissions /tmp/opencode/up.txt` | upstream chỉ đổi `packages/permissions/package.json` (đã áp) |
| Unit test package bị cả hai phía sửa | `pnpm --filter @kaneo/permissions test` | 3 file / 25 test pass |
| Lint/format | `pnpm exec vp check` (repo-wide, ~10s) | sạch sau khi format `state.json` (chỉ whitespace, `JSON.stringify` cũ == mới) |
| Mobile còn script typecheck | `node -e require('./apps/mobile/package.json').scripts.typecheck` | `vp run check:types` |

## Kiểm tra để CI (không chạy local)

Typecheck (`apps/api`, `apps/web`, `apps/mobile`, `packages/*`), build (`apps/site`,
`apps/docs`, `apps/mobile`) và mọi workflow: theo quy tắc WSL, dồn cho job `check` của
`fork-ci.yml`. P2 không có bằng chứng typecheck local.

Kết luận: không có finding nào phải sửa trước review; M2/M3 chỉ là ghi nhận phạm vi.
