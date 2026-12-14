# P4 - Web surface: Git change report

Base SHA: 87c792ad057819943896fb5fd9450af0416dcc23

## git status
```
M  apps/web/nginx.kaneo.conf
M  apps/web/src/components/activity/comment-editor-image-upload.test.tsx
M  apps/web/src/components/activity/comment-editor-markdown-paste.test.tsx
M  apps/web/src/components/activity/comment-editor.tsx
A  apps/web/src/components/activity/index.test.tsx
M  apps/web/src/components/activity/index.tsx
M  apps/web/src/components/admin/admin-page-access.test.ts
M  apps/web/src/components/admin/admin-page-access.ts
M  apps/web/src/components/admin/user-management/edit-user-dialog.tsx
M  apps/web/src/components/admin/user-management/user-management-panel.tsx
A  apps/web/src/components/backlog-list-view/backlog-toolbar-actions.test.tsx
M  apps/web/src/components/backlog-list-view/backlog-toolbar-actions.tsx
A  apps/web/src/components/backlog-list-view/get-backlog-destination.ts
M  apps/web/src/components/backlog-list-view/index.test.tsx
M  apps/web/src/components/backlog-list-view/index.tsx
M  apps/web/src/components/backlog-list-view/move-backlog-task.ts
A  apps/web/src/components/backlog-list-view/use-move-all-planned.ts
M  apps/web/src/components/bulk-selection/backlog-bulk-toolbar.tsx
A  apps/web/src/components/bulk-selection/bulk-bar.test.tsx
M  apps/web/src/components/bulk-selection/bulk-bar.tsx
M  apps/web/src/components/bulk-selection/bulk-toolbar.tsx
M  apps/web/src/components/bulk-selection/use-bulk-actions.ts
M  apps/web/src/components/common/date-picker/parse-date-query.test.ts
M  apps/web/src/components/common/date-picker/parse-date-query.ts
A  apps/web/src/components/editor/use-mention-extensions.ts
A  apps/web/src/components/editor/use-slash-menu-flip.test.ts
A  apps/web/src/components/editor/use-slash-menu-flip.ts
A  apps/web/src/components/inbox/inbox-list.test.tsx
M  apps/web/src/components/inbox/inbox-list.tsx
M  apps/web/src/components/kanban-board/apply-reorder.ts
A  apps/web/src/components/kanban-board/can-replay-move.ts
A  apps/web/src/components/kanban-board/column-key.ts
M  apps/web/src/components/kanban-board/column/column-header.test.tsx
M  apps/web/src/components/kanban-board/column/column-header.tsx
M  apps/web/src/components/kanban-board/column/index.tsx
M  apps/web/src/components/kanban-board/drag-preview/find-task-column.ts
M  apps/web/src/components/kanban-board/drag-preview/get-hovered-other-column-id.ts
M  apps/web/src/components/kanban-board/drag-preview/get-preview-drop-placement.ts
M  apps/web/src/components/kanban-board/drag-preview/get-visual-task-placement.ts
M  apps/web/src/components/kanban-board/filtered-drag.test.tsx
M  apps/web/src/components/kanban-board/index.tsx
A  apps/web/src/components/kanban-board/legacy-column-moves.test.ts
M  apps/web/src/components/kanban-board/move-task.test.ts
M  apps/web/src/components/kanban-board/move-task.ts
M  apps/web/src/components/kanban-board/place-moved-task.test.ts
M  apps/web/src/components/kanban-board/place-moved-task.ts
M  apps/web/src/components/kanban-board/preview-board-moves.ts
M  apps/web/src/components/kanban-board/task-card.test.tsx
M  apps/web/src/components/kanban-board/task-card/index.tsx
M  apps/web/src/components/kanban-board/use-board-move-queue.ts
M  apps/web/src/components/list-view/focus.test.tsx
M  apps/web/src/components/list-view/index.test.tsx
M  apps/web/src/components/list-view/index.tsx
M  apps/web/src/components/list-view/keyboard.test.tsx
M  apps/web/src/components/list-view/list-column-section.tsx
M  apps/web/src/components/list-view/task-row.test.tsx
M  apps/web/src/components/list-view/task-row.tsx
M  apps/web/src/components/notification/notification-text.test.ts
M  apps/web/src/components/notification/notification-text.ts
M  apps/web/src/components/project/calendar-feeds/calendar-feed-row.tsx
M  apps/web/src/components/project/calendar-feeds/calendar-feed-settings.test.tsx
M  apps/web/src/components/project/calendar-feeds/calendar-feed-settings.tsx
M  apps/web/src/components/project/calendar-feeds/get-calendar-label-options.test.ts
M  apps/web/src/components/project/calendar-feeds/get-calendar-label-options.ts
M  apps/web/src/components/project/calendar-feeds/new-calendar-feed-form.tsx
A  apps/web/src/components/project/calendar-feeds/use-calendar-labels.ts
M  apps/web/src/components/project/task-filters/use-filter-subjects.tsx
M  apps/web/src/components/project/task-filters/use-task-filter-options.ts
M  apps/web/src/components/project/task-view-keys/task-selection.ts
M  apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.test.tsx
M  apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.ts
M  apps/web/src/components/project/task-view-keys/use-task-view-shortcuts.test.tsx
M  apps/web/src/components/project/task-view-keys/use-task-view-shortcuts.ts
M  apps/web/src/components/project/toolbar/use-project-task-view.ts
M  apps/web/src/components/public-project/kanban-view.tsx
M  apps/web/src/components/public-project/list-view.tsx
M  apps/web/src/components/settings/labels/labels-settings.tsx
M  apps/web/src/components/settings/nav/build-settings-nav.test.ts
M  apps/web/src/components/settings/notifications/channels/channels-section.test.tsx
M  apps/web/src/components/settings/notifications/channels/email-channel-row.tsx
M  apps/web/src/components/settings/notifications/notification-channels.ts
M  apps/web/src/components/settings/notifications/workspaces/get-workspace-rule-summary.test.ts
M  apps/web/src/components/settings/notifications/workspaces/get-workspace-rule-summary.ts
M  apps/web/src/components/settings/notifications/workspaces/workspace-rule-channel-row.tsx
M  apps/web/src/components/settings/notifications/workspaces/workspace-rule-form.tsx
M  apps/web/src/components/settings/notifications/workspaces/workspace-rule-row.tsx
M  apps/web/src/components/settings/notifications/workspaces/workspace-rule-state.ts
M  apps/web/src/components/settings/notifications/workspaces/workspaces-section.test.tsx
M  apps/web/src/components/settings/notifications/workspaces/workspaces-section.tsx
A  apps/web/src/components/settings/project-general/project-general-page.test.tsx
M  apps/web/src/components/settings/project-general/project-general-page.tsx
M  apps/web/src/components/settings/project-general/use-project-autosave.ts
A  apps/web/src/components/shared/modals/archive-tasks-modal.test.tsx
M  apps/web/src/components/shared/modals/archive-tasks-modal.tsx
M  apps/web/src/components/shared/modals/create-task-modal.test.tsx
M  apps/web/src/components/shared/modals/create-task-modal.tsx
A  apps/web/src/components/shared/modals/use-archive-tasks.ts
A  apps/web/src/components/task/extensions/mention-list.test.tsx
M  apps/web/src/components/task/extensions/mention-list.tsx
A  apps/web/src/components/task/extensions/mention-suggestion.test.tsx
M  apps/web/src/components/task/extensions/mention-suggestion.tsx
M  apps/web/src/components/task/format-tracked-duration.test.ts
M  apps/web/src/components/task/format-tracked-duration.ts
A  apps/web/src/components/task/properties/property-row.test.tsx
M  apps/web/src/components/task/properties/property-row.tsx
M  apps/web/src/components/task/subtask-row.tsx
M  apps/web/src/components/task/task-description-editor.tsx
M  apps/web/src/components/task/task-description-save.test.tsx
M  apps/web/src/components/task/task-description.test.tsx
M  apps/web/src/components/task/task-description.tsx
M  apps/web/src/components/task/task-subtasks.test.tsx
M  apps/web/src/components/task/task-subtasks.tsx
M  apps/web/src/components/task/task-title.test.tsx
M  apps/web/src/components/task/task-title.tsx
M  apps/web/src/components/task/use-toggle-task-completion.ts
M  apps/web/src/components/team/invite-team-member-modal.test.tsx
M  apps/web/src/components/ui/sheet.tsx
M  apps/web/src/fetchers/calendar-feed.ts
M  apps/web/src/fetchers/task/bulk-operation.ts
A  apps/web/src/fetchers/task/calendar-due-date.test.ts
A  apps/web/src/fetchers/task/compact-reorder-snapshot.ts
M  apps/web/src/fetchers/task/load-board-pages.test.ts
M  apps/web/src/fetchers/task/load-board-pages.ts
A  apps/web/src/fetchers/task/reorder-tasks.test.ts
M  apps/web/src/fetchers/task/reorder-tasks.ts
M  apps/web/src/fetchers/task/update-task-due-date.ts
M  apps/web/src/hooks/mutations/task/invalidate-bulk-task-status.ts
A  apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.test.tsx
M  apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.ts
A  apps/web/src/hooks/mutations/task/use-bulk-operations.test.tsx
M  apps/web/src/hooks/mutations/task/use-bulk-operations.ts
A  apps/web/src/hooks/mutations/task/use-list-task-move.ts
M  apps/web/src/hooks/mutations/task/use-reorder-tasks.test.tsx
M  apps/web/src/hooks/mutations/task/use-reorder-tasks.ts
M  apps/web/src/hooks/mutations/workspace-user/use-invite-workspace-user.ts
M  apps/web/src/hooks/project-message-handler.ts
M  apps/web/src/hooks/use-custom-field-filters.test.tsx
M  apps/web/src/hooks/use-project-websocket-cache.test.tsx
M  apps/web/src/hooks/use-task-filters-with-labels-support.ts
M  apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
M  apps/web/src/hooks/use-user-websocket.ts
M  apps/web/src/hooks/use-workspace-permission.ts
M  apps/web/src/index.css
M  apps/web/src/lib/auth-client.ts
A  apps/web/src/lib/board-column-keys.ts
M  apps/web/src/lib/i18n/get-locale-label.test.ts
M  apps/web/src/lib/i18n/get-locale-label.ts
A  apps/web/src/lib/invalidate-after-fetch.ts
M  apps/web/src/lib/invalidate-task-relations.test.ts
M  apps/web/src/lib/invalidate-task-relations.ts
A  apps/web/src/lib/is-composing.ts
M  apps/web/src/lib/patch-board-task.test.ts
M  apps/web/src/lib/patch-board-task.ts
A  apps/web/src/lib/refresh-workspaces-on-invitation-accept.test.ts
A  apps/web/src/lib/refresh-workspaces-on-invitation-accept.ts
M  apps/web/src/lib/task-filters/board-filters.ts
A  apps/web/src/lib/task-filters/expand-multiselect-filters.ts
M  apps/web/src/lib/task-filters/task-matches-filters.test.ts
M  apps/web/src/lib/task-filters/task-matches-filters.ts
A  apps/web/src/lib/task-reorder-limits.ts
M  apps/web/src/routes/_layout/_authenticated/dashboard/settings/projects/$projectId/general.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/labels.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/task/$taskId_.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/task/$taskId_.tsx
M  apps/web/src/routes/invitation/accept.$inviteId.test.tsx
M  apps/web/src/routes/invitation/accept.$inviteId.tsx
M  apps/web/src/store/backlog-bulk-selection.ts
M  apps/web/src/store/bulk-selection.test.ts
M  apps/web/src/store/bulk-selection.ts
A  apps/web/src/store/remove-from-selection.ts
 M docs/feature-development/sync-upstream-2026-12/approvals.md
 M docs/feature-development/sync-upstream-2026-12/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12/state.json
?? docs/feature-development/sync-upstream-2026-12/execution/p04.md
?? docs/feature-development/sync-upstream-2026-12/review/p04-ocr.json
?? docs/feature-development/sync-upstream-2026-12/review/p04-review.md
```

