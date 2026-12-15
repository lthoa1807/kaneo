# P3 - Christmas effect pack and shipping: Git change report

Base SHA: 7595832fcb951a7ea006d35d99da71c75a1b25f7

## git status
```
 M Dockerfile.kaneo
 M apps/api/package.json
 M apps/docs/core/plugins/reference.mdx
 M docs/feature-development/plugin-theme-christmas/approvals.md
 M docs/feature-development/plugin-theme-christmas/feature-progress.md
 M docs/feature-development/plugin-theme-christmas/state.json
 M packages/plugin-loader/src/config/load-declared-plugins.test.ts
 M packages/plugin-loader/src/official/official-plugins.ts
 M packages/plugin-loader/src/official/select-official-plugins.test.ts
 M pnpm-lock.yaml
 M tests/api-integration/plugin-task-guard.test.ts
 M tests/api/plugin-host/load-configured-plugins.test.ts
 D tests/api/plugin-host/official-gantt.test.ts
?? docs/feature-development/plugin-theme-christmas/execution/p03.md
?? docs/feature-development/plugin-theme-christmas/review/p03-diff.md
?? docs/feature-development/plugin-theme-christmas/review/p03-ocr.json
?? plugins/christmas/
?? tests/api/plugin-host/official-plugins.test.ts
```

## git diff --stat 7595832fcb951a7ea006d35d99da71c75a1b25f7
```
 Dockerfile.kaneo                                   |   9 +-
 apps/api/package.json                              |   1 +
 apps/docs/core/plugins/reference.mdx               |  28 +++
 .../plugin-theme-christmas/approvals.md            |  12 +-
 .../plugin-theme-christmas/feature-progress.md     |  10 +-
 .../plugin-theme-christmas/state.json              | 267 +++++++++++----------
 .../src/config/load-declared-plugins.test.ts       |  16 +-
 .../plugin-loader/src/official/official-plugins.ts |   2 +
 .../src/official/select-official-plugins.test.ts   |   7 +-
 pnpm-lock.yaml                                     |  25 ++
 tests/api-integration/plugin-task-guard.test.ts    |   1 +
 .../plugin-host/load-configured-plugins.test.ts    |  36 ++-
 tests/api/plugin-host/official-gantt.test.ts       |  27 ---
 13 files changed, 270 insertions(+), 171 deletions(-)
```

## Files changed (excluding the feature docs directory)
- Dockerfile.kaneo
- apps/api/package.json
- apps/docs/core/plugins/reference.mdx
- packages/plugin-loader/src/config/load-declared-plugins.test.ts
- packages/plugin-loader/src/official/official-plugins.ts
- packages/plugin-loader/src/official/select-official-plugins.test.ts
- pnpm-lock.yaml
- tests/api-integration/plugin-task-guard.test.ts
- tests/api/plugin-host/load-configured-plugins.test.ts
- tests/api/plugin-host/official-gantt.test.ts
- plugins/christmas/package.json
- plugins/christmas/src/css.d.ts
- plugins/christmas/src/index.ts
- plugins/christmas/src/web.css
- plugins/christmas/src/web.test.ts
- plugins/christmas/src/web.tsx
- plugins/christmas/src/web/translations.ts
- plugins/christmas/tsconfig.json
- plugins/christmas/vite.config.ts
- plugins/christmas/vitest.config.ts
- tests/api/plugin-host/official-plugins.test.ts

## Out of expected scope
- packages/plugin-loader/src/config/load-declared-plugins.test.ts
- tests/api-integration/plugin-task-guard.test.ts
- tests/api/plugin-host/load-configured-plugins.test.ts
- tests/api/plugin-host/official-gantt.test.ts
- tests/api/plugin-host/official-plugins.test.ts

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
