# P2 - Agent metadata: readOnly + revision: Git change report

Base SHA: 2b51a41f22e72a8f900373f6d5cea8e506d302b0

## git status
```
 M apps/api/src/project-field/controllers/export-project-field-table.test.ts
 M apps/api/src/project-field/csv.test.ts
 M apps/api/src/project-field/index.ts
 M apps/api/src/project-field/response.ts
 M apps/api/src/project-field/schema.ts
 M apps/api/src/project-field/to-project-field-definition.ts
 M apps/api/src/project-field/types.ts
 M apps/docs/openapi.json
 M docs/feature-development/workspace-field-metadata/approvals.md
 M docs/feature-development/workspace-field-metadata/feature-progress.md
 M docs/feature-development/workspace-field-metadata/state.json
 M tests/api-integration/project-field-definitions.test.ts
?? apps/api/src/project-field/revision.test.ts
?? apps/api/src/project-field/revision.ts
?? docs/feature-development/workspace-field-metadata/execution/p02.md
?? docs/feature-development/workspace-field-metadata/review/p02-ocr.json
?? docs/feature-development/workspace-field-metadata/review/p02-review.md
```

## git diff --stat 2b51a41f22e72a8f900373f6d5cea8e506d302b0
```
 .../controllers/export-project-field-table.test.ts |   1 +
 apps/api/src/project-field/csv.test.ts             |   1 +
 apps/api/src/project-field/index.ts                |  46 ++++++--
 apps/api/src/project-field/response.ts             |   1 +
 apps/api/src/project-field/schema.ts               |   7 ++
 .../project-field/to-project-field-definition.ts   |   1 +
 apps/api/src/project-field/types.ts                |   1 +
 apps/docs/openapi.json                             |  33 ++++++
 .../workspace-field-metadata/approvals.md          |   4 +
 .../workspace-field-metadata/feature-progress.md   |  10 +-
 .../workspace-field-metadata/state.json            |  10 +-
 .../project-field-definitions.test.ts              | 117 +++++++++++++++++++++
 12 files changed, 211 insertions(+), 21 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/project-field/controllers/export-project-field-table.test.ts
- apps/api/src/project-field/csv.test.ts
- apps/api/src/project-field/index.ts
- apps/api/src/project-field/response.ts
- apps/api/src/project-field/schema.ts
- apps/api/src/project-field/to-project-field-definition.ts
- apps/api/src/project-field/types.ts
- apps/docs/openapi.json
- tests/api-integration/project-field-definitions.test.ts
- apps/api/src/project-field/revision.test.ts
- apps/api/src/project-field/revision.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
