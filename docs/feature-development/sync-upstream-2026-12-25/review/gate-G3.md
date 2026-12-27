# Gate G3: Implementation plan approval
Feature: sync-upstream-2026-12-25 | Prepared on 2026-12-25 | Version: 1

**Review:** implementation-plan.md

**Summary:** Chia sync thành 5 phase tuần tự: P1 i18n union + repo config + CI policy
(giữ `main` + paths-ignore), P2 packages/plugins/scripts/mobile/docs/site + lockfile,
P3 API + tests + OpenAPI (resolve `create-task.ts`, `database.ts`), P4 web (resolve
`use-user-websocket.ts`, test custom-field filters), P5 CI fixes + PR body. Không có
migration DB trong đợt này. Mỗi phase có scope glob đã đăng ký với `wf`, test
requirements và rollback.

**Open points:** none.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
