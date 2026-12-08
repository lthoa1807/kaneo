# Gate G4 — Final acceptance (sheet)

Feature: sync `upstream/main` → fork · Branch `sync/upstream-2026-11` ·
HEAD `6547c6e22787` (= remote) · PR https://github.com/lthoa1807/kaneo/pull/27

Report đầy đủ: [final-acceptance-report.md](./final-acceptance-report.md)

## Bảng gate

| Mục | Bằng chứng | Trạng thái |
|---|---|---|
| Nội dung upstream đủ (171 commit / 127 non-merge) | 9 phase đã commit; 1005 path upstream đổi đã đối chiếu | PASS |
| 38 file conflict đã giải, không mất tính năng fork | AC-01: 707 path còn khác = 38 conflict + dossier 0079 + fork docs/html/Dockerfile; 9 vùng thuần upstream = 0 | PASS |
| `Fork CI` cả 5 job | PR #27 HEAD `6547c6e2`: run `47990549543` — `Lint, typecheck, build` + `API integration (1..4)` = **pass** | PASS |
| Integration `attach-intake-task` | shard 1–4 success | PASS |
| AC-03 gantt rời union + migrate | `grep '"gantt"' apps/web/src/**/project-views.ts` = 0; `migrate-preferences.ts:5,13` | PASS |
| AC-04 i18n fork keys | en-US + vi-VN: `intake`×2, `workspaceProjectFields`×1; `i18n:check` trong job `check` | PASS |
| AC-10 openapi | 226 path, byte-identical; `apps/docs/openapi.json` trong diff | PASS |
| AC-11 routeTree | 0 marker conflict, 80 `fullPath`, 39 ref intake | PASS |
| AC-13 4 file untracked của fork | cả 4 còn trên đĩa | PASS |
| AC-14 runbook cursor | `runbook-cursor.md` + `runbook-production-deploy.md`: delete `created_at > 1793798733016`, verify 8/8 vật thể | PASS (tài liệu) |
| **Migration trên DB cài từ fork** (5 bảng + `task.status_revision` + `job_lease.last_scheduled_at`) | UAT 2026-12-08, DB restore từ dump fork (cùng lineage): tái hiện đúng failure mode im lặng (cursor `1796277790520`, thiếu 5 bảng/2 cột, `/api/plugins` 500, 3 cron fail/phút); sau khi lùi cursor: `cursor=1796277790520`, 8/8 vật thể, `/api/plugins` 200, 0 cron error. `dogfood-output/uat-upstream-20261208/report.md` (Finding 1) | PASS (UAT) |
| **e2e portal + intake** | UAT: guest REQ-1 → triaged → approved → attach task `u1-77` → in progress → delivered → confirmed; realtime 2 chiều (guest thấy "Awaiting confirmation" không reload); guest mở board bị chặn UI + API 403; 0 console error; portal 375px không tràn ngang | PASS (UAT) |
| **Telegram outbound** | không có credential trên UAT | **KHÔNG TEST** |
| Lineage `upstream/main` | `6547c6e22` merge `-s ours`; `git diff 7bd6ede53 HEAD` rỗng; `merge-base --is-ancestor upstream/main HEAD` ok | PASS |
| PR | #27 draft, base `main`, `MERGEABLE` | PASS |

## Điều kiện trước khi tick APPROVE G4

1. **Migration: chấp nhận bằng chứng UAT thay VPS.** DB UAT restore đúng dump của fork nên
   cùng lineage với production, và đã chứng minh cả failure mode lẫn fix. VPS sẽ chạy đúng
   `runbook-production-deploy.md` sau merge, có gate 8/8 vật thể + cursor trước khi báo xong.
2. **e2e `/requests`: chạy trên UAT thay VPS.** Toàn bộ luồng guest/staff/attach/realtime pass;
   chi tiết trong report (bảng "Passed flows").
3. **Telegram: chấp nhận rủi ro chưa test** — không có credential trên UAT; không có thay đổi
   schema/logic Telegram riêng của fork ngoài phần upstream sync.

## Không hứa (đã ghi trong plan)

- Không có e2e/smoke/docker-build/storage job trên fork → chỉ kiểm tay.
- `tsc`/`lint` local trên máy WSL này treo (`exit 124`) → gate nặng chỉ có CI.

---

- [ ] **APPROVE G4** | by: ________ | date: ____-__-__ <!-- gate:G4 -->
