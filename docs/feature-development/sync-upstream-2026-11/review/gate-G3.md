# Gate G3: Implementation plan approval
Feature: sync-upstream-2026-11 | Prepared on 2026-12-03 | Version: 1

**Review:** `docs/feature-development/sync-upstream-2026-11/implementation-plan.md`

**Summary:** Plan theo **O2** (đã chốt): không merge, áp nội dung upstream bằng 5
commit thường theo lớp (P1 artifacts + dossier DB → P2 API → P3 packages/plugin
system/infra → P4 web → P5 semantic + OpenAPI + gate). Người dùng chạy
`git merge --no-ff upstream/main` sau G4 để ghi lineage.

**Open points:** none. Ba điểm dưới đây là **call của tôi** trong plan, ghi để
kiểm lại khi đọc:

1. **Chỉ P5 hứa full `ci.yml` xanh.** P1–P4 là trạng thái trung gian, có thể chưa
   build trọn (P4 lấy `project-views.ts` của upstream trước khi P5 trả `intake`
   về union). Gate của P1–P4 là scoped, đúng giới hạn WSL ở `project-context.md`.
   Đây là đánh đổi cố hữu của O2 — nói ra thay vì hứa sai.
2. **Bước cursor cho VPS nằm ở 2 chỗ:** một bản tracked
   `docs/feature-development/sync-upstream-2026-11/runbook-cursor.md` (để review
   và CI thấy được), và chép cùng nội dung vào runbook VPS untracked. Lý do:
   runbook untracked thuộc `baseline_dirty`, `wf commit` chặn commit nó (EC-10),
   nên bản tracked là artifact kiểm chứng được.
3. **Scope P1–P5 không chồng lấn** ngoại trừ `routeTree.gen.ts` (P1 và P5 đều
   regenerate) và `openapi.json` (chỉ P5). Mỗi lần commit chỉ stage file của
   lớp đó nên `wf commit` scope-check vẫn có tác dụng.

**Thay đổi so với G1:** `requirement-spec.md` lên v2 — BR-07, FR-01, AC-01 sửa và
thêm AC-15, do chính quyết định O2 của bạn (quote: "thực hiện 2"). `wf record`
từ chối ghi lại item đã tick, nên lý do và quote nằm ở §11 change history của
spec, và G3 này phủ luôn thay đổi đó. Không có thay đổi nào khác trong spec.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)

Duyệt G3 **không** tự cho phép chạy phase nào. Sau khi duyệt, tôi sẽ hỏi tiếp:
"Start P1 now?" — mỗi phase cần một `P<n>.authorize.<k>` riêng.
