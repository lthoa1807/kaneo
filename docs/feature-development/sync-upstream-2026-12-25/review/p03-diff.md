# P3 - API surface + tests + OpenAPI: Git change report

Base SHA: 813e36a40206b42e75c561b33903045d4aff909b

## git status
```
 M apps/api/src/custom-field/choice-options.ts
 M apps/api/src/custom-field/controllers/create-custom-field.ts
 M apps/api/src/custom-field/controllers/get-custom-fields-by-project.ts
 M apps/api/src/custom-field/controllers/set-custom-field-value.ts
 M apps/api/src/custom-field/resolve-field-update.ts
 M apps/api/src/import/writer/plan-import-tasks.test.ts
 M apps/api/src/import/writer/plan-import-tasks.ts
 M apps/api/src/intake/index.ts
 M apps/api/src/intake/schema.ts
 M apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
 M apps/api/src/project/controllers/delete-project.ts
 M apps/api/src/storage/s3.ts
 M apps/api/src/task-relation/controllers/create-task-relation.ts
 M apps/api/src/task/controllers/bulk-update-tasks.ts
 M apps/api/src/task/controllers/create-task.ts
 M apps/api/src/task/controllers/get-task.ts
 M apps/api/src/task/controllers/get-tasks.ts
 M apps/api/src/task/controllers/import-tasks.ts
 M apps/api/src/task/get-subtask-parent-projects.ts
 M apps/api/src/task/index.ts
 M apps/api/src/task/recurrence/next-occurrence-date.ts
 M apps/api/src/task/response.ts
 M apps/api/src/task/schema.ts
 M apps/api/src/task/validate-task-fields.ts
 M apps/api/src/time-entry/schema.ts
 M apps/api/src/utils/validate-dates.ts
 M apps/api/src/workspace/controllers/get-my-capabilities.ts
 M apps/api/src/ws/index.ts
 M apps/api/src/ws/project-message-schema.ts
 M apps/api/vitest.integration.config.ts
 M apps/docs/openapi.json
 M docs/feature-development/sync-upstream-2026-12-25/approvals.md
 M docs/feature-development/sync-upstream-2026-12-25/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12-25/state.json
 M tests/api-integration/README.md
 M tests/api-integration/custom-field.test.ts
 M tests/api-integration/helpers/database.ts
 M tests/api-integration/intake-tasks.test.ts
 M tests/api-integration/integration-label-echo-loop.test.ts
 M tests/api-integration/project-access.test.ts
 M tests/api-integration/setup.ts
 M tests/api-integration/subtask-counts.test.ts
 M tests/api-integration/task-recurrence.test.ts
 M tests/api-integration/task-relation-boundaries.test.ts
 M tests/api/custom-field/choice-options.test.ts
 M tests/api/custom-field/resolve-field-update.test.ts
 M tests/api/project/delete-project.test.ts
 M tests/api/storage/s3.test.ts
 M tests/api/utils/validate-dates.test.ts
 M tests/api/ws/broadcast.test.ts
 M tests/api/ws/project-move.test.ts
 M tests/e2e/README.md
 M tests/e2e/compose.yml
 M tests/e2e/pnpm-lock.yaml
 M tests/e2e/pnpm-workspace.yaml
 M tests/e2e/tasks.spec.ts
?? apps/api/src/custom-field/normalize-default.ts
?? apps/api/src/plugins/sync/label-read-budget.ts
?? apps/api/src/storage/presigned-url-origin.ts
?? apps/api/src/task-relation/assert-subtask-acyclic.ts
?? apps/api/src/task/controllers/bulk-update-tasks.test.ts
?? apps/api/src/task/get-subtask-parents.ts
?? apps/api/src/task/schema.test.ts
?? apps/api/src/utils/parse-valid-date.ts
?? docs/feature-development/sync-upstream-2026-12-25/execution/p03-brief.md
?? docs/feature-development/sync-upstream-2026-12-25/execution/p03.md
?? docs/feature-development/sync-upstream-2026-12-25/review/p03-ocr.json
?? docs/feature-development/sync-upstream-2026-12-25/review/p03-review.md
?? tests/api-integration/mocks/bcryptjs.ts
?? tests/api-integration/sharding/
?? tests/api-integration/task-create-subtask.test.ts
?? tests/api-integration/task-import-validation.test.ts
?? tests/api/integration-sharding.test.ts
?? tests/api/storage/presigned-url-origin.test.ts
```

