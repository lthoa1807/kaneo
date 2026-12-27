# Gate G4: Final acceptance
Feature: sync-upstream-2026-12-25 | Prepared on 2026-12-27 | Version: 1

**Review:** `review/final-acceptance-report.md` (evidence) + `review/backlog-next-round.md`
(pending findings, risks, next-round suggestions).

**Summary:** Sync `upstream/main` (`f1dd9c3cd`, 168 commit / 139 non-merge, 372 path) đã
vào đủ qua P1–P5; 3 path upstream giữ base fork theo BR-04 (release/helm/test policy), 9
conflict + 3 semantic conflict resolve và ghi rõ; không xoá file vùng fork, không marker
conflict, không migration DB mới. `Fork CI` run `52048092418` @ `891297a97`: `Lint,
typecheck, build` + 4 shard `API integration` đều success; PR run `52047526336` cùng head
cũng success.

**Open points:** AC-01 lineage `f1dd9c3cd` chỉ xác nhận sau khi bạn merge bằng merge commit;
AC-11 lệnh literal khác ý nghĩa do fork migrations `0082–0085` có sẵn trên `main`; PR #48
body cần cập nhật từ `/tmp/opencode/sync-upstream-2026-12-25-pr.md`; UAT thật chạy sau merge
(BR-09); GitHub Actions fork-level có thể bị disable lại (đã bật lại).

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = ghi nhận final acceptance, commit docs G4 và feature COMPLETED; merge/UAT vẫn là
bước người dùng làm sau gate theo `final-acceptance-report.md`.)
