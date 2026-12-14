# P2 - Display name in task/table readers and CSV: Git change report

Base SHA: 88b90c6b34f3b602044044c825f5ba66071a365f

## git status
```
 M apps/api/src/project-field/csv.test.ts
 M apps/api/src/project-field/csv.ts
 M apps/web/src/components/project-table/project-field-cell.tsx
 M apps/web/src/components/project-table/project-fields-table.test.tsx
 M apps/web/src/components/project-table/project-fields-table.tsx
 M apps/web/src/components/project-table/project-table-column-menu.tsx
 M apps/web/src/components/project-table/project-table-filter-dialog.tsx
 M apps/web/src/components/project-table/project-table-sort-control.tsx
 M apps/web/src/components/project-table/project-table-toolbar.tsx
 M apps/web/src/components/settings/project-fields/project-field-formula-editor.tsx
 M apps/web/src/components/settings/project-general/project-field-value-row.tsx
 M docs/feature-development/field-display-label/approvals.md
 M docs/feature-development/field-display-label/feature-progress.md
 M docs/feature-development/field-display-label/state.json
?? apps/web/src/components/project-table/project-field-cell.test.tsx
?? docs/feature-development/field-display-label/execution/p02.md
?? docs/feature-development/field-display-label/review/p02-ocr.json
?? docs/feature-development/field-display-label/review/p02-review.md
```

## git diff --stat 88b90c6b34f3b602044044c825f5ba66071a365f
```
 apps/api/src/project-field/csv.test.ts             |  48 +++++++-
 apps/api/src/project-field/csv.ts                  |  12 +-
 .../project-table/project-field-cell.tsx           |  10 +-
 .../project-table/project-fields-table.test.tsx    |  17 +++
 .../project-table/project-fields-table.tsx         |   5 +-
 .../project-table/project-table-column-menu.tsx    |   3 +-
 .../project-table/project-table-filter-dialog.tsx  |  15 ++-
 .../project-table/project-table-sort-control.tsx   |   3 +-
 .../project-table/project-table-toolbar.tsx        |  11 +-
 .../project-field-formula-editor.tsx               |  52 +++++----
 .../project-general/project-field-value-row.tsx    |  21 ++--
 .../field-display-label/approvals.md               |   2 +-
 .../field-display-label/feature-progress.md        |   6 +-
 .../field-display-label/state.json                 | 128 +++++++++++----------
 14 files changed, 215 insertions(+), 118 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/project-field/csv.test.ts
- apps/api/src/project-field/csv.ts
- apps/web/src/components/project-table/project-field-cell.tsx
- apps/web/src/components/project-table/project-fields-table.test.tsx
- apps/web/src/components/project-table/project-fields-table.tsx
- apps/web/src/components/project-table/project-table-column-menu.tsx
- apps/web/src/components/project-table/project-table-filter-dialog.tsx
- apps/web/src/components/project-table/project-table-sort-control.tsx
- apps/web/src/components/project-table/project-table-toolbar.tsx
- apps/web/src/components/settings/project-fields/project-field-formula-editor.tsx
- apps/web/src/components/settings/project-general/project-field-value-row.tsx
- apps/web/src/components/project-table/project-field-cell.test.tsx

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
