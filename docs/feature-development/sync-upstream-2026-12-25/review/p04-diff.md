# P4 - Web surface: Git change report

Base SHA: af25aefa55e0d919958128068c00bd17e3715d12

## git status
```
 M apps/web/nginx.main.conf
 M apps/web/src/components/activity/comment-card.test.tsx
 M apps/web/src/components/activity/comment-card.tsx
 M apps/web/src/components/activity/comment-editor.tsx
 M apps/web/src/components/backlog-list-view/backlog-task-row.tsx
 D apps/web/src/components/backlog-list-view/get-backlog-destination.ts
 M apps/web/src/components/backlog-list-view/use-move-all-planned.ts
 M apps/web/src/components/bulk-selection/bulk-bar.test.tsx
 M apps/web/src/components/bulk-selection/use-bulk-actions.ts
 M apps/web/src/components/common/option-menu/option-menu.test.tsx
 M apps/web/src/components/common/option-menu/option-menu.tsx
 M apps/web/src/components/custom-fields/custom-field-chip.test.tsx
 M apps/web/src/components/custom-fields/parse-multiselect.test.ts
 M apps/web/src/components/custom-fields/parse-multiselect.ts
 M apps/web/src/components/custom-fields/text-field-editor.tsx
 M apps/web/src/components/editor/bubble-link-editor.tsx
 M apps/web/src/components/external-links/external-links-accordion.test.tsx
 M apps/web/src/components/external-links/external-links-accordion.tsx
 M apps/web/src/components/home/build-week.test.ts
 M apps/web/src/components/home/build-week.ts
 M apps/web/src/components/kanban-board/column/column-header.test.tsx
 M apps/web/src/components/kanban-board/column/column-header.tsx
 M apps/web/src/components/kanban-board/column/index.tsx
 M apps/web/src/components/kanban-board/drag-preview/test-board.ts
 M apps/web/src/components/kanban-board/task-card-context-menu/due-date-submenu.tsx
 M apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.test.tsx
 M apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.tsx
 M apps/web/src/components/kanban-board/task-card.test.tsx
 M apps/web/src/components/kanban-board/task-card/index.tsx
 M apps/web/src/components/kanban-board/task-card/task-card-content.tsx
 M apps/web/src/components/list-view/task-row.tsx
 M apps/web/src/components/my-work/due-bucket.ts
 M apps/web/src/components/my-work/due-date-text.tsx
 M apps/web/src/components/my-work/group-assigned-tasks.test.ts
 M apps/web/src/components/project/columns/add-column-row.tsx
 M apps/web/src/components/project/columns/column-list.test.tsx
 M apps/web/src/components/project/custom-fields/field-dialog/add-option-input.tsx
 M apps/web/src/components/project/custom-fields/field-dialog/custom-field-dialog.test.tsx
 M apps/web/src/components/project/inline-name-input.tsx
 M apps/web/src/components/project/sync-rules/label-rule-editor.tsx
 M apps/web/src/components/project/task-filters/active-filters-bar.test.tsx
 M apps/web/src/components/project/task-filters/active-filters-bar.tsx
 M apps/web/src/components/project/task-filters/format-date-condition.test.ts
 M apps/web/src/components/project/task-filters/use-filter-shortcuts.test.tsx
 M apps/web/src/components/project/task-filters/use-filter-shortcuts.ts
 M apps/web/src/components/project/tasks-import-export/export-tasks-row.tsx
 M apps/web/src/components/project/tasks-import-export/import-tasks-dialog.tsx
 M apps/web/src/components/project/tasks-import-export/tasks-import-file.test.ts
 M apps/web/src/components/project/tasks-import-export/tasks-import-file.ts
 M apps/web/src/components/project/toolbar/project-toolbar.tsx
 M apps/web/src/components/public-project/kanban-view.tsx
 M apps/web/src/components/public-project/list-view.tsx
 M apps/web/src/components/public-project/task-card.tsx
 M apps/web/src/components/public-project/task-detail-modal.test.tsx
 M apps/web/src/components/public-project/task-detail-modal.tsx
 M apps/web/src/components/public-project/task-row.tsx
 M apps/web/src/components/shared/modals/archive-tasks-modal.test.tsx
 M apps/web/src/components/shared/modals/create-task-modal.test.tsx
 M apps/web/src/components/shared/modals/create-task-modal.tsx
 D apps/web/src/components/shared/modals/initial-task-column.ts
 M apps/web/src/components/task-chips/due-date-chip.tsx
 M apps/web/src/components/task/custom-fields/use-task-custom-fields.test.ts
 M apps/web/src/components/task/custom-fields/use-task-custom-fields.ts
 M apps/web/src/components/task/extensions/mention-list.test.tsx
 M apps/web/src/components/task/extensions/mention-list.tsx
 M apps/web/src/components/task/menus/status-menu-options.ts
 M apps/web/src/components/task/properties/use-task-properties.ts
 M apps/web/src/components/task/sections/task-reference-row.tsx
 M apps/web/src/components/task/subtask-row.tsx
 M apps/web/src/components/task/task-action-target.ts
 M apps/web/src/components/task/task-description.tsx
 M apps/web/src/components/task/task-details-content.test.tsx
 M apps/web/src/components/task/task-details-content.tsx
 M apps/web/src/components/task/task-due-date-popover.tsx
 M apps/web/src/components/task/task-pull-requests/index.test.tsx
 M apps/web/src/components/task/task-pull-requests/index.tsx
 M apps/web/src/components/task/task-pull-requests/pull-request-row.tsx
 M apps/web/src/components/task/task-shortcuts.test.tsx
 M apps/web/src/components/task/task-shortcuts.tsx
 M apps/web/src/components/task/task-start-date-popover.tsx
 M apps/web/src/components/task/task-subtasks.test.tsx
 M apps/web/src/components/task/task-subtasks.tsx
 M apps/web/src/fetchers/activity/get-activites-by-task-id.ts
 M apps/web/src/fetchers/activity/get-workspace-activities.ts
 M apps/web/src/fetchers/admin/get-admin-webhook-deliveries.ts
 M apps/web/src/fetchers/admin/get-admin-workspace-members.ts
 M apps/web/src/fetchers/admin/get-admin-workspace-roles.ts
 M apps/web/src/fetchers/calendar-feed.ts
 M apps/web/src/fetchers/column/get-columns.ts
 M apps/web/src/fetchers/custom-field/get-custom-field-filter-values.ts
 M apps/web/src/fetchers/custom-field/get-custom-field-values-by-project.ts
 M apps/web/src/fetchers/custom-field/get-custom-field-values-by-task.ts
 M apps/web/src/fetchers/custom-field/get-custom-fields-by-project.ts
 M apps/web/src/fetchers/external-link/get-external-links.ts
 M apps/web/src/fetchers/invitation/get-pending-invitations.ts
 M apps/web/src/fetchers/label/get-label-by-workspace.ts
 M apps/web/src/fetchers/label/get-labels-by-task.ts
 M apps/web/src/fetchers/notification/get-notifications.ts
 M apps/web/src/fetchers/project/background.test.ts
 M apps/web/src/fetchers/project/background.ts
 M apps/web/src/fetchers/project/get-projects.ts
 M apps/web/src/fetchers/search/global-search.ts
 M apps/web/src/fetchers/task-relation/create-task-relation.ts
 M apps/web/src/fetchers/task-relation/get-project-task-relations.ts
 M apps/web/src/fetchers/task-relation/get-task-relations.ts
 M apps/web/src/fetchers/task/create-task.test.ts
 M apps/web/src/fetchers/task/create-task.ts
 M apps/web/src/fetchers/task/description-pages.test.ts
 M apps/web/src/fetchers/task/get-assigned-tasks.ts
 M apps/web/src/fetchers/task/get-description-matches.ts
 M apps/web/src/fetchers/task/get-description-pages.ts
 M apps/web/src/fetchers/task/load-board-pages.test.ts
 M apps/web/src/fetchers/task/load-board-pages.ts
 M apps/web/src/fetchers/time-entry/get-time-entries.ts
 M apps/web/src/fetchers/workflow-rule/get-workflow-rules.ts
 M apps/web/src/fetchers/workspace-user/get-active-workspace-users.ts
 M apps/web/src/fetchers/workspace-user/get-project-members.ts
 M apps/web/src/fetchers/workspace-user/get-workspace-project-access.ts
 M apps/web/src/hooks/mutations/custom-field/use-set-custom-field-value.ts
 M apps/web/src/hooks/mutations/task-relation/invalidate-relation-task-project.ts
 M apps/web/src/hooks/mutations/task-relation/use-create-task-relation.test.tsx
 M apps/web/src/hooks/mutations/task-relation/use-create-task-relation.ts
 M apps/web/src/hooks/mutations/task-relation/use-delete-task-relation.test.tsx
 M apps/web/src/hooks/mutations/task-relation/use-delete-task-relation.ts
 M apps/web/src/hooks/mutations/task/remove-task-from-project.test.ts
 M apps/web/src/hooks/mutations/task/remove-task-from-project.ts
 M apps/web/src/hooks/mutations/task/remove-task-from-relations.test.ts
 M apps/web/src/hooks/mutations/task/remove-task-from-relations.ts
 M apps/web/src/hooks/mutations/task/use-bulk-operations.test.tsx
 M apps/web/src/hooks/mutations/task/use-bulk-operations.ts
 M apps/web/src/hooks/mutations/task/use-create-task.ts
 M apps/web/src/hooks/mutations/task/use-delete-task.test.tsx
 M apps/web/src/hooks/mutations/task/use-delete-task.ts
 M apps/web/src/hooks/mutations/task/use-import-tasks.ts
 M apps/web/src/hooks/mutations/task/use-move-task.ts
 M apps/web/src/hooks/mutations/use-sign-out.test.ts
 M apps/web/src/hooks/project-message-handler.ts
 M apps/web/src/hooks/queries/custom-field/use-get-custom-field-filter-values.ts
 M apps/web/src/hooks/queries/custom-field/use-get-custom-field-values-by-project.ts
 M apps/web/src/hooks/queries/personal-work-refresh.test.tsx
 M apps/web/src/hooks/queries/project/use-get-public-project.ts
 M apps/web/src/hooks/queries/task/use-get-tasks.test.tsx
 M apps/web/src/hooks/queries/workspace-users/use-get-workspace-users.ts
 M apps/web/src/hooks/use-custom-field-filters.test.tsx
 M apps/web/src/hooks/use-project-websocket-cache.test.tsx
 M apps/web/src/hooks/use-project-websocket-relations.test.tsx
 M apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
 M apps/web/src/hooks/use-user-websocket.ts
 M apps/web/src/lib/due-date-status.test.ts
 M apps/web/src/lib/due-date-status.ts
 M apps/web/src/lib/format.ts
 M apps/web/src/lib/pull-request.ts
 M apps/web/src/lib/relative-due-date.test.ts
 M apps/web/src/lib/relative-due-date.ts
 M apps/web/src/lib/shortcuts/registry.test.ts
 M apps/web/src/lib/shortcuts/registry.ts
 M apps/web/src/lib/task-filters/count-values.test.ts
 M apps/web/src/lib/task-filters/count-values.ts
 M apps/web/src/lib/upload-draft-asset.ts
 M apps/web/src/lib/upload-task-image.test.ts
 M apps/web/src/lib/upload-task-image.ts
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.tsx
 M apps/web/src/routes/invitation/accept.$inviteId.test.tsx
 M apps/web/src/routes/invitation/accept.$inviteId.tsx
 M apps/web/src/routes/public-project.$projectId.test.tsx
 M apps/web/src/routes/public-project.$projectId.tsx
 M apps/web/src/test/setup.ts
 M apps/web/src/types/task/index.ts
 M apps/web/vite.config.ts
 M apps/web/vitest.config.ts
 M docs/feature-development/sync-upstream-2026-12-25/approvals.md
 M docs/feature-development/sync-upstream-2026-12-25/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12-25/state.json
?? apps/web/src/components/kanban-board/column/column-context-menu.test.tsx
?? apps/web/src/components/kanban-board/guard-board-context-menu.ts
?? apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu-items.tsx
?? apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu.test.tsx
?? apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu.tsx
?? apps/web/src/components/project/task-filters/use-task-filter-options.test.tsx
?? apps/web/src/components/project/tasks-import-export/task-transfers.test.tsx
?? apps/web/src/components/shared/modals/add-created-task.ts
?? apps/web/src/components/shared/modals/create-task-status-picker.tsx
?? apps/web/src/components/task-chips/due-date-chip.test.tsx
?? apps/web/src/components/task-chips/task-parent-indicators.test.tsx
?? apps/web/src/components/task-chips/task-parent-indicators.tsx
?? apps/web/src/components/task/subtask-link-picker.test.tsx
?? apps/web/src/components/task/subtask-link-picker.tsx
?? apps/web/src/components/task/task-parent-link.tsx
?? apps/web/src/fetchers/custom-field/is-field-value.ts
?? apps/web/src/fetchers/external-link/is-external-link.ts
?? apps/web/src/fetchers/label/is-label.ts
?? apps/web/src/fetchers/list-responses.test.ts
?? apps/web/src/fetchers/require-record-list.ts
?? apps/web/src/fetchers/task-relation/create-task-relation.test.ts
?? apps/web/src/fetchers/task/board-page.ts
?? apps/web/src/fetchers/task/prepare-board-page.ts
?? apps/web/src/hooks/mutations/task/bulk-delete-error.ts
?? apps/web/src/hooks/mutations/task/reconcile-deleted-tasks.ts
?? apps/web/src/hooks/mutations/task/use-move-task.test.tsx
?? apps/web/src/hooks/queries/project/use-get-public-project.test.tsx
?? apps/web/src/lib/format.test.ts
?? apps/web/src/lib/initial-task-column.ts
?? apps/web/src/lib/invalidate-project-field-values.ts
?? apps/web/src/lib/refresh-parent-indicators.test.ts
?? apps/web/src/lib/refresh-parent-indicators.ts
?? apps/web/vite-plugins/react-compiler/
?? docs/feature-development/sync-upstream-2026-12-25/execution/p04-brief.md
?? docs/feature-development/sync-upstream-2026-12-25/execution/p04.md
?? docs/feature-development/sync-upstream-2026-12-25/review/p04-ocr.json
?? docs/feature-development/sync-upstream-2026-12-25/review/p04-review.md
```