## git diff --stat 87c792ad057819943896fb5fd9450af0416dcc23
```
 apps/web/nginx.kaneo.conf                          |   2 +
 .../activity/comment-editor-image-upload.test.tsx  |  40 ++-
 .../comment-editor-markdown-paste.test.tsx         | 104 +++++++
 .../web/src/components/activity/comment-editor.tsx | 130 +++-----
 apps/web/src/components/activity/index.test.tsx    |  85 +++++
 apps/web/src/components/activity/index.tsx         |  10 +-
 .../src/components/admin/admin-page-access.test.ts |   8 +-
 apps/web/src/components/admin/admin-page-access.ts |   2 +-
 .../admin/user-management/edit-user-dialog.tsx     |   3 +
 .../user-management/user-management-panel.tsx      |   1 +
 .../backlog-toolbar-actions.test.tsx               | 274 ++++++++++++++++
 .../backlog-list-view/backlog-toolbar-actions.tsx  |  18 +-
 .../backlog-list-view/get-backlog-destination.ts   |  11 +
 .../components/backlog-list-view/index.test.tsx    | 281 ++++++++++++++++-
 .../web/src/components/backlog-list-view/index.tsx |  80 ++---
 .../backlog-list-view/move-backlog-task.ts         |  18 --
 .../backlog-list-view/use-move-all-planned.ts      | 161 ++++++++++
 .../bulk-selection/backlog-bulk-toolbar.tsx        |   5 +-
 .../components/bulk-selection/bulk-bar.test.tsx    | 231 ++++++++++++++
 .../web/src/components/bulk-selection/bulk-bar.tsx |  19 +-
 .../src/components/bulk-selection/bulk-toolbar.tsx |   5 +-
 .../components/bulk-selection/use-bulk-actions.ts  |  60 ++--
 .../common/date-picker/parse-date-query.test.ts    |   8 +
 .../common/date-picker/parse-date-query.ts         |  10 +-
 .../components/editor/use-mention-extensions.ts    |  52 ++++
 .../components/editor/use-slash-menu-flip.test.ts  |  66 ++++
 .../src/components/editor/use-slash-menu-flip.ts   |  63 ++++
 apps/web/src/components/inbox/inbox-list.test.tsx  |  80 +++++
 apps/web/src/components/inbox/inbox-list.tsx       |  22 +-
 .../src/components/kanban-board/apply-reorder.ts   |  45 ++-
 .../src/components/kanban-board/can-replay-move.ts |  40 +++
 apps/web/src/components/kanban-board/column-key.ts |  19 ++
 .../kanban-board/column/column-header.test.tsx     |  39 ++-
 .../kanban-board/column/column-header.tsx          |  46 +--
 .../src/components/kanban-board/column/index.tsx   |  35 +--
 .../kanban-board/drag-preview/find-task-column.ts  |  16 +-
 .../drag-preview/get-hovered-other-column-id.ts    |   3 +-
 .../drag-preview/get-preview-drop-placement.ts     |   2 +
 .../drag-preview/get-visual-task-placement.ts      |   3 +-
 .../components/kanban-board/filtered-drag.test.tsx | 226 +++++++++++++-
 apps/web/src/components/kanban-board/index.tsx     | 117 +++++--
 .../kanban-board/legacy-column-moves.test.ts       |  89 ++++++
 .../src/components/kanban-board/move-task.test.ts  |  56 +++-
 apps/web/src/components/kanban-board/move-task.ts  |  41 +--
 .../kanban-board/place-moved-task.test.ts          |  57 ++++
 .../components/kanban-board/place-moved-task.ts    |  71 ++++-
 .../components/kanban-board/preview-board-moves.ts |  12 +-
 .../src/components/kanban-board/task-card.test.tsx |   7 +
 .../components/kanban-board/task-card/index.tsx    |   2 +-
 .../kanban-board/use-board-move-queue.ts           |   4 +
 apps/web/src/components/list-view/focus.test.tsx   |  19 ++
 apps/web/src/components/list-view/index.test.tsx   |  52 +++-
 apps/web/src/components/list-view/index.tsx        | 186 ++++-------
 .../web/src/components/list-view/keyboard.test.tsx |  12 +
 .../components/list-view/list-column-section.tsx   |  10 +-
 .../web/src/components/list-view/task-row.test.tsx |  20 ++
 apps/web/src/components/list-view/task-row.tsx     |  12 +-
 .../notification/notification-text.test.ts         |  27 ++
 .../components/notification/notification-text.ts   |  42 ++-
 .../project/calendar-feeds/calendar-feed-row.tsx   |   4 +-
 .../calendar-feeds/calendar-feed-settings.test.tsx |  75 +++--
 .../calendar-feeds/calendar-feed-settings.tsx      |   4 +-
 .../get-calendar-label-options.test.ts             |  22 +-
 .../calendar-feeds/get-calendar-label-options.ts   |  14 +-
 .../calendar-feeds/new-calendar-feed-form.tsx      |   7 +-
 .../project/calendar-feeds/use-calendar-labels.ts  |  25 ++
 .../project/task-filters/use-filter-subjects.tsx   |  63 ++--
 .../task-filters/use-task-filter-options.ts        |  14 +-
 .../project/task-view-keys/task-selection.ts       |   5 +-
 .../use-task-action-shortcuts.test.tsx             |  33 ++
 .../task-view-keys/use-task-action-shortcuts.ts    |  13 +-
 .../use-task-view-shortcuts.test.tsx               |   4 +-
 .../task-view-keys/use-task-view-shortcuts.ts      |  13 +-
 .../project/toolbar/use-project-task-view.ts       |  23 +-
 .../src/components/public-project/kanban-view.tsx  |   6 +-
 .../src/components/public-project/list-view.tsx    |   6 +-
 .../components/settings/labels/labels-settings.tsx |   7 +-
 .../settings/nav/build-settings-nav.test.ts        |   8 +-
 .../channels/channels-section.test.tsx             |  27 ++
 .../notifications/channels/email-channel-row.tsx   |  14 +-
 .../notifications/notification-channels.ts         |   1 +
 .../workspaces/get-workspace-rule-summary.test.ts  |  11 +-
 .../workspaces/get-workspace-rule-summary.ts       |   8 +-
 .../workspaces/workspace-rule-channel-row.tsx      |   9 +-
 .../workspaces/workspace-rule-form.tsx             |   5 +-
 .../workspaces/workspace-rule-row.tsx              |  23 +-
 .../workspaces/workspace-rule-state.ts             |  13 +-
 .../workspaces/workspaces-section.test.tsx         | 215 ++++++++++++-
 .../workspaces/workspaces-section.tsx              |   3 +
 .../project-general/project-general-page.test.tsx  | 169 ++++++++++
 .../project-general/project-general-page.tsx       |   2 +-
 .../project-general/use-project-autosave.ts        |  27 +-
 .../shared/modals/archive-tasks-modal.test.tsx     |  93 ++++++
 .../shared/modals/archive-tasks-modal.tsx          |  25 +-
 .../shared/modals/create-task-modal.test.tsx       | 150 +++++++++
 .../components/shared/modals/create-task-modal.tsx |  85 ++---
 .../components/shared/modals/use-archive-tasks.ts  | 120 +++++++
 .../task/extensions/mention-list.test.tsx          |  81 +++++
 .../components/task/extensions/mention-list.tsx    |  30 +-
 .../task/extensions/mention-suggestion.test.tsx    |  62 ++++
 .../task/extensions/mention-suggestion.tsx         |  43 ++-
 .../task/format-tracked-duration.test.ts           |   5 +
 .../src/components/task/format-tracked-duration.ts |   5 +-
 .../task/properties/property-row.test.tsx          |  21 ++
 .../components/task/properties/property-row.tsx    |   4 +-
 apps/web/src/components/task/subtask-row.tsx       |  17 +-
 .../components/task/task-description-editor.tsx    |   2 +-
 .../components/task/task-description-save.test.tsx |  15 +
 .../src/components/task/task-description.test.tsx  | 142 ++++++++-
 apps/web/src/components/task/task-description.tsx  | 100 +++---
 .../web/src/components/task/task-subtasks.test.tsx | 117 +++++--
 apps/web/src/components/task/task-subtasks.tsx     |   4 +-
 apps/web/src/components/task/task-title.test.tsx   |  18 ++
 apps/web/src/components/task/task-title.tsx        |   3 +-
 .../components/task/use-toggle-task-completion.ts  |  18 +-
 .../team/invite-team-member-modal.test.tsx         |  27 ++
 apps/web/src/components/ui/sheet.tsx               |   2 +-
 apps/web/src/fetchers/calendar-feed.ts             |   6 +
 apps/web/src/fetchers/task/bulk-operation.ts       |  32 +-
 .../src/fetchers/task/calendar-due-date.test.ts    |  48 +++
 .../src/fetchers/task/compact-reorder-snapshot.ts  |  18 ++
 .../web/src/fetchers/task/load-board-pages.test.ts |  54 ++++
 apps/web/src/fetchers/task/load-board-pages.ts     |  14 +-
 apps/web/src/fetchers/task/reorder-tasks.test.ts   |  48 +++
 apps/web/src/fetchers/task/reorder-tasks.ts        |  15 +-
 apps/web/src/fetchers/task/update-task-due-date.ts |   3 +
 .../mutations/task/invalidate-bulk-task-status.ts  |  70 ++++-
 .../mutations/task/use-bulk-archive-tasks.test.tsx | 276 +++++++++++++++++
 .../hooks/mutations/task/use-bulk-archive-tasks.ts |  33 +-
 .../mutations/task/use-bulk-operations.test.tsx    | 105 +++++++
 .../hooks/mutations/task/use-bulk-operations.ts    |  69 ++---
 .../src/hooks/mutations/task/use-list-task-move.ts |  98 ++++++
 .../mutations/task/use-reorder-tasks.test.tsx      |  34 ++
 .../src/hooks/mutations/task/use-reorder-tasks.ts  |  18 +-
 .../workspace-user/use-invite-workspace-user.ts    |   2 +
 apps/web/src/hooks/project-message-handler.ts      |  62 ++--
 .../src/hooks/use-custom-field-filters.test.tsx    | 345 +++++++++++++++++++++
 .../src/hooks/use-project-websocket-cache.test.tsx |  80 +++++
 .../hooks/use-task-filters-with-labels-support.ts  |  39 +--
 .../hooks/use-user-websocket-lifecycle.test.tsx    |  73 +++++
 apps/web/src/hooks/use-user-websocket.ts           |  15 +
 apps/web/src/hooks/use-workspace-permission.ts     |   4 +-
 apps/web/src/index.css                             |   5 +-
 apps/web/src/lib/auth-client.ts                    |   2 +
 apps/web/src/lib/board-column-keys.ts              |  21 ++
 apps/web/src/lib/i18n/get-locale-label.test.ts     |   6 +
 apps/web/src/lib/i18n/get-locale-label.ts          |   6 +-
 apps/web/src/lib/invalidate-after-fetch.ts         |  24 ++
 apps/web/src/lib/invalidate-task-relations.test.ts | 104 +++++++
 apps/web/src/lib/invalidate-task-relations.ts      |  43 ++-
 apps/web/src/lib/is-composing.ts                   |   4 +
 apps/web/src/lib/patch-board-task.test.ts          |  44 ++-
 apps/web/src/lib/patch-board-task.ts               |  41 ++-
 ...refresh-workspaces-on-invitation-accept.test.ts |  64 ++++
 .../lib/refresh-workspaces-on-invitation-accept.ts |  18 ++
 apps/web/src/lib/task-filters/board-filters.ts     |   1 +
 .../lib/task-filters/expand-multiselect-filters.ts |  90 ++++++
 .../lib/task-filters/task-matches-filters.test.ts  |  69 ++++-
 .../src/lib/task-filters/task-matches-filters.ts   |  17 +-
 apps/web/src/lib/task-reorder-limits.ts            |   2 +
 .../settings/projects/$projectId/general.tsx       |   1 +
 .../dashboard/settings/workspace/labels.test.tsx   |  16 +
 .../$workspaceId/project/$projectId/backlog.tsx    |  62 +---
 .../$workspaceId/project/$projectId/board.test.tsx |  48 ++-
 .../$workspaceId/project/$projectId/board.tsx      |   7 +
 .../project/$projectId/task/$taskId_.test.tsx      |  49 ++-
 .../project/$projectId/task/$taskId_.tsx           |  43 ++-
 .../routes/invitation/accept.$inviteId.test.tsx    |  62 +++-
 .../web/src/routes/invitation/accept.$inviteId.tsx |  26 +-
 apps/web/src/store/backlog-bulk-selection.ts       |  43 ++-
 apps/web/src/store/bulk-selection.test.ts          |  46 +++
 apps/web/src/store/bulk-selection.ts               |  43 ++-
 apps/web/src/store/remove-from-selection.ts        |  44 +++
 .../sync-upstream-2026-12/approvals.md             |   2 +-
 .../sync-upstream-2026-12/feature-progress.md      |  10 +-
 .../sync-upstream-2026-12/state.json               | 308 +++++++++---------
 176 files changed, 6919 insertions(+), 1234 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/nginx.kaneo.conf
- apps/web/src/components/activity/comment-editor-image-upload.test.tsx
- apps/web/src/components/activity/comment-editor-markdown-paste.test.tsx
- apps/web/src/components/activity/comment-editor.tsx
- apps/web/src/components/activity/index.test.tsx
- apps/web/src/components/activity/index.tsx
- apps/web/src/components/admin/admin-page-access.test.ts
- apps/web/src/components/admin/admin-page-access.ts
- apps/web/src/components/admin/user-management/edit-user-dialog.tsx
- apps/web/src/components/admin/user-management/user-management-panel.tsx
- apps/web/src/components/backlog-list-view/backlog-toolbar-actions.test.tsx
- apps/web/src/components/backlog-list-view/backlog-toolbar-actions.tsx
- apps/web/src/components/backlog-list-view/get-backlog-destination.ts
- apps/web/src/components/backlog-list-view/index.test.tsx
- apps/web/src/components/backlog-list-view/index.tsx
- apps/web/src/components/backlog-list-view/move-backlog-task.ts
- apps/web/src/components/backlog-list-view/use-move-all-planned.ts
- apps/web/src/components/bulk-selection/backlog-bulk-toolbar.tsx
- apps/web/src/components/bulk-selection/bulk-bar.test.tsx
- apps/web/src/components/bulk-selection/bulk-bar.tsx
- apps/web/src/components/bulk-selection/bulk-toolbar.tsx
- apps/web/src/components/bulk-selection/use-bulk-actions.ts
- apps/web/src/components/common/date-picker/parse-date-query.test.ts
- apps/web/src/components/common/date-picker/parse-date-query.ts
- apps/web/src/components/editor/use-mention-extensions.ts
- apps/web/src/components/editor/use-slash-menu-flip.test.ts
- apps/web/src/components/editor/use-slash-menu-flip.ts
- apps/web/src/components/inbox/inbox-list.test.tsx
- apps/web/src/components/inbox/inbox-list.tsx
- apps/web/src/components/kanban-board/apply-reorder.ts
- apps/web/src/components/kanban-board/can-replay-move.ts
- apps/web/src/components/kanban-board/column-key.ts
- apps/web/src/components/kanban-board/column/column-header.test.tsx
- apps/web/src/components/kanban-board/column/column-header.tsx
- apps/web/src/components/kanban-board/column/index.tsx
- apps/web/src/components/kanban-board/drag-preview/find-task-column.ts
- apps/web/src/components/kanban-board/drag-preview/get-hovered-other-column-id.ts
- apps/web/src/components/kanban-board/drag-preview/get-preview-drop-placement.ts
- apps/web/src/components/kanban-board/drag-preview/get-visual-task-placement.ts
- apps/web/src/components/kanban-board/filtered-drag.test.tsx
- apps/web/src/components/kanban-board/index.tsx
- apps/web/src/components/kanban-board/legacy-column-moves.test.ts
- apps/web/src/components/kanban-board/move-task.test.ts
- apps/web/src/components/kanban-board/move-task.ts
- apps/web/src/components/kanban-board/place-moved-task.test.ts
- apps/web/src/components/kanban-board/place-moved-task.ts
- apps/web/src/components/kanban-board/preview-board-moves.ts
- apps/web/src/components/kanban-board/task-card.test.tsx
- apps/web/src/components/kanban-board/task-card/index.tsx
- apps/web/src/components/kanban-board/use-board-move-queue.ts
- apps/web/src/components/list-view/focus.test.tsx
- apps/web/src/components/list-view/index.test.tsx
- apps/web/src/components/list-view/index.tsx
- apps/web/src/components/list-view/keyboard.test.tsx
- apps/web/src/components/list-view/list-column-section.tsx
- apps/web/src/components/list-view/task-row.test.tsx
- apps/web/src/components/list-view/task-row.tsx
- apps/web/src/components/notification/notification-text.test.ts
- apps/web/src/components/notification/notification-text.ts
- apps/web/src/components/project/calendar-feeds/calendar-feed-row.tsx
- apps/web/src/components/project/calendar-feeds/calendar-feed-settings.test.tsx
- apps/web/src/components/project/calendar-feeds/calendar-feed-settings.tsx
- apps/web/src/components/project/calendar-feeds/get-calendar-label-options.test.ts
- apps/web/src/components/project/calendar-feeds/get-calendar-label-options.ts
- apps/web/src/components/project/calendar-feeds/new-calendar-feed-form.tsx
- apps/web/src/components/project/calendar-feeds/use-calendar-labels.ts
- apps/web/src/components/project/task-filters/use-filter-subjects.tsx
- apps/web/src/components/project/task-filters/use-task-filter-options.ts
- apps/web/src/components/project/task-view-keys/task-selection.ts
- apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.test.tsx
- apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.ts
- apps/web/src/components/project/task-view-keys/use-task-view-shortcuts.test.tsx
- apps/web/src/components/project/task-view-keys/use-task-view-shortcuts.ts
- apps/web/src/components/project/toolbar/use-project-task-view.ts
- apps/web/src/components/public-project/kanban-view.tsx
- apps/web/src/components/public-project/list-view.tsx
- apps/web/src/components/settings/labels/labels-settings.tsx
- apps/web/src/components/settings/nav/build-settings-nav.test.ts
- apps/web/src/components/settings/notifications/channels/channels-section.test.tsx
- apps/web/src/components/settings/notifications/channels/email-channel-row.tsx
- apps/web/src/components/settings/notifications/notification-channels.ts
- apps/web/src/components/settings/notifications/workspaces/get-workspace-rule-summary.test.ts
- apps/web/src/components/settings/notifications/workspaces/get-workspace-rule-summary.ts
- apps/web/src/components/settings/notifications/workspaces/workspace-rule-channel-row.tsx
- apps/web/src/components/settings/notifications/workspaces/workspace-rule-form.tsx
- apps/web/src/components/settings/notifications/workspaces/workspace-rule-row.tsx
- apps/web/src/components/settings/notifications/workspaces/workspace-rule-state.ts
- apps/web/src/components/settings/notifications/workspaces/workspaces-section.test.tsx
- apps/web/src/components/settings/notifications/workspaces/workspaces-section.tsx
- apps/web/src/components/settings/project-general/project-general-page.test.tsx
- apps/web/src/components/settings/project-general/project-general-page.tsx
- apps/web/src/components/settings/project-general/use-project-autosave.ts
- apps/web/src/components/shared/modals/archive-tasks-modal.test.tsx
- apps/web/src/components/shared/modals/archive-tasks-modal.tsx
- apps/web/src/components/shared/modals/create-task-modal.test.tsx
- apps/web/src/components/shared/modals/create-task-modal.tsx
- apps/web/src/components/shared/modals/use-archive-tasks.ts
- apps/web/src/components/task/extensions/mention-list.test.tsx
- apps/web/src/components/task/extensions/mention-list.tsx
- apps/web/src/components/task/extensions/mention-suggestion.test.tsx
- apps/web/src/components/task/extensions/mention-suggestion.tsx
- apps/web/src/components/task/format-tracked-duration.test.ts
- apps/web/src/components/task/format-tracked-duration.ts
- apps/web/src/components/task/properties/property-row.test.tsx
- apps/web/src/components/task/properties/property-row.tsx
- apps/web/src/components/task/subtask-row.tsx
- apps/web/src/components/task/task-description-editor.tsx
- apps/web/src/components/task/task-description-save.test.tsx
- apps/web/src/components/task/task-description.test.tsx
- apps/web/src/components/task/task-description.tsx
- apps/web/src/components/task/task-subtasks.test.tsx
- apps/web/src/components/task/task-subtasks.tsx
- apps/web/src/components/task/task-title.test.tsx
- apps/web/src/components/task/task-title.tsx
- apps/web/src/components/task/use-toggle-task-completion.ts
- apps/web/src/components/team/invite-team-member-modal.test.tsx
- apps/web/src/components/ui/sheet.tsx
- apps/web/src/fetchers/calendar-feed.ts
- apps/web/src/fetchers/task/bulk-operation.ts
- apps/web/src/fetchers/task/calendar-due-date.test.ts
- apps/web/src/fetchers/task/compact-reorder-snapshot.ts
- apps/web/src/fetchers/task/load-board-pages.test.ts
- apps/web/src/fetchers/task/load-board-pages.ts
- apps/web/src/fetchers/task/reorder-tasks.test.ts
- apps/web/src/fetchers/task/reorder-tasks.ts
- apps/web/src/fetchers/task/update-task-due-date.ts
- apps/web/src/hooks/mutations/task/invalidate-bulk-task-status.ts
- apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.test.tsx
- apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.ts
- apps/web/src/hooks/mutations/task/use-bulk-operations.test.tsx
- apps/web/src/hooks/mutations/task/use-bulk-operations.ts
- apps/web/src/hooks/mutations/task/use-list-task-move.ts
- apps/web/src/hooks/mutations/task/use-reorder-tasks.test.tsx
- apps/web/src/hooks/mutations/task/use-reorder-tasks.ts
- apps/web/src/hooks/mutations/workspace-user/use-invite-workspace-user.ts
- apps/web/src/hooks/project-message-handler.ts
- apps/web/src/hooks/use-custom-field-filters.test.tsx
- apps/web/src/hooks/use-project-websocket-cache.test.tsx
- apps/web/src/hooks/use-task-filters-with-labels-support.ts
- apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
- apps/web/src/hooks/use-user-websocket.ts
- apps/web/src/hooks/use-workspace-permission.ts
- apps/web/src/index.css
- apps/web/src/lib/auth-client.ts
- apps/web/src/lib/board-column-keys.ts
- apps/web/src/lib/i18n/get-locale-label.test.ts
- apps/web/src/lib/i18n/get-locale-label.ts
- apps/web/src/lib/invalidate-after-fetch.ts
- apps/web/src/lib/invalidate-task-relations.test.ts
- apps/web/src/lib/invalidate-task-relations.ts
- apps/web/src/lib/is-composing.ts
- apps/web/src/lib/patch-board-task.test.ts
- apps/web/src/lib/patch-board-task.ts
- apps/web/src/lib/refresh-workspaces-on-invitation-accept.test.ts
- apps/web/src/lib/refresh-workspaces-on-invitation-accept.ts
- apps/web/src/lib/task-filters/board-filters.ts
- apps/web/src/lib/task-filters/expand-multiselect-filters.ts
- apps/web/src/lib/task-filters/task-matches-filters.test.ts
- apps/web/src/lib/task-filters/task-matches-filters.ts
- apps/web/src/lib/task-reorder-limits.ts
- apps/web/src/routes/_layout/_authenticated/dashboard/settings/projects/$projectId/general.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/labels.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/task/$taskId_.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/task/$taskId_.tsx
- apps/web/src/routes/invitation/accept.$inviteId.test.tsx
- apps/web/src/routes/invitation/accept.$inviteId.tsx
- apps/web/src/store/backlog-bulk-selection.ts
- apps/web/src/store/bulk-selection.test.ts
- apps/web/src/store/bulk-selection.ts
- apps/web/src/store/remove-from-selection.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
