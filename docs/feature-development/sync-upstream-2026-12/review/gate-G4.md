# Gate G4 — Final acceptance (sheet)

Feature: sync `upstream/main` → fork · Branch `sync/upstream-2026-12` ·
HEAD `43eb4f940f2575daebdb2e9b546e3adbaeeeafd4` (= remote) · PR #44 (draft)

Report đầy đủ: [final-acceptance-report.md](./final-acceptance-report.md)

## Bảng gate

| Mục | Bằng chứng | Trạng thái |
|---|---|---|
| Nội dung upstream đủ (28 commit / 27 non-merge, 644 path) | 6 phase đã commit; 0 path upstream bị bỏ sót; 55 path còn khác đã phân loại (9 conflict + 23 i18n union + openapi + .gitignore + 21 file fork) | PASS |
| 13 file conflict đã giải, không mất tính năng fork | AC-03: 0 deletion trên 10 nhóm path bảo vệ; AC-04: 0 marker conflict; `activity/index.ts` + 3 snapshot `0079–0081` byte-identical với upstream | PASS |
| `Fork CI` cả 5 job | run **`49407876007`** @ `43eb4f940`: `Lint, typecheck, build` + `API integration (1..4)` = **success** | PASS |
| AC-09 journal + migration upstream byte-identical | 86 entry, `idx` 0..85; `when` tăng 78→85; `0079/0080/0081` identical | PASS |
| AC-10/AC-11 DB fresh + DB giả lập fork | P1: fresh migrate exit 0 + unique index + cột mới; fork cursor `1797221392383` → lùi 3 row → migrate 86 row | PASS (P1) |
| AC-12 i18n | `i18n:check` trong job `check` | PASS |
| AC-13 openapi + routeTree | `openapi:check` trong job `check`; `openapi.json` trong diff; `routeTree.gen.ts` unchanged vs `a1e91cd78` | PASS |
| AC-16 activity một nguồn | `grep -c subscribeToEvent` = 0; P5 test có negative control (thêm 7 subscriber → fail); comment `workspaceId` | PASS |
| AC-17 mobile typecheck | `pnpm typecheck` trong job `check` gồm `apps/mobile` | PASS |
| **Lineage `upstream/main`** | Chưa merge. Trước G4: `merge-base --is-ancestor upstream/main HEAD` = false, không commit nào có parent `227bb5a7e`. `git log --merges upstream/main..HEAD` = 33 = merge cũ của `main`, không phải sync tạo | **chờ bạn merge** |
| **Migration production** | Runbook + 2 DB local đã kiểm; DB maintenance upstream **không dựng được local** | PASS (tài liệu + 2/3 DB) |
| **Mobile UI** | Không test UI (AC-17 chỉ hứa typecheck) | **KHÔNG TEST** |
| **Telegram / webhook thật** | Không có credential | **KHÔNG TEST** |
| PR | #44 draft, base `main` | PASS |

## Điều kiện trước khi tick APPROVE G4

1. **Lineage chỉ có sau khi bạn merge.** Tick G4 = chấp nhận merge bằng `--no-ff` (hoặc nút
   merge commit của PR) để AC-01 có parent thứ hai `227bb5a7e`, rồi agent kiểm lại bằng
   `git log --format=%P -1` / `merge-base --is-ancestor`.
2. **Migration production là việc sau merge**, chạy đúng `runbook-production-deploy.md`
   (cursor → deploy → verify 8/8 object + `/api/plugins` 200). Gate này chỉ xác nhận runbook và
   2/3 ma trận DB, không xác nhận DB maintenance của upstream (không có dump).
3. **Mobile UI và Telegram: chấp nhận rủi ro chưa test** — ngoài phần upstream sync, không đổi
   logic fork của hai phần này.

## Không hứa (theo plan)

- `fork-ci.yml` chỉ có `check` + 4 shard integration; không có docker-build/smoke/storage job.
- API unit suite không chạy trong CI (chỉ local ở P3).
