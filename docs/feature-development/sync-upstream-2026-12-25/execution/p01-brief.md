# P1 brief - Artifacts: i18n union + repo config + CI policy

### Objective
Gộp i18n 23 file (3 conflict ko-KR/tr-TR/uk-UA) và xử lý conflict `.github/workflows/ci.yml`
trước khi áp code, để mọi phase sau có copy đúng.

### Scope
`i18n/**`, `.github/**`, `AGENTS.md`, `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`,
`Dockerfile.kaneo`, `.dockerignore`, `.env.sample`, `charts/**`, `patches/**`,
`renovate.json`, `release.config.js`

### Tasks
- [ ] `i18n/en-US.json` là nguồn; nhận khoá upstream (`serverUrl*`, `workspacePlugins`,
      subtask/context menu, …) và giữ khoá fork (`intake`, `workspaceProjectFields`,
      christmas/effects).
- [ ] Resolve 3 conflict locale `ko-KR`/`tr-TR`/`uk-UA` theo **union**: nhận bản dịch
      upstream, giữ nguyên key fork (không revert về tiếng Anh).
- [ ] 20 locale còn lại: merge, kiểm tra `vi-VN` còn key fork.
- [ ] `.github/workflows/ci.yml`: giữ `main` + `paths-ignore` của fork (BR-04, không
      thêm `maintenance/*`); nhận các thay đổi workflow khác của upstream trong `.github/`
      nếu không đổi runner/chính sách fork.
- [ ] Metadata: nhận thay đổi upstream cho README/CHANGELOG/CONTRIBUTING/AGENTS.md
      (giữ mục WSL/AGENTS hiện có của fork), Dockerfile, charts, patches, renovate,
      release.config.js.

### Expected Files
`i18n/*.json`, `.github/**`, `AGENTS.md`, `README.md`, `CHANGELOG.md`,
`CONTRIBUTING.md`, `Dockerfile.kaneo`, `.dockerignore`, `.env.sample`, `charts/**`,
`patches/**`, `renovate.json`, `release.config.js`

### Acceptance Criteria
AC-04 (i18n), AC-09, AC-11 (`ci.yml` giữ chính sách fork)

### Test Requirements
- `pnpm i18n:check` pass.
- `grep -n "maintenance/" .github/workflows/ci.yml` rỗng;
  `grep -n "paths-ignore" .github/workflows/ci.yml` có.
- `grep -c "workspaceProjectFields\|intake" i18n/vi-VN.json` > 0;
  `ko-KR`/`tr-TR`/`uk-UA` chứa `serverUrlHint` + `workspacePlugins`.
- Không còn marker conflict: `grep -n '<<<<<<<\|>>>>>>>' i18n .github` rỗng.
