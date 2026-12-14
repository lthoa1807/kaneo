# Gate G3: Implementation plan approval
Feature: sync-upstream-2026-12 | Prepared on 2026-12-14 | Version: 2

**Review:** `docs/feature-development/sync-upstream-2026-12/implementation-plan.md`
(kèm `requirement-spec.md` v1 đã duyệt ở G1)

**Summary:** 6 phase tuần tự: P1 artifact DB + locale, P2 packages/infra/mobile,
P3 API + tests + OpenAPI, P4 web, P5 test activity, P6 CI fixes + PR body. Mỗi phase
một commit thường, scope đã đăng ký với `wf`. Merge `--no-ff` và push/PR draft là việc
của người dùng sau G4. Gate vẫn là `fork-ci.yml` (check + 4 shard integration).

**Điều được chốt trong bản này:**
- **Migration**: upstream giữ `0079–0081` byte-for-byte; fork chuyển `0082–0084` với
  `when` mới `> 1797221392383`, idempotent; thêm **`0085` reconcile** sinh bằng
  `drizzle-kit generate --name` để chuỗi snapshot khớp `schema.ts` upstream. Verify:
  `db:generate` 2 lần (lần hai rỗng), `db:migrate` trên DB fresh + DB fork dump có
  bước lùi cursor, assert object.
- **Activity một nguồn**: xoá 7 subscriber theo upstream, giữ `currentUserId`/intake;
  P5 có test chứng minh đúng 1 activity row cho create/status/move/comment.
- **Test ngữ nghĩa**: mở rộng 3 test có sẵn ở P3 + 1 ở P4 + 1 test activity mới ở P5
  (không tạo 5 file mới).
- **Thứ tự phase**: `tests/**` đi với P3 vì test API import module API mới; P2 tự
  đứng được (packages/infra/mobile).
- **Verify đặt đúng chỗ**: AC-02 toàn bộ và AC-01 chỉ chốt ở S6/G4 sau khi merge;
  P2 chỉ kiểm path trong scope P2.
- **Giới hạn đã biết**: DB đã chạy maintenance 2.53 của upstream không dựng được
  local → ghi rõ "không kiểm local" ở G4. `ci.yml` (runner blacksmith) để backlog.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
