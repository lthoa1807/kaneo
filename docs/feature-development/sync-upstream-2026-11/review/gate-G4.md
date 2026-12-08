# Gate G4 — Final acceptance (sheet)

Feature: sync `upstream/main` → fork · Branch `sync/upstream-2026-11` ·
HEAD `da518ce561d851c803839359512ae8357aba65fc` (= remote)
Report đầy đủ: [final-acceptance-report.md](./final-acceptance-report.md)

## Bảng gate

| Mục | Bằng chứng | Trạng thái |
|---|---|---|
| Nội dung upstream đủ (171 commit / 127 non-merge) | 9 phase đã commit; 1005 path upstream đổi đã đối chiếu | PASS |
| 38 file conflict đã giải, không mất tính năng fork | AC-01: 707 path còn khác = 38 conflict + dossier 0079 + fork docs/html/Dockerfile; 9 vùng thuần upstream = 0 | PASS |
| `Fork CI` cả 5 job | run `47246809293` trên `da518ce56`: `Lint, typecheck, build` + `API integration (1..4)` = **success** | PASS |
| Integration `attach-intake-task` | shard 1–4 success | PASS |
| AC-03 gantt rời union + migrate | `grep '"gantt"' apps/web/src/**/project-views.ts` = 0; `migrate-preferences.ts:5,13` | PASS |
| AC-04 i18n fork keys | en-US + vi-VN: `intake`×2, `workspaceProjectFields`×1; `i18n:check` trong job `check` | PASS |
| AC-10 openapi | 226 path, byte-identical; `apps/docs/openapi.json` trong diff | PASS |
| AC-11 routeTree | 0 marker conflict, 80 `fullPath`, 39 ref intake | PASS |
| AC-13 4 file untracked của fork | cả 4 còn trên đĩa | PASS |
| AC-14 runbook cursor | `runbook-cursor.md`: delete `created_at > 1793798733016`, kỳ vọng `cursor = 1793798733016` | PASS (tài liệu) |
| **Migration trên DB VPS thật** (5 bảng + `task.status_revision` + `job_lease.last_scheduled_at`) | bước 5.1 của report — **người dùng chạy** | **CHƯA CHẠY** |
| **e2e tay `/requests`** (guest portal + staff intake + Telegram) | bước 5.2 của report — **người dùng chạy** | **CHƯA CHẠY** |
| Lineage `git merge --no-ff upstream/main` | bước 5.3 — **người dùng chạy** sau G4 | **CHƯA CHẠY** |

## Điều kiện trước khi tick APPROVE G4

1. `bash` các lệnh ở report §5.1 trên VPS, dán lại output `\dt` + `\d task | grep status_revision`
   vào `notes:` của phiếu này (để có bằng chứng, không chỉ lời).
2. Chạy e2e theo `docs/feature-development/guest-request-tracking/review/e2e-runbook.md`, ghi
   pass/fail từng bước vào `notes:`.

## Không hứa (đã ghi trong plan)

- Không có e2e/smoke/docker-build/storage job trên fork → chỉ kiểm tay.
- `tsc`/`lint` local trên máy WSL này treo (`exit 124`) → gate nặng chỉ có CI.

---

- [ ] **APPROVE G4** | by: ________ | date: ____-__-__ <!-- gate:G4 -->
