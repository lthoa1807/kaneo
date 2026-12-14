# P1 review — OCR delegate mode, round 1

Feature: sync-upstream-2026-12 | Date: 2026-12-14 | Phase: P1

**Công cụ:** `ocr delegate preview --format json` + `ocr delegate rule --format json`
(delegate mode; không provider ngoài, không code rời máy). Warning
`git 2.34.1 < 2.41` vô hại ở delegate mode.

**Phạm vi:** 55 file / 44 reviewable. Đã đọc toàn bộ 4 file TS trong
`apps/api/src/database/`, script kiểm 8 snapshot, và chạy migrate thật trên Postgres 16
(2 DB dựng riêng trong `kaneo-dev-pg`).

## Findings

### Blocker / High

Không có.

### Medium

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| M1 | `i18n/da-DK.json` | `i18n:check:fix` điền **372 key riêng của fork** (intake, palette, project fields…) bằng tiếng Anh trong locale Đan Mạch. Người dùng da-DK thấy câu tiếng Anh. | Chấp nhận: đây là hành vi chuẩn của `i18n:check:fix` (fallback en-US) và không có bản dịch nào khác. Theo dõi ở backlog dịch thuật, không chặn merge. |
| M2 | Kịch bản B (DB fork) | Không có dump production; DB fork được dựng lại bằng chính chuỗi migration của `main` (82 row, cursor `1797221392383` — khớp đúng giá trị spec). | Đủ để chứng minh AC-11 (điều kiện là cursor, không phải nguồn dump). Runbook vẫn yêu cầu backup thật trước khi chạy trên VPS. |
| M3 | `meta/0082_snapshot.json`, `_journal.json` | `prevId` của snapshot 0082 và `when` của 82–85 được sửa tay (drizzle không có lệnh renumber). Nếu upstream đánh số lại lần nữa, phải làm lại thủ công. | Đã ghi trong `implementation-plan.md` P1 task 3; `db:generate` hai lần là bằng chứng chain hợp lệ. |

### Low

| # | Vị trí | Chuyện gì | Xử lý |
|---|---|---|---|
| L1 | `_journal.json` idx 6, 25–26, 43 | Journal **có sẵn** `when` không tăng dần ở các idx cũ và thiếu snapshot ở một số idx (lịch sử upstream squash). | Không phải do phase này; range 78–85 sạch và đã kiểm riêng. Không sửa (ngoài phạm vi, rủi ro cao). |
| L2 | `0085_reconcile_upstream_2026_12.sql` | Lặp lại 5 thay đổi mà upstream 0079–0081 đã làm, có chủ đích (pattern reconcile của upstream 0080/0081) để chuỗi snapshot khớp `schema.ts`. Trên DB đã chạy upstream 79–81 nó là no-op. | Giữ. Đã kiểm: mọi câu có `IF NOT EXISTS`/`duplicate_object` guard. |

## Đã chứng minh (không phải ý kiến)

| Bằng chứng | Cách kiểm | Kết quả |
|---|---|---|
| Journal 78–85 liên tục, `when` tăng | script đọc `_journal.json` | 78→85 liền, `when` `1795887239165` … `1797300000004` tăng đều |
| Chuỗi snapshot nối tuyến tính | so `prevId` 8 snapshot 78–85 | khớp từng cặp, 0082.prevId = `b0eba343…` (upstream 0081) |
| 3 migration upstream byte-identical | `git hash-object` vs `upstream/main` | 0079/0080/0081 khớp hash |
| 0082 không đổi nội dung khi đổi số | hash vs `main:0079_rainy_stone_men.sql` | khớp hash |
| `db:generate` sinh đúng reconcile | lần 1 (có `--name`) | `0085` chứa đúng 5 delta: detached_github_issue, rate_limit_window_start, workspace_label_id, completed_before_archive, unique index workspace_role |
| Snapshot khớp schema | lần 2 | `No schema changes, nothing to migrate` |
| DB fresh migrate | `kaneo_p1_fresh` (rỗng) | 86 row, cursor `1797300000004`, đủ object (unique idx, 5 cột/bảng, 4 bảng fork, trigger archive) |
| DB fork + cursor | `kaneo_p1_fork` (82 row, cursor `1797221392383`) → `delete ... >= 1796277790520` (3 row) → migrate | 86 row, cursor `1797300000004`, đủ object; migrate lần 2 không đổi gì (idempotent) |
| i18n union | `pnpm i18n:check` + `pnpm i18n:schema` | `All locale files are in sync with en-US`; `schema.json` regenerate (173 dòng thêm) |
| Lint | `pnpm exec vp check` 5 file TS đổi | 0 warning, 0 lỗi format |

## Kiểm tra để CI (không chạy local)

`pnpm --filter @kaneo/api typecheck` và unit test API: theo quy tắc máy WSL, chuyển sang
job `check` của `fork-ci.yml`. Không có bằng chứng typecheck local cho P1.

Kết luận: không có finding nào cần sửa trước review.

## Round 2 (sau `P1.review.1.changes`)

**Finding đã sửa:** `runbook-production-deploy.md` không kiểm object duy nhất mà `0085`
không tái tạo. `0085` phủ 4/5 delta upstream nhưng **không** tạo trigger
`task_archive_completion_trigger` (chỉ có trong `0081`); nếu bỏ bước lùi cursor, DB vẫn
migrate xanh và `completed_before_archive` không bao giờ được cập nhật — mất dữ liệu im
lặng.

Đã thêm vào block verify: `select count(*) as archive_trigger from pg_trigger where
tgname='task_archive_completion_trigger';` (kỳ vọng `1`) + giải thích vì sao.

Không đổi code, không đổi SQL, không cần chạy lại migrate:
`select count(*) from pg_trigger where tgname='task_archive_completion_trigger'` đã trả
`1` trên DB fresh ở round 1 (cùng DB đã drop sau test).
