# Gate G1: Requirements approval
Feature: sync-upstream-2026-12-25 | Prepared on 2026-12-25 | Version: 1

**Review:** requirement-spec.md

**Summary:** Sync `upstream/main@f1dd9c3cd` (168 commit, 372 file) vào fork `main@af582e7a8`
theo cùng quy trình như hai lần sync trước. Dry-run merge cho 9 file conflict:
3 conflict ngữ nghĩa (`create-task.ts`, `use-user-websocket.ts`,
`tests/api-integration/helpers/database.ts`), 3 locale (`ko-KR`, `tr-TR`, `uk-UA`),
`ci.yml`, `pnpm-lock.yaml`, 1 test comment; 41 file hai phía cùng sửa auto-merge.
Upstream đợt này không có migration drizzle mới. Fork chỉ thêm plugin effects +
christmas theme pack kể từ lần sync trước.

**Open points:** none — user chốt 2026-12-25: slug `sync-upstream-2026-12-25`; giữ CI của fork.

---

## Decision

**Approve this gate?**  Approve  /  Refuse

(Approve = proceed to the next stage. Refuse = tell the agent what to change.)
