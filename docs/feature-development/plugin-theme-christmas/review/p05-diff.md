# P5 - Built-in default-off enablement: Git change report

Base SHA: d6e190f53c481b2281c25156b0f153fa6150956b

## git status
```
 M apps/api/src/plugin-host/config/load-configured-plugins.ts
 M apps/api/src/plugin-host/controllers/to-plugin-summary.ts
 M apps/api/src/plugin-host/data/workspace-plugin-write.test.ts
 M apps/api/src/plugin-host/data/workspace-plugin-write.ts
 M apps/api/src/plugin-host/enablement/resolve-enabled.ts
 M apps/api/src/plugin-host/loader/load-plugins.ts
 M apps/api/src/plugin-host/types.ts
 M apps/docs/core/plugins/index.mdx
 M docs/feature-development/plugin-theme-christmas/approvals.md
 M docs/feature-development/plugin-theme-christmas/feature-progress.md
 M docs/feature-development/plugin-theme-christmas/state.json
 M packages/plugin-loader/src/official/official-plugins.ts
 M tests/api-integration/plugin-task-guard.test.ts
 M tests/api/plugin-host/deliver-event.test.ts
 M tests/api/plugin-host/load-configured-plugins.test.ts
 M tests/api/plugin-host/load-plugins.test.ts
 M tests/api/plugin-host/official-gantt.test.ts
 M tests/api/plugin-host/plugin-assets.test.ts
 M tests/api/plugin-host/resolve-enabled.test.ts
 M tests/api/plugin-host/to-plugin-summary.test.ts
 M tests/api/plugin-host/update-workspace-plugin.test.ts
?? docs/feature-development/plugin-theme-christmas/execution/p05.md
?? docs/feature-development/plugin-theme-christmas/review/p05-diff.md
?? docs/feature-development/plugin-theme-christmas/review/p05-ocr.json
```

## git diff --stat d6e190f53c481b2281c25156b0f153fa6150956b
```
 .../plugin-host/config/load-configured-plugins.ts  |   9 +
 .../plugin-host/controllers/to-plugin-summary.ts   |   2 +-
 .../data/workspace-plugin-write.test.ts            |  11 +-
 .../src/plugin-host/data/workspace-plugin-write.ts |   2 +-
 .../src/plugin-host/enablement/resolve-enabled.ts  |   8 +-
 apps/api/src/plugin-host/loader/load-plugins.ts    |  11 +-
 apps/api/src/plugin-host/types.ts                  |   1 +
 apps/docs/core/plugins/index.mdx                   |   4 +-
 .../plugin-theme-christmas/approvals.md            |  12 +-
 .../plugin-theme-christmas/feature-progress.md     |  10 +-
 .../plugin-theme-christmas/state.json              | 267 +++++++++++----------
 .../plugin-loader/src/official/official-plugins.ts |   2 +
 tests/api-integration/plugin-task-guard.test.ts    |   1 +
 tests/api/plugin-host/deliver-event.test.ts        |   1 +
 .../plugin-host/load-configured-plugins.test.ts    |  12 +-
 tests/api/plugin-host/load-plugins.test.ts         |  44 ++++
 tests/api/plugin-host/official-gantt.test.ts       |   1 +
 tests/api/plugin-host/plugin-assets.test.ts        |   1 +
 tests/api/plugin-host/resolve-enabled.test.ts      |  23 +-
 tests/api/plugin-host/to-plugin-summary.test.ts    |  11 +-
 .../plugin-host/update-workspace-plugin.test.ts    |   1 +
 21 files changed, 277 insertions(+), 157 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/plugin-host/config/load-configured-plugins.ts
- apps/api/src/plugin-host/controllers/to-plugin-summary.ts
- apps/api/src/plugin-host/data/workspace-plugin-write.test.ts
- apps/api/src/plugin-host/data/workspace-plugin-write.ts
- apps/api/src/plugin-host/enablement/resolve-enabled.ts
- apps/api/src/plugin-host/loader/load-plugins.ts
- apps/api/src/plugin-host/types.ts
- apps/docs/core/plugins/index.mdx
- packages/plugin-loader/src/official/official-plugins.ts
- tests/api-integration/plugin-task-guard.test.ts
- tests/api/plugin-host/deliver-event.test.ts
- tests/api/plugin-host/load-configured-plugins.test.ts
- tests/api/plugin-host/load-plugins.test.ts
- tests/api/plugin-host/official-gantt.test.ts
- tests/api/plugin-host/plugin-assets.test.ts
- tests/api/plugin-host/resolve-enabled.test.ts
- tests/api/plugin-host/to-plugin-summary.test.ts
- tests/api/plugin-host/update-workspace-plugin.test.ts

## Out of expected scope
- tests/api-integration/plugin-task-guard.test.ts

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
