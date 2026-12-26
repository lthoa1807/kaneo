# P2 - Packages, plugins, scripts, mobile, docs, site + lockfile: Git change report

Base SHA: 9764848be0cc67edc4f0f299f92e1262f35cce83

## git status
```
 M apps/api/package.json
 M apps/docs/core/installation/docker-compose.mdx
 M apps/docs/core/installation/drim.mdx
 M apps/docs/core/installation/environment-variables.mdx
 M apps/docs/core/installation/object-storage-and-image-uploads.mdx
 M apps/docs/core/reverse-proxy/nginx.mdx
 M apps/docs/docs.json
 M apps/mobile/src/components/sheet.tsx
 M apps/mobile/src/features/board/model.test.ts
 M apps/mobile/src/features/board/model.ts
 M apps/mobile/src/features/board/sheets.tsx
 M apps/mobile/src/features/task/task-status.test.ts
 M apps/mobile/src/features/task/task-status.ts
 M apps/mobile/src/lib/format.test.ts
 M apps/mobile/src/lib/format.ts
 M apps/site/constants/sponsors.json
 M apps/web/package.json
 M docs/feature-development/sync-upstream-2026-12-25/approvals.md
 M docs/feature-development/sync-upstream-2026-12-25/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12-25/state.json
 M package.json
 M packages/cli/src/fields/field-value.test.ts
 M packages/cli/src/fields/field-value.ts
 M packages/cli/src/transfer/parse-import-file.test.ts
 M packages/cli/src/transfer/parse-import-file.ts
 M packages/mcp/src/tools/register.ts
 M packages/permissions/package.json
 M plugins/gantt/src/web/translations/ko-KR.ts
 M plugins/gantt/src/web/translations/tr-TR.ts
 M plugins/gantt/src/web/translations/uk-UA.ts
 M pnpm-lock.yaml
 M pnpm-workspace.yaml
 M scripts/ci/README.md
 M scripts/ci/compose.yml
 D scripts/ci/pr-change-classification.mjs
 D scripts/ci/pr-change-classification.test.mjs
 M scripts/ci/realtime.mjs
 M scripts/ci/require-ci.mjs
 M scripts/ci/require-ci.test.mjs
 M scripts/ci/upgrade.mjs
 M scripts/ci/upgrade.sh
 M scripts/security/release-source.test.mjs
 M scripts/security/verify-release-source.mjs
?? apps/docs/core/operations/request-logs.mdx
?? apps/site/public/images/neon-logo-dark.svg
?? apps/site/public/images/neon-logo-light.svg
?? docs/feature-development/sync-upstream-2026-12-25/execution/p02-brief.md
?? docs/feature-development/sync-upstream-2026-12-25/execution/p02.md
?? docs/feature-development/sync-upstream-2026-12-25/review/p02-ocr.json
?? docs/feature-development/sync-upstream-2026-12-25/review/p02-review.md
?? packages/mcp/src/tools/pagination.test.ts
?? packages/mcp/src/tools/pagination.ts
?? scripts/ci/ci-gate.mjs
?? scripts/ci/ci-gate.test.mjs
?? scripts/ci/runtime-neutral-changes.test.mjs
?? scripts/release/publish-maintenance.mjs
?? scripts/release/release-branch.mjs
?? scripts/release/release-targets.mjs
?? scripts/release/release-targets.test.mjs
?? scripts/security/web-access-log.test.mjs
```

