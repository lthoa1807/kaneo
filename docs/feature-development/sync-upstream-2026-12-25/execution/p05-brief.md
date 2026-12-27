# P5 brief - CI fixes + PR body

### Objective
Đưa `fork-ci.yml` về xanh sau khi người dùng push branch và mở draft PR.

### Scope
`apps/**`, `packages/**`, `plugins/**`, `tests/**`, `i18n/**`, `.github/**`,
`scripts/**`

### Dependencies
P3, P4.

### Tasks
- [ ] Viết PR body (`/tmp/opencode/sync-upstream-2026-12-25-pr.md`): tóm tắt 168
      commit, 9 conflict, 3 conflict ngữ nghĩa, không đổi schema DB.
- [ ] Người dùng chạy `git push -u origin sync/upstream-2026-12-25` và
      `gh pr create --draft ... --body-file ...`.
- [ ] Đọc `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12-25 --limit 1`,
      `gh run view <id> --log-failed`.
- [ ] Sửa lỗi do merge làm rơi, tối đa 3 vòng fix; quá 3 vòng thì dừng báo user.
      Mỗi vòng fix bắt đầu **sau** `wf start`.

### Expected Files
Chỉ file gây lỗi CI + PR body trong `/tmp`.

### Acceptance Criteria
AC-12; AC-01/AC-02 toàn bộ chốt ở S6/G4 sau khi người dùng merge.

### Test Requirements
- `gh run view <id> --json jobs`: `check` + 4 shard `integration` success.
- Ghi run id vào `execution/p05.md`.

### Risk Assessment
- CI fork chỉ chạy `check` + `integration`; không có `docker-build`/`smoke` — không
  hứa gate đó (BR-04).
- Nếu lỗi do upstream code + fork data, quay lại phase tương ứng thay vì vá ở P5.

### Rollback / Migration
Không chạm DB; fix là commit riêng.

---
