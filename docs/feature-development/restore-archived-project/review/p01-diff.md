# P1 - Restore from archived rows: Git change report

Base SHA: 702a70bce9b84ba97d4d9271269f838abb07f86a

## git status
```
 M apps/web/src/components/project-table/project-fields-table-row.tsx
 M apps/web/src/components/project-table/project-fields-table.test.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx
?? apps/web/src/components/project-list/restore-project-menu.test.tsx
?? apps/web/src/components/project-list/restore-project-menu.tsx
?? docs/feature-development/restore-archived-project/
```

## git diff --stat 702a70bce9b84ba97d4d9271269f838abb07f86a
```
 .../project-table/project-fields-table-row.tsx     | 15 ++++--
 .../project-table/project-fields-table.test.tsx    | 43 +++++++++++++++
 .../workspace/$workspaceId/projects.test.tsx       | 61 +++++++++++++++++++++-
 .../dashboard/workspace/$workspaceId/projects.tsx  | 23 +++++---
 4 files changed, 131 insertions(+), 11 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/project-table/project-fields-table-row.tsx
- apps/web/src/components/project-table/project-fields-table.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/projects.tsx
- apps/web/src/components/project-list/restore-project-menu.test.tsx
- apps/web/src/components/project-list/restore-project-menu.tsx

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