## git diff --stat 9764848be0cc67edc4f0f299f92e1262f35cce83
```
 apps/api/package.json                              |   8 +-
 apps/docs/core/installation/docker-compose.mdx     |  51 +++
 apps/docs/core/installation/drim.mdx               |   2 +
 .../core/installation/environment-variables.mdx    |   5 +-
 .../object-storage-and-image-uploads.mdx           |   4 +
 apps/docs/core/reverse-proxy/nginx.mdx             |   6 +
 apps/docs/docs.json                                |   1 +
 apps/mobile/src/components/sheet.tsx               |  62 ++-
 apps/mobile/src/features/board/model.test.ts       |  58 ++-
 apps/mobile/src/features/board/model.ts            |  17 +-
 apps/mobile/src/features/board/sheets.tsx          |  27 +-
 apps/mobile/src/features/task/task-status.test.ts  |  18 +
 apps/mobile/src/features/task/task-status.ts       |  16 +-
 apps/mobile/src/lib/format.test.ts                 |   8 +
 apps/mobile/src/lib/format.ts                      |  21 +-
 apps/site/constants/sponsors.json                  |   7 +
 apps/web/package.json                              |   4 +-
 .../sync-upstream-2026-12-25/approvals.md          |   4 +
 .../sync-upstream-2026-12-25/feature-progress.md   |  10 +-
 .../sync-upstream-2026-12-25/state.json            | 271 ++++++------
 package.json                                       |   2 +-
 packages/cli/src/fields/field-value.test.ts        |  17 +
 packages/cli/src/fields/field-value.ts             |  18 +-
 .../cli/src/transfer/parse-import-file.test.ts     |  20 +
 packages/cli/src/transfer/parse-import-file.ts     |  17 +-
 packages/mcp/src/tools/register.ts                 |   7 +-
 packages/permissions/package.json                  |   2 +-
 plugins/gantt/src/web/translations/ko-KR.ts        |  23 +-
 plugins/gantt/src/web/translations/tr-TR.ts        |  10 +-
 plugins/gantt/src/web/translations/uk-UA.ts        |  14 +-
 pnpm-lock.yaml                                     | 474 ++++++++-------------
 pnpm-workspace.yaml                                |  13 +-
 scripts/ci/README.md                               |  26 +-
 scripts/ci/compose.yml                             |  14 +
 scripts/ci/pr-change-classification.mjs            | 164 -------
 scripts/ci/pr-change-classification.test.mjs       | 471 --------------------
 scripts/ci/realtime.mjs                            |  35 +-
 scripts/ci/require-ci.mjs                          |  21 +-
 scripts/ci/require-ci.test.mjs                     |   9 +
 scripts/ci/upgrade.mjs                             |  21 -
 scripts/ci/upgrade.sh                              |  21 +-
 scripts/security/release-source.test.mjs           |  72 +++-
 scripts/security/verify-release-source.mjs         |  67 ++-
 43 files changed, 910 insertions(+), 1228 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/package.json
- apps/docs/core/installation/docker-compose.mdx
- apps/docs/core/installation/drim.mdx
- apps/docs/core/installation/environment-variables.mdx
- apps/docs/core/installation/object-storage-and-image-uploads.mdx
- apps/docs/core/reverse-proxy/nginx.mdx
- apps/docs/docs.json
- apps/mobile/src/components/sheet.tsx
- apps/mobile/src/features/board/model.test.ts
- apps/mobile/src/features/board/model.ts
- apps/mobile/src/features/board/sheets.tsx
- apps/mobile/src/features/task/task-status.test.ts
- apps/mobile/src/features/task/task-status.ts
- apps/mobile/src/lib/format.test.ts
- apps/mobile/src/lib/format.ts
- apps/site/constants/sponsors.json
- apps/web/package.json
- package.json
- packages/cli/src/fields/field-value.test.ts
- packages/cli/src/fields/field-value.ts
- packages/cli/src/transfer/parse-import-file.test.ts
- packages/cli/src/transfer/parse-import-file.ts
- packages/mcp/src/tools/register.ts
- packages/permissions/package.json
- plugins/gantt/src/web/translations/ko-KR.ts
- plugins/gantt/src/web/translations/tr-TR.ts
- plugins/gantt/src/web/translations/uk-UA.ts
- pnpm-lock.yaml
- pnpm-workspace.yaml
- scripts/ci/README.md
- scripts/ci/compose.yml
- scripts/ci/pr-change-classification.mjs
- scripts/ci/pr-change-classification.test.mjs
- scripts/ci/realtime.mjs
- scripts/ci/require-ci.mjs
- scripts/ci/require-ci.test.mjs
- scripts/ci/upgrade.mjs
- scripts/ci/upgrade.sh
- scripts/security/release-source.test.mjs
- scripts/security/verify-release-source.mjs
- apps/docs/core/operations/request-logs.mdx
- apps/site/public/images/neon-logo-dark.svg
- apps/site/public/images/neon-logo-light.svg
- packages/mcp/src/tools/pagination.test.ts
- packages/mcp/src/tools/pagination.ts
- scripts/ci/ci-gate.mjs
- scripts/ci/ci-gate.test.mjs
- scripts/ci/runtime-neutral-changes.test.mjs
- scripts/release/publish-maintenance.mjs
- scripts/release/release-branch.mjs
- scripts/release/release-targets.mjs
- scripts/release/release-targets.test.mjs
- scripts/security/web-access-log.test.mjs

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