## git diff --stat 813e36a40206b42e75c561b33903045d4aff909b
```
 apps/api/src/custom-field/choice-options.ts        |  12 +-
 .../controllers/create-custom-field.ts             |  23 +-
 .../controllers/get-custom-fields-by-project.ts    |   7 +-
 .../controllers/set-custom-field-value.ts          |  44 ++--
 apps/api/src/custom-field/resolve-field-update.ts  |   6 +-
 .../src/import/writer/plan-import-tasks.test.ts    |   1 +
 apps/api/src/import/writer/plan-import-tasks.ts    |   6 +-
 apps/api/src/intake/index.ts                       |   6 +-
 apps/api/src/intake/schema.ts                      |   4 +
 .../plugins/sync/sync-label-fields-from-issue.ts   |   5 +-
 apps/api/src/project/controllers/delete-project.ts |  16 +-
 apps/api/src/storage/s3.ts                         |   7 +-
 .../controllers/create-task-relation.ts            |   5 +
 apps/api/src/task/controllers/bulk-update-tasks.ts |  32 ++-
 apps/api/src/task/controllers/create-task.ts       | 214 +++++++++-------
 apps/api/src/task/controllers/get-task.ts          |  13 +-
 apps/api/src/task/controllers/get-tasks.ts         |   8 +
 apps/api/src/task/controllers/import-tasks.ts      |  34 ++-
 apps/api/src/task/get-subtask-parent-projects.ts   |  54 +++-
 apps/api/src/task/index.ts                         |  22 +-
 .../src/task/recurrence/next-occurrence-date.ts    |  13 +-
 apps/api/src/task/response.ts                      |  24 ++
 apps/api/src/task/schema.ts                        |  35 ++-
 apps/api/src/task/validate-task-fields.ts          |  41 +---
 apps/api/src/time-entry/schema.ts                  |  19 +-
 apps/api/src/utils/validate-dates.ts               |   5 +-
 .../workspace/controllers/get-my-capabilities.ts   |   3 +
 apps/api/src/ws/index.ts                           |  56 ++++-
 apps/api/src/ws/project-message-schema.ts          |   1 +
 apps/api/vitest.integration.config.ts              |  11 +-
 apps/docs/openapi.json                             |  74 +++++-
 .../sync-upstream-2026-12-25/approvals.md          |   8 +
 .../sync-upstream-2026-12-25/feature-progress.md   |  10 +-
 .../sync-upstream-2026-12-25/state.json            | 271 +++++++++++----------
 tests/api-integration/README.md                    |   7 +-
 tests/api-integration/custom-field.test.ts         | 144 +++++++++++
 tests/api-integration/helpers/database.ts          |  28 ++-
 tests/api-integration/intake-tasks.test.ts         |  18 +-
 .../integration-label-echo-loop.test.ts            |  11 +-
 tests/api-integration/project-access.test.ts       |  43 ++++
 tests/api-integration/setup.ts                     |  14 +-
 tests/api-integration/subtask-counts.test.ts       | 179 +++++++++++++-
 tests/api-integration/task-recurrence.test.ts      |   4 +-
 .../task-relation-boundaries.test.ts               |  64 +++++
 tests/api/custom-field/choice-options.test.ts      |   3 +
 .../api/custom-field/resolve-field-update.test.ts  |   9 +
 tests/api/project/delete-project.test.ts           |  11 +-
 tests/api/storage/s3.test.ts                       | 119 +++++++++
 tests/api/utils/validate-dates.test.ts             |  18 ++
 tests/api/ws/broadcast.test.ts                     |   5 +
 tests/api/ws/project-move.test.ts                  |  70 ++++++
 tests/e2e/README.md                                |   5 +-
 tests/e2e/compose.yml                              |  10 +
 tests/e2e/pnpm-lock.yaml                           |  32 +--
 tests/e2e/pnpm-workspace.yaml                      |   4 +-
 tests/e2e/tasks.spec.ts                            | 130 +++++++++-
 56 files changed, 1606 insertions(+), 412 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/custom-field/choice-options.ts
- apps/api/src/custom-field/controllers/create-custom-field.ts
- apps/api/src/custom-field/controllers/get-custom-fields-by-project.ts
- apps/api/src/custom-field/controllers/set-custom-field-value.ts
- apps/api/src/custom-field/resolve-field-update.ts
- apps/api/src/import/writer/plan-import-tasks.test.ts
- apps/api/src/import/writer/plan-import-tasks.ts
- apps/api/src/intake/index.ts
- apps/api/src/intake/schema.ts
- apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
- apps/api/src/project/controllers/delete-project.ts
- apps/api/src/storage/s3.ts
- apps/api/src/task-relation/controllers/create-task-relation.ts
- apps/api/src/task/controllers/bulk-update-tasks.ts
- apps/api/src/task/controllers/create-task.ts
- apps/api/src/task/controllers/get-task.ts
- apps/api/src/task/controllers/get-tasks.ts
- apps/api/src/task/controllers/import-tasks.ts
- apps/api/src/task/get-subtask-parent-projects.ts
- apps/api/src/task/index.ts
- apps/api/src/task/recurrence/next-occurrence-date.ts
- apps/api/src/task/response.ts
- apps/api/src/task/schema.ts
- apps/api/src/task/validate-task-fields.ts
- apps/api/src/time-entry/schema.ts
- apps/api/src/utils/validate-dates.ts
- apps/api/src/workspace/controllers/get-my-capabilities.ts
- apps/api/src/ws/index.ts
- apps/api/src/ws/project-message-schema.ts
- apps/api/vitest.integration.config.ts
- apps/docs/openapi.json
- tests/api-integration/README.md
- tests/api-integration/custom-field.test.ts
- tests/api-integration/helpers/database.ts
- tests/api-integration/intake-tasks.test.ts
- tests/api-integration/integration-label-echo-loop.test.ts
- tests/api-integration/project-access.test.ts
- tests/api-integration/setup.ts
- tests/api-integration/subtask-counts.test.ts
- tests/api-integration/task-recurrence.test.ts
- tests/api-integration/task-relation-boundaries.test.ts
- tests/api/custom-field/choice-options.test.ts
- tests/api/custom-field/resolve-field-update.test.ts
- tests/api/project/delete-project.test.ts
- tests/api/storage/s3.test.ts
- tests/api/utils/validate-dates.test.ts
- tests/api/ws/broadcast.test.ts
- tests/api/ws/project-move.test.ts
- tests/e2e/README.md
- tests/e2e/compose.yml
- tests/e2e/pnpm-lock.yaml
- tests/e2e/pnpm-workspace.yaml
- tests/e2e/tasks.spec.ts
- apps/api/src/custom-field/normalize-default.ts
- apps/api/src/plugins/sync/label-read-budget.ts
- apps/api/src/storage/presigned-url-origin.ts
- apps/api/src/task-relation/assert-subtask-acyclic.ts
- apps/api/src/task/controllers/bulk-update-tasks.test.ts
- apps/api/src/task/get-subtask-parents.ts
- apps/api/src/task/schema.test.ts
- apps/api/src/utils/parse-valid-date.ts
- tests/api-integration/mocks/bcryptjs.ts
- tests/api-integration/sharding/balance-shards.ts
- tests/api-integration/sharding/balanced-sequencer.ts
- tests/api-integration/task-create-subtask.test.ts
- tests/api-integration/task-import-validation.test.ts
- tests/api/integration-sharding.test.ts
- tests/api/storage/presigned-url-origin.test.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
