# Gate G1: Requirements approval
Feature: sync-upstream-2026-11 | Prepared on 2026-12-03 | Version: 1

**Review:** `docs/feature-development/sync-upstream-2026-11/requirement-spec.md`

**Summary:** Sync 171 commit của `usekaneo/kaneo` (127 non-merge) vào fork bằng
một merge commit thật trên `sync/upstream-2026-11`, resolve 38 file conflict, một
PR 5 commit theo lớp. Yêu cầu cứng: không mất tính năng nào của fork (intake
portal, dashboard, custom fields, Telegram intake), và 5 migration của upstream
phải thực sự chạy được trên VPS đang chạy. Gantt chuyển sang plugin của upstream,
URL `/gantt` và preference đã lưu giữ nguyên.

**Điều được chốt trong bản này:**
- BR-03: drizzle gate bằng `when > max(created_at)`, không theo số thứ tự — đây
  là lý do có bước SQL lùi cursor cho DB đã cài từ fork.
- BR-04: không sửa migration của upstream; phần của fork gói vào một migration
  mới sinh bằng `db:generate`, phải idempotent.
- FR-05: gantt theo plugin, không giữ component nội bộ.
- Profile `standard`: cần G1 và G4 vì đụng DB production, không cần S2 vì không
  có thiết kế UI mới.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