## git diff --stat af25aefa55e0d919958128068c00bd17e3715d12
```
 apps/web/nginx.main.conf                           |  15 +-
 .../src/components/activity/comment-card.test.tsx  |  89 +++-
 apps/web/src/components/activity/comment-card.tsx  |  32 +-
 .../web/src/components/activity/comment-editor.tsx |   3 +
 .../backlog-list-view/backlog-task-row.tsx         |   6 +-
 .../backlog-list-view/get-backlog-destination.ts   |  11 -
 .../backlog-list-view/use-move-all-planned.ts      |   6 +-
 .../components/bulk-selection/bulk-bar.test.tsx    |  28 +-
 .../components/bulk-selection/use-bulk-actions.ts  |  18 +-
 .../common/option-menu/option-menu.test.tsx        |  24 +-
 .../components/common/option-menu/option-menu.tsx  |  22 +-
 .../custom-fields/custom-field-chip.test.tsx       |  19 +
 .../custom-fields/parse-multiselect.test.ts        |   4 +
 .../components/custom-fields/parse-multiselect.ts  |   6 +-
 .../components/custom-fields/text-field-editor.tsx |   2 +
 .../src/components/editor/bubble-link-editor.tsx   |   2 +
 .../external-links-accordion.test.tsx              |  15 +
 .../external-links/external-links-accordion.tsx    |  41 +-
 apps/web/src/components/home/build-week.test.ts    |  12 +
 apps/web/src/components/home/build-week.ts         |  35 +-
 .../kanban-board/column/column-header.test.tsx     |   7 +-
 .../kanban-board/column/column-header.tsx          |  15 +-
 .../src/components/kanban-board/column/index.tsx   | 120 +++--
 .../kanban-board/drag-preview/test-board.ts        |  12 +-
 .../task-card-context-menu/due-date-submenu.tsx    |   5 +-
 .../task-card-context-menu-content.test.tsx        | 116 ++++-
 .../task-card-context-menu-content.tsx             | 370 +++++++-------
 .../src/components/kanban-board/task-card.test.tsx |  24 +
 .../components/kanban-board/task-card/index.tsx    |  24 +-
 .../kanban-board/task-card/task-card-content.tsx   |  88 ++--
 apps/web/src/components/list-view/task-row.tsx     |   6 +-
 apps/web/src/components/my-work/due-bucket.ts      |   6 +-
 apps/web/src/components/my-work/due-date-text.tsx  |  10 +-
 .../my-work/group-assigned-tasks.test.ts           |   5 +
 .../components/project/columns/add-column-row.tsx  |   2 +
 .../project/columns/column-list.test.tsx           |  23 +
 .../field-dialog/add-option-input.tsx              |   2 +
 .../field-dialog/custom-field-dialog.test.tsx      |   2 +
 .../src/components/project/inline-name-input.tsx   |   2 +
 .../project/sync-rules/label-rule-editor.tsx       |   2 +
 .../task-filters/active-filters-bar.test.tsx       |  36 +-
 .../project/task-filters/active-filters-bar.tsx    |   4 +-
 .../task-filters/format-date-condition.test.ts     |   6 +-
 .../task-filters/use-filter-shortcuts.test.tsx     |  27 +-
 .../project/task-filters/use-filter-shortcuts.ts   |   8 +-
 .../tasks-import-export/export-tasks-row.tsx       |   9 +-
 .../tasks-import-export/import-tasks-dialog.tsx    |  50 +-
 .../tasks-import-export/tasks-import-file.test.ts  |   6 +
 .../tasks-import-export/tasks-import-file.ts       |   7 +-
 .../components/project/toolbar/project-toolbar.tsx |   6 +-
 .../src/components/public-project/kanban-view.tsx  |   4 +-
 .../src/components/public-project/list-view.tsx    |   4 +-
 .../src/components/public-project/task-card.tsx    |  22 +-
 .../public-project/task-detail-modal.test.tsx      |  52 +-
 .../public-project/task-detail-modal.tsx           | 104 ++--
 .../web/src/components/public-project/task-row.tsx |  22 +-
 .../shared/modals/archive-tasks-modal.test.tsx     |   1 +
 .../shared/modals/create-task-modal.test.tsx       | 529 ++++++++++++++++++++-
 .../components/shared/modals/create-task-modal.tsx | 382 ++++++++-------
 .../shared/modals/initial-task-column.ts           |  16 -
 .../src/components/task-chips/due-date-chip.tsx    |  15 +-
 .../custom-fields/use-task-custom-fields.test.ts   |  41 +-
 .../task/custom-fields/use-task-custom-fields.ts   |  37 +-
 .../task/extensions/mention-list.test.tsx          |  84 +---
 .../components/task/extensions/mention-list.tsx    |   3 +-
 .../components/task/menus/status-menu-options.ts   |   2 +-
 .../task/properties/use-task-properties.ts         |  14 +-
 .../task/sections/task-reference-row.tsx           |   3 +
 apps/web/src/components/task/subtask-row.tsx       |  23 +
 apps/web/src/components/task/task-action-target.ts |   1 +
 apps/web/src/components/task/task-description.tsx  |   3 +
 .../components/task/task-details-content.test.tsx  | 109 ++++-
 .../src/components/task/task-details-content.tsx   |  91 ++--
 .../src/components/task/task-due-date-popover.tsx  |   8 +-
 .../task/task-pull-requests/index.test.tsx         |  11 +
 .../components/task/task-pull-requests/index.tsx   |  13 +-
 .../task/task-pull-requests/pull-request-row.tsx   |   9 +-
 .../src/components/task/task-shortcuts.test.tsx    |   6 +-
 apps/web/src/components/task/task-shortcuts.tsx    |  18 +-
 .../components/task/task-start-date-popover.tsx    |   6 +-
 .../web/src/components/task/task-subtasks.test.tsx | 222 ++++++---
 apps/web/src/components/task/task-subtasks.tsx     | 177 +++----
 .../fetchers/activity/get-activites-by-task-id.ts  |   3 +-
 .../fetchers/activity/get-workspace-activities.ts  |   3 +-
 .../fetchers/admin/get-admin-webhook-deliveries.ts |   3 +-
 .../fetchers/admin/get-admin-workspace-members.ts  |   6 +-
 .../fetchers/admin/get-admin-workspace-roles.ts    |   5 +-
 apps/web/src/fetchers/calendar-feed.ts             |   5 +-
 apps/web/src/fetchers/column/get-columns.ts        |  11 +-
 .../custom-field/get-custom-field-filter-values.ts |  10 +-
 .../get-custom-field-values-by-project.ts          |   5 +-
 .../get-custom-field-values-by-task.ts             |   5 +-
 .../custom-field/get-custom-fields-by-project.ts   |  16 +-
 .../fetchers/external-link/get-external-links.ts   |   7 +-
 .../fetchers/invitation/get-pending-invitations.ts |   3 +-
 .../src/fetchers/label/get-label-by-workspace.ts   |   5 +-
 apps/web/src/fetchers/label/get-labels-by-task.ts  |   5 +-
 .../src/fetchers/notification/get-notifications.ts |   5 +-
 apps/web/src/fetchers/project/background.test.ts   |   1 +
 apps/web/src/fetchers/project/background.ts        |   1 +
 apps/web/src/fetchers/project/get-projects.ts      |   9 +-
 apps/web/src/fetchers/search/global-search.ts      |   4 +-
 .../fetchers/task-relation/create-task-relation.ts |  53 ++-
 .../task-relation/get-project-task-relations.ts    |   3 +-
 .../fetchers/task-relation/get-task-relations.ts   |   6 +-
 apps/web/src/fetchers/task/create-task.test.ts     |  44 ++
 apps/web/src/fetchers/task/create-task.ts          |  22 +
 .../src/fetchers/task/description-pages.test.ts    |  26 +
 apps/web/src/fetchers/task/get-assigned-tasks.ts   |   8 +-
 .../src/fetchers/task/get-description-matches.ts   |  11 +-
 .../web/src/fetchers/task/get-description-pages.ts |   4 +-
 .../web/src/fetchers/task/load-board-pages.test.ts |  64 ++-
 apps/web/src/fetchers/task/load-board-pages.ts     |  19 +-
 .../src/fetchers/time-entry/get-time-entries.ts    |   5 +-
 .../fetchers/workflow-rule/get-workflow-rules.ts   |   4 +-
 .../workspace-user/get-active-workspace-users.ts   |   7 +-
 .../fetchers/workspace-user/get-project-members.ts |   3 +-
 .../workspace-user/get-workspace-project-access.ts |  10 +-
 .../custom-field/use-set-custom-field-value.ts     |  29 +-
 .../invalidate-relation-task-project.ts            |   6 +-
 .../use-create-task-relation.test.tsx              |  38 ++
 .../task-relation/use-create-task-relation.ts      |   3 +
 .../use-delete-task-relation.test.tsx              |  25 +
 .../task-relation/use-delete-task-relation.ts      |   3 +
 .../task/remove-task-from-project.test.ts          |   5 +-
 .../mutations/task/remove-task-from-project.ts     |  10 +-
 .../task/remove-task-from-relations.test.ts        |   2 +-
 .../mutations/task/remove-task-from-relations.ts   |  17 +-
 .../mutations/task/use-bulk-operations.test.tsx    |  59 +++
 .../hooks/mutations/task/use-bulk-operations.ts    |  18 +-
 .../src/hooks/mutations/task/use-create-task.ts    |  18 +-
 .../hooks/mutations/task/use-delete-task.test.tsx  |  15 +
 .../src/hooks/mutations/task/use-delete-task.ts    |  24 +-
 .../src/hooks/mutations/task/use-import-tasks.ts   |   4 +-
 apps/web/src/hooks/mutations/task/use-move-task.ts |   6 +
 apps/web/src/hooks/mutations/use-sign-out.test.ts  |  69 ++-
 apps/web/src/hooks/project-message-handler.ts      |  91 +++-
 .../use-get-custom-field-filter-values.ts          |   1 +
 .../use-get-custom-field-values-by-project.ts      |   1 +
 .../hooks/queries/personal-work-refresh.test.tsx   |   6 +
 .../queries/project/use-get-public-project.ts      |  11 +-
 .../src/hooks/queries/task/use-get-tasks.test.tsx  |  49 ++
 .../workspace-users/use-get-workspace-users.ts     |   6 +-
 .../src/hooks/use-custom-field-filters.test.tsx    |  44 +-
 .../src/hooks/use-project-websocket-cache.test.tsx |  85 +++-
 .../hooks/use-project-websocket-relations.test.tsx |  15 +
 .../hooks/use-user-websocket-lifecycle.test.tsx    |  42 ++
 apps/web/src/hooks/use-user-websocket.ts           |   2 +
 apps/web/src/lib/due-date-status.test.ts           |  41 +-
 apps/web/src/lib/due-date-status.ts                |  43 +-
 apps/web/src/lib/format.ts                         |  11 +-
 apps/web/src/lib/pull-request.ts                   |   7 +
 apps/web/src/lib/relative-due-date.test.ts         |   4 +
 apps/web/src/lib/relative-due-date.ts              |   4 +-
 apps/web/src/lib/shortcuts/registry.test.ts        |   7 +
 apps/web/src/lib/shortcuts/registry.ts             |   3 +-
 apps/web/src/lib/task-filters/count-values.test.ts |  13 +
 apps/web/src/lib/task-filters/count-values.ts      |   2 +-
 apps/web/src/lib/upload-draft-asset.ts             |   1 +
 apps/web/src/lib/upload-task-image.test.ts         |   4 +
 apps/web/src/lib/upload-task-image.ts              |   1 +
 .../$workspaceId/project/$projectId/backlog.tsx    |   1 +
 .../$workspaceId/project/$projectId/board.tsx      |   1 +
 .../$workspaceId/project/$projectId/calendar.tsx   |   1 +
 .../$projectId/plugin.$pluginId.$viewId.tsx        |   1 +
 .../routes/invitation/accept.$inviteId.test.tsx    |   7 +
 .../web/src/routes/invitation/accept.$inviteId.tsx |   2 +-
 .../src/routes/public-project.$projectId.test.tsx  |  63 ++-
 apps/web/src/routes/public-project.$projectId.tsx  |  38 +-
 apps/web/src/test/setup.ts                         |   5 +
 apps/web/src/types/task/index.ts                   |   1 +
 apps/web/vite.config.ts                            |   6 +-
 apps/web/vitest.config.ts                          |   6 +
 .../sync-upstream-2026-12-25/approvals.md          |   2 +-
 .../sync-upstream-2026-12-25/feature-progress.md   |  10 +-
 .../sync-upstream-2026-12-25/state.json            | 271 ++++++-----
 176 files changed, 3719 insertions(+), 1364 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/nginx.main.conf
- apps/web/src/components/activity/comment-card.test.tsx
- apps/web/src/components/activity/comment-card.tsx
- apps/web/src/components/activity/comment-editor.tsx
- apps/web/src/components/backlog-list-view/backlog-task-row.tsx
- apps/web/src/components/backlog-list-view/get-backlog-destination.ts
- apps/web/src/components/backlog-list-view/use-move-all-planned.ts
- apps/web/src/components/bulk-selection/bulk-bar.test.tsx
- apps/web/src/components/bulk-selection/use-bulk-actions.ts
- apps/web/src/components/common/option-menu/option-menu.test.tsx
- apps/web/src/components/common/option-menu/option-menu.tsx
- apps/web/src/components/custom-fields/custom-field-chip.test.tsx
- apps/web/src/components/custom-fields/parse-multiselect.test.ts
- apps/web/src/components/custom-fields/parse-multiselect.ts
- apps/web/src/components/custom-fields/text-field-editor.tsx
- apps/web/src/components/editor/bubble-link-editor.tsx
- apps/web/src/components/external-links/external-links-accordion.test.tsx
- apps/web/src/components/external-links/external-links-accordion.tsx
- apps/web/src/components/home/build-week.test.ts
- apps/web/src/components/home/build-week.ts
- apps/web/src/components/kanban-board/column/column-header.test.tsx
- apps/web/src/components/kanban-board/column/column-header.tsx
- apps/web/src/components/kanban-board/column/index.tsx
- apps/web/src/components/kanban-board/drag-preview/test-board.ts
- apps/web/src/components/kanban-board/task-card-context-menu/due-date-submenu.tsx
- apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.test.tsx
- apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.tsx
- apps/web/src/components/kanban-board/task-card.test.tsx
- apps/web/src/components/kanban-board/task-card/index.tsx
- apps/web/src/components/kanban-board/task-card/task-card-content.tsx
- apps/web/src/components/list-view/task-row.tsx
- apps/web/src/components/my-work/due-bucket.ts
- apps/web/src/components/my-work/due-date-text.tsx
- apps/web/src/components/my-work/group-assigned-tasks.test.ts
- apps/web/src/components/project/columns/add-column-row.tsx
- apps/web/src/components/project/columns/column-list.test.tsx
- apps/web/src/components/project/custom-fields/field-dialog/add-option-input.tsx
- apps/web/src/components/project/custom-fields/field-dialog/custom-field-dialog.test.tsx
- apps/web/src/components/project/inline-name-input.tsx
- apps/web/src/components/project/sync-rules/label-rule-editor.tsx
- apps/web/src/components/project/task-filters/active-filters-bar.test.tsx
- apps/web/src/components/project/task-filters/active-filters-bar.tsx
- apps/web/src/components/project/task-filters/format-date-condition.test.ts
- apps/web/src/components/project/task-filters/use-filter-shortcuts.test.tsx
- apps/web/src/components/project/task-filters/use-filter-shortcuts.ts
- apps/web/src/components/project/tasks-import-export/export-tasks-row.tsx
- apps/web/src/components/project/tasks-import-export/import-tasks-dialog.tsx
- apps/web/src/components/project/tasks-import-export/tasks-import-file.test.ts
- apps/web/src/components/project/tasks-import-export/tasks-import-file.ts
- apps/web/src/components/project/toolbar/project-toolbar.tsx
- apps/web/src/components/public-project/kanban-view.tsx
- apps/web/src/components/public-project/list-view.tsx
- apps/web/src/components/public-project/task-card.tsx
- apps/web/src/components/public-project/task-detail-modal.test.tsx
- apps/web/src/components/public-project/task-detail-modal.tsx
- apps/web/src/components/public-project/task-row.tsx
- apps/web/src/components/shared/modals/archive-tasks-modal.test.tsx
- apps/web/src/components/shared/modals/create-task-modal.test.tsx
- apps/web/src/components/shared/modals/create-task-modal.tsx
- apps/web/src/components/shared/modals/initial-task-column.ts
- apps/web/src/components/task-chips/due-date-chip.tsx
- apps/web/src/components/task/custom-fields/use-task-custom-fields.test.ts
- apps/web/src/components/task/custom-fields/use-task-custom-fields.ts
- apps/web/src/components/task/extensions/mention-list.test.tsx
- apps/web/src/components/task/extensions/mention-list.tsx
- apps/web/src/components/task/menus/status-menu-options.ts
- apps/web/src/components/task/properties/use-task-properties.ts
- apps/web/src/components/task/sections/task-reference-row.tsx
- apps/web/src/components/task/subtask-row.tsx
- apps/web/src/components/task/task-action-target.ts
- apps/web/src/components/task/task-description.tsx
- apps/web/src/components/task/task-details-content.test.tsx
- apps/web/src/components/task/task-details-content.tsx
- apps/web/src/components/task/task-due-date-popover.tsx
- apps/web/src/components/task/task-pull-requests/index.test.tsx
- apps/web/src/components/task/task-pull-requests/index.tsx
- apps/web/src/components/task/task-pull-requests/pull-request-row.tsx
- apps/web/src/components/task/task-shortcuts.test.tsx
- apps/web/src/components/task/task-shortcuts.tsx
- apps/web/src/components/task/task-start-date-popover.tsx
- apps/web/src/components/task/task-subtasks.test.tsx
- apps/web/src/components/task/task-subtasks.tsx
- apps/web/src/fetchers/activity/get-activites-by-task-id.ts
- apps/web/src/fetchers/activity/get-workspace-activities.ts
- apps/web/src/fetchers/admin/get-admin-webhook-deliveries.ts
- apps/web/src/fetchers/admin/get-admin-workspace-members.ts
- apps/web/src/fetchers/admin/get-admin-workspace-roles.ts
- apps/web/src/fetchers/calendar-feed.ts
- apps/web/src/fetchers/column/get-columns.ts
- apps/web/src/fetchers/custom-field/get-custom-field-filter-values.ts
- apps/web/src/fetchers/custom-field/get-custom-field-values-by-project.ts
- apps/web/src/fetchers/custom-field/get-custom-field-values-by-task.ts
- apps/web/src/fetchers/custom-field/get-custom-fields-by-project.ts
- apps/web/src/fetchers/external-link/get-external-links.ts
- apps/web/src/fetchers/invitation/get-pending-invitations.ts
- apps/web/src/fetchers/label/get-label-by-workspace.ts
- apps/web/src/fetchers/label/get-labels-by-task.ts
- apps/web/src/fetchers/notification/get-notifications.ts
- apps/web/src/fetchers/project/background.test.ts
- apps/web/src/fetchers/project/background.ts
- apps/web/src/fetchers/project/get-projects.ts
- apps/web/src/fetchers/search/global-search.ts
- apps/web/src/fetchers/task-relation/create-task-relation.ts
- apps/web/src/fetchers/task-relation/get-project-task-relations.ts
- apps/web/src/fetchers/task-relation/get-task-relations.ts
- apps/web/src/fetchers/task/create-task.test.ts
- apps/web/src/fetchers/task/create-task.ts
- apps/web/src/fetchers/task/description-pages.test.ts
- apps/web/src/fetchers/task/get-assigned-tasks.ts
- apps/web/src/fetchers/task/get-description-matches.ts
- apps/web/src/fetchers/task/get-description-pages.ts
- apps/web/src/fetchers/task/load-board-pages.test.ts
- apps/web/src/fetchers/task/load-board-pages.ts
- apps/web/src/fetchers/time-entry/get-time-entries.ts
- apps/web/src/fetchers/workflow-rule/get-workflow-rules.ts
- apps/web/src/fetchers/workspace-user/get-active-workspace-users.ts
- apps/web/src/fetchers/workspace-user/get-project-members.ts
- apps/web/src/fetchers/workspace-user/get-workspace-project-access.ts
- apps/web/src/hooks/mutations/custom-field/use-set-custom-field-value.ts
- apps/web/src/hooks/mutations/task-relation/invalidate-relation-task-project.ts
- apps/web/src/hooks/mutations/task-relation/use-create-task-relation.test.tsx
- apps/web/src/hooks/mutations/task-relation/use-create-task-relation.ts
- apps/web/src/hooks/mutations/task-relation/use-delete-task-relation.test.tsx
- apps/web/src/hooks/mutations/task-relation/use-delete-task-relation.ts
- apps/web/src/hooks/mutations/task/remove-task-from-project.test.ts
- apps/web/src/hooks/mutations/task/remove-task-from-project.ts
- apps/web/src/hooks/mutations/task/remove-task-from-relations.test.ts
- apps/web/src/hooks/mutations/task/remove-task-from-relations.ts
- apps/web/src/hooks/mutations/task/use-bulk-operations.test.tsx
- apps/web/src/hooks/mutations/task/use-bulk-operations.ts
- apps/web/src/hooks/mutations/task/use-create-task.ts
- apps/web/src/hooks/mutations/task/use-delete-task.test.tsx
- apps/web/src/hooks/mutations/task/use-delete-task.ts
- apps/web/src/hooks/mutations/task/use-import-tasks.ts
- apps/web/src/hooks/mutations/task/use-move-task.ts
- apps/web/src/hooks/mutations/use-sign-out.test.ts
- apps/web/src/hooks/project-message-handler.ts
- apps/web/src/hooks/queries/custom-field/use-get-custom-field-filter-values.ts
- apps/web/src/hooks/queries/custom-field/use-get-custom-field-values-by-project.ts
- apps/web/src/hooks/queries/personal-work-refresh.test.tsx
- apps/web/src/hooks/queries/project/use-get-public-project.ts
- apps/web/src/hooks/queries/task/use-get-tasks.test.tsx
- apps/web/src/hooks/queries/workspace-users/use-get-workspace-users.ts
- apps/web/src/hooks/use-custom-field-filters.test.tsx
- apps/web/src/hooks/use-project-websocket-cache.test.tsx
- apps/web/src/hooks/use-project-websocket-relations.test.tsx
- apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
- apps/web/src/hooks/use-user-websocket.ts
- apps/web/src/lib/due-date-status.test.ts
- apps/web/src/lib/due-date-status.ts
- apps/web/src/lib/format.ts
- apps/web/src/lib/pull-request.ts
- apps/web/src/lib/relative-due-date.test.ts
- apps/web/src/lib/relative-due-date.ts
- apps/web/src/lib/shortcuts/registry.test.ts
- apps/web/src/lib/shortcuts/registry.ts
- apps/web/src/lib/task-filters/count-values.test.ts
- apps/web/src/lib/task-filters/count-values.ts
- apps/web/src/lib/upload-draft-asset.ts
- apps/web/src/lib/upload-task-image.test.ts
- apps/web/src/lib/upload-task-image.ts
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.tsx
- apps/web/src/routes/invitation/accept.$inviteId.test.tsx
- apps/web/src/routes/invitation/accept.$inviteId.tsx
- apps/web/src/routes/public-project.$projectId.test.tsx
- apps/web/src/routes/public-project.$projectId.tsx
- apps/web/src/test/setup.ts
- apps/web/src/types/task/index.ts
- apps/web/vite.config.ts
- apps/web/vitest.config.ts
- apps/web/src/components/kanban-board/column/column-context-menu.test.tsx
- apps/web/src/components/kanban-board/guard-board-context-menu.ts
- apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu-items.tsx
- apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu.test.tsx
- apps/web/src/components/kanban-board/task-card-context-menu/task-labels-context-menu.tsx
- apps/web/src/components/project/task-filters/use-task-filter-options.test.tsx
- apps/web/src/components/project/tasks-import-export/task-transfers.test.tsx
- apps/web/src/components/shared/modals/add-created-task.ts
- apps/web/src/components/shared/modals/create-task-status-picker.tsx
- apps/web/src/components/task-chips/due-date-chip.test.tsx
- apps/web/src/components/task-chips/task-parent-indicators.test.tsx
- apps/web/src/components/task-chips/task-parent-indicators.tsx
- apps/web/src/components/task/subtask-link-picker.test.tsx
- apps/web/src/components/task/subtask-link-picker.tsx
- apps/web/src/components/task/task-parent-link.tsx
- apps/web/src/fetchers/custom-field/is-field-value.ts
- apps/web/src/fetchers/external-link/is-external-link.ts
- apps/web/src/fetchers/label/is-label.ts
- apps/web/src/fetchers/list-responses.test.ts
- apps/web/src/fetchers/require-record-list.ts
- apps/web/src/fetchers/task-relation/create-task-relation.test.ts
- apps/web/src/fetchers/task/board-page.ts
- apps/web/src/fetchers/task/prepare-board-page.ts
- apps/web/src/hooks/mutations/task/bulk-delete-error.ts
- apps/web/src/hooks/mutations/task/reconcile-deleted-tasks.ts
- apps/web/src/hooks/mutations/task/use-move-task.test.tsx
- apps/web/src/hooks/queries/project/use-get-public-project.test.tsx
- apps/web/src/lib/format.test.ts
- apps/web/src/lib/initial-task-column.ts
- apps/web/src/lib/invalidate-project-field-values.ts
- apps/web/src/lib/refresh-parent-indicators.test.ts
- apps/web/src/lib/refresh-parent-indicators.ts
- apps/web/vite-plugins/react-compiler/index.ts
- apps/web/vite-plugins/react-compiler/transform-messages.ts
- apps/web/vite-plugins/react-compiler/transform-pool.test.ts
- apps/web/vite-plugins/react-compiler/transform-pool.ts
- apps/web/vite-plugins/react-compiler/transform-worker.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
