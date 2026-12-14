# Gate G1: Requirements approval
Feature: sync-upstream-2026-12 | Prepared on 2026-12-14 | Version: 1

**Review:** `docs/feature-development/sync-upstream-2026-12/requirement-spec.md`

**Summary:** Sync 28 commit mới của `upstream/main` (`227bb5a7e`, gồm
forward-port security/data-integrity từ maintenance 2.51–2.53) vào fork, resolve
13 file conflict trên `sync/upstream-2026-12`, một PR commit theo lớp, merge
`--no-ff` do người dùng bấm sau G4. Yêu cầu cứng: không mất tính năng nào của
fork (intake, dashboard, custom fields, instance admin, plugins, archive/restore),
và 3 migration upstream `0079–0081` phải thực sự chạy trên DB đã cài từ fork.
Kiểm chứng bằng Fork CI (`fork-ci.yml`: check + 4 shard integration) và migration
proof trên DB dựng lại từ `main`; UAT e2e người dùng chạy sau merge.

**Điều được chốt trong bản này:**
- BR-03/FR-09/FR-10: drizzle gate bằng `when > max(created_at)`. Upstream và fork
  cùng đánh số `0079–0081` nhưng timestamp khác nhau, nên phải xếp lại journal
  theo `when`, giữ nguyên file upstream, làm migration fork idempotent, và có
  bước lùi cursor một lần cho DB đang chạy.
- FR-15: upstream đã chuyển toàn bộ lịch sử task vào transaction và xoá 7
  subscriber activity; fork phải theo upstream để tránh activity trùng, nhưng
  giữ hành vi guest/actor và `intake_activity`.
- FR-06/FR-08/FR-07: 3 conflict ngữ nghĩa còn lại (`ws/index.ts`,
  `use-user-websocket.ts`, `delivery-copy.ts`) giữ **cả hai phía**, mỗi cái có
  regression test (BR-11).
- BR-05: CI của fork giữ nguyên (PR-only, runner GitHub-hosted, `main`-only);
  không adopt `develop`/`blacksmith` của upstream. `upstream/develop` ngoài phạm vi.
- BR-09/B-10: mobile merge code, chỉ gate build; G4 = CI + migration proof.
- Profile `standard`: G1, G3, G4; không S2 vì không có thiết kế UI mới.

**Open points:** none

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
