# P4 - Web: Git change report

Base SHA: 45213565974f040ae4810bb2276a7ca6b6d234ad

## git status
```
M  apps/web/Dockerfile
M  apps/web/package.json
A  apps/web/public/licenses/tangled-icon.txt
M  apps/web/src/components/activity/comment-editor.tsx
A  apps/web/src/components/admin/audit-log/get-audit-action-label.test.ts
M  apps/web/src/components/admin/audit-log/get-audit-action-label.ts
M  apps/web/src/components/backlog-list-view/backlog-task-row.test.tsx
M  apps/web/src/components/backlog-list-view/backlog-task-row.tsx
M  apps/web/src/components/backlog-list-view/backlog-toolbar-actions.tsx
M  apps/web/src/components/backlog-list-view/index.test.tsx
M  apps/web/src/components/backlog-list-view/index.tsx
A  apps/web/src/components/backlog-list-view/move-backlog-task.ts
M  apps/web/src/components/bulk-selection/use-bulk-actions.ts
A  apps/web/src/components/calendar/calendar-day-column.tsx
M  apps/web/src/components/calendar/calendar-group-rendering.test.tsx
M  apps/web/src/components/calendar/calendar-task-bar.test.tsx
M  apps/web/src/components/calendar/calendar-task-bar.tsx
M  apps/web/src/components/calendar/month-grid-model.test.ts
A  apps/web/src/components/calendar/month-grid.test.tsx
M  apps/web/src/components/calendar/month-grid.tsx
A  apps/web/src/components/calendar/move-calendar-task.test.ts
A  apps/web/src/components/calendar/move-calendar-task.ts
M  apps/web/src/components/command-palette/index.test.tsx
M  apps/web/src/components/command-palette/index.tsx
M  apps/web/src/components/common/logo.tsx
M  apps/web/src/components/common/project-layout.test.tsx
A  apps/web/src/components/editor/paste-editor-content.ts
M  apps/web/src/components/external-links/external-links-accordion.test.tsx
M  apps/web/src/components/external-links/external-links-accordion.tsx
M  apps/web/src/components/external-links/link-host.test.ts
M  apps/web/src/components/external-links/link-host.ts
 D apps/web/src/components/gantt/gantt-task-bar.tsx
 D apps/web/src/components/gantt/gantt-window.test.tsx
 D apps/web/src/components/gantt/timeline.test.ts
 D apps/web/src/components/gantt/timeline.ts
A  apps/web/src/components/icons/tangled-icon.tsx
M  apps/web/src/components/kanban-board/apply-reorder.ts
M  apps/web/src/components/kanban-board/column/column-header.test.tsx
M  apps/web/src/components/kanban-board/column/column-header.tsx
M  apps/web/src/components/kanban-board/column/index.tsx
M  apps/web/src/components/kanban-board/filtered-drag.test.tsx
M  apps/web/src/components/kanban-board/index.tsx
 D apps/web/src/components/kanban-board/select-reorder-board.test.ts
 D apps/web/src/components/kanban-board/select-reorder-board.ts
M  apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.test.tsx
M  apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.tsx
M  apps/web/src/components/kanban-board/task-card.test.tsx
M  apps/web/src/components/kanban-board/task-card/task-card-content.tsx
M  apps/web/src/components/kanban-board/task-card/use-task-card-click.ts
M  apps/web/src/components/list-view/index.test.tsx
M  apps/web/src/components/list-view/index.tsx
M  apps/web/src/components/list-view/keyboard.test.tsx
M  apps/web/src/components/list-view/task-row.test.tsx
M  apps/web/src/components/list-view/task-row.tsx
A  apps/web/src/components/plugins/plugin-boundary.test.tsx
A  apps/web/src/components/plugins/plugin-boundary.tsx
A  apps/web/src/components/plugins/plugin-failed-message.tsx
A  apps/web/src/components/plugins/plugin-icon-fallback.tsx
A  apps/web/src/components/plugins/plugin-icon.tsx
A  apps/web/src/components/plugins/plugin-layout-display.tsx
A  apps/web/src/components/plugins/plugin-loading.tsx
A  apps/web/src/components/plugins/plugin-page-status.tsx
A  apps/web/src/components/plugins/plugin-task-panel-section.tsx
A  apps/web/src/components/plugins/plugin-task-panels.tsx
A  apps/web/src/components/plugins/plugins-provider.tsx
A  apps/web/src/components/plugins/settings/plugin-setting-field.tsx
A  apps/web/src/components/plugins/settings/plugin-settings-card.tsx
A  apps/web/src/components/plugins/settings/plugin-settings-form.test.tsx
A  apps/web/src/components/plugins/settings/plugin-settings-form.tsx
A  apps/web/src/components/plugins/settings/plugin-settings-panel.tsx
A  apps/web/src/components/plugins/settings/plugin-status-badge.tsx
A  apps/web/src/components/plugins/settings/plugins-empty-state.tsx
A  apps/web/src/components/plugins/settings/secret-setting-field.tsx
M  apps/web/src/components/project/automations/automation-card.tsx
M  apps/web/src/components/project/automations/automations-section.test.tsx
M  apps/web/src/components/project/automations/repository-providers.ts
A  apps/web/src/components/project/automations/tangled-automation-card.test.tsx
M  apps/web/src/components/project/automations/use-repository-connections.ts
M  apps/web/src/components/project/automations/workflow-events.ts
M  apps/web/src/components/project/columns/add-column-row.tsx
M  apps/web/src/components/project/columns/column-list.test.tsx
A  apps/web/src/components/project/display/calendar-display-options.tsx
M  apps/web/src/components/project/gitea-integration/gitea-issues-section.tsx
M  apps/web/src/components/project/gitlab-integration/gitlab-issues-section.tsx
M  apps/web/src/components/project/integrations/integration-definitions.tsx
A  apps/web/src/components/project/integrations/tangled-provider-icon.test.tsx
M  apps/web/src/components/project/integrations/telegram/build-telegram-request.test.ts
M  apps/web/src/components/project/integrations/telegram/build-telegram-request.ts
M  apps/web/src/components/project/integrations/telegram/telegram-fields.tsx
M  apps/web/src/components/project/integrations/telegram/telegram-form-values.ts
M  apps/web/src/components/project/integrations/telegram/telegram-integration-settings.tsx
A  apps/web/src/components/project/integrations/telegram/telegram-server-url.test.tsx
M  apps/web/src/components/project/integrations/use-integration-statuses.test.tsx
M  apps/web/src/components/project/integrations/use-integration-statuses.ts
A  apps/web/src/components/project/tangled-integration/tangled-integration-settings.test.tsx
A  apps/web/src/components/project/tangled-integration/tangled-integration-settings.tsx
A  apps/web/src/components/project/tangled-integration/tangled-outcome.tsx
M  apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.test.tsx
M  apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.ts
M  apps/web/src/components/project/toolbar/use-project-task-view.ts
A  apps/web/src/components/project/views/layout-columns.test.ts
A  apps/web/src/components/project/views/layout-columns.ts
M  apps/web/src/components/project/views/layout-switch.test.tsx
M  apps/web/src/components/project/views/layout-switch.tsx
M  apps/web/src/components/project/views/project-views.test.ts
M  apps/web/src/components/project/views/use-go-to-project-view.ts
M  apps/web/src/components/project/views/use-project-view-href.ts
M  apps/web/src/components/project/views/use-project-view-shortcuts.ts
A  apps/web/src/components/project/views/use-tasks-view.ts
A  apps/web/src/components/project/views/view-location.ts
M  apps/web/src/components/public-project/task-detail-modal.test.tsx
M  apps/web/src/components/public-project/task-detail-modal.tsx
M  apps/web/src/components/settings/nav/build-settings-nav.test.ts
M  apps/web/src/components/settings/nav/build-settings-nav.ts
M  apps/web/src/components/settings/project-general/project-general-page.tsx
M  apps/web/src/components/shared/modals/create-task-modal.test.tsx
M  apps/web/src/components/shared/modals/create-task-modal.tsx
A  apps/web/src/components/shortcuts/binding-keys.tsx
M  apps/web/src/components/shortcuts/sequence-hint.tsx
M  apps/web/src/components/shortcuts/shortcut-keys.tsx
M  apps/web/src/components/shortcuts/shortcut-row.tsx
M  apps/web/src/components/shortcuts/shortcuts-panel.test.tsx
M  apps/web/src/components/shortcuts/shortcuts-panel.tsx
M  apps/web/src/components/task/task-description.tsx
M  apps/web/src/components/task/task-details-content.tsx
A  apps/web/src/components/task/task-title.test.tsx
M  apps/web/src/components/task/task-title.tsx
M  apps/web/src/components/user-avatar.tsx
A  apps/web/src/fetchers/plugin/get-plugins.ts
A  apps/web/src/fetchers/plugin/update-plugin-workspace.ts
A  apps/web/src/fetchers/tangled-integration/connection.ts
A  apps/web/src/fetchers/task/patch-task.ts
M  apps/web/src/fetchers/telegram-integration/create-telegram-integration.ts
M  apps/web/src/fetchers/telegram-integration/get-telegram-integration.ts
M  apps/web/src/fetchers/telegram-integration/update-telegram-integration.ts
M  apps/web/src/hooks/filter-storage-failure.test.tsx
A  apps/web/src/hooks/mutations/plugin/use-update-plugin-workspace.ts
A  apps/web/src/hooks/mutations/task/invalidate-bulk-task-status.ts
A  apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.ts
M  apps/web/src/hooks/mutations/task/use-bulk-operations.ts
M  apps/web/src/hooks/mutations/task/use-delete-task.test.tsx
M  apps/web/src/hooks/mutations/task/use-delete-task.ts
A  apps/web/src/hooks/mutations/task/use-reorder-tasks.test.tsx
A  apps/web/src/hooks/mutations/task/use-reorder-tasks.ts
A  apps/web/src/hooks/mutations/task/use-update-task.test.tsx
M  apps/web/src/hooks/mutations/task/use-update-task.ts
M  apps/web/src/hooks/mutations/use-disconnect-integration.ts
A  apps/web/src/hooks/project-message-handler.ts
A  apps/web/src/hooks/queries/plugin/use-get-plugins.ts
A  apps/web/src/hooks/queries/tangled-integration/use-tangled-integration.test.tsx
A  apps/web/src/hooks/queries/tangled-integration/use-tangled-integration.ts
A  apps/web/src/hooks/queries/tangled-integration/use-tangled-outcome.ts
A  apps/web/src/hooks/queries/task/use-cached-project.ts
M  apps/web/src/hooks/queries/task/use-get-tasks.test.tsx
M  apps/web/src/hooks/use-project-websocket.ts
M  apps/web/src/hooks/use-task-filters-with-labels-support.test.tsx
M  apps/web/src/hooks/use-task-filters-with-labels-support.ts
 D apps/web/src/hooks/use-task-filters.ts
M  apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
M  apps/web/src/index.css
M  apps/web/src/lib/calendar-tasks.ts
A  apps/web/src/lib/plugins/host/count-layout-tasks.test.ts
A  apps/web/src/lib/plugins/host/count-layout-tasks.ts
A  apps/web/src/lib/plugins/host/create-api-client.test.ts
A  apps/web/src/lib/plugins/host/create-api-client.ts
A  apps/web/src/lib/plugins/host/host-components.ts
A  apps/web/src/lib/plugins/host/plugin-host.ts
A  apps/web/src/lib/plugins/host/plugin-project-view-context.ts
A  apps/web/src/lib/plugins/host/plugin-scope-context.ts
A  apps/web/src/lib/plugins/host/route-hosts-task-sheet.test.ts
A  apps/web/src/lib/plugins/host/route-hosts-task-sheet.ts
A  apps/web/src/lib/plugins/host/to-plugin-project.test.ts
A  apps/web/src/lib/plugins/host/to-plugin-project.ts
A  apps/web/src/lib/plugins/host/to-plugin-task.test.ts
A  apps/web/src/lib/plugins/host/to-plugin-task.ts
A  apps/web/src/lib/plugins/host/use-plugin-api.ts
A  apps/web/src/lib/plugins/host/use-plugin-layout-tasks.ts
A  apps/web/src/lib/plugins/host/use-plugin-open-task.ts
A  apps/web/src/lib/plugins/host/use-plugin-project.ts
A  apps/web/src/lib/plugins/host/use-plugin-tasks.ts
A  apps/web/src/lib/plugins/host/use-plugin-translation.ts
A  apps/web/src/lib/plugins/host/use-plugin-update-task.ts
A  apps/web/src/lib/plugins/install-shared-modules.ts
A  apps/web/src/lib/plugins/plugin-api-error.ts
A  apps/web/src/lib/plugins/plugin-layout-id.test.ts
A  apps/web/src/lib/plugins/plugin-layout-id.ts
A  apps/web/src/lib/plugins/plugin-urls.test.ts
A  apps/web/src/lib/plugins/plugin-urls.ts
A  apps/web/src/lib/plugins/runtime/import-plugin-definition.ts
A  apps/web/src/lib/plugins/runtime/inject-plugin-stylesheet.test.ts
A  apps/web/src/lib/plugins/runtime/inject-plugin-stylesheet.ts
A  apps/web/src/lib/plugins/runtime/load-plugin.test.ts
A  apps/web/src/lib/plugins/runtime/load-plugin.ts
A  apps/web/src/lib/plugins/runtime/loaded-plugins-fixture.ts
A  apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts
A  apps/web/src/lib/plugins/runtime/normalize-web-definition.ts
A  apps/web/src/lib/plugins/runtime/plugin-translations.test.ts
A  apps/web/src/lib/plugins/runtime/plugin-translations.ts
A  apps/web/src/lib/plugins/runtime/plugin-view-keys.test.ts
A  apps/web/src/lib/plugins/runtime/plugin-view-keys.ts
A  apps/web/src/lib/plugins/runtime/plugins-context.ts
A  apps/web/src/lib/plugins/runtime/plugins-for-workspace.test.ts
A  apps/web/src/lib/plugins/runtime/plugins-for-workspace.ts
A  apps/web/src/lib/plugins/runtime/select-contributions.test.ts
A  apps/web/src/lib/plugins/runtime/select-contributions.ts
A  apps/web/src/lib/plugins/runtime/select-view-shortcuts.test.ts
A  apps/web/src/lib/plugins/runtime/select-view-shortcuts.ts
A  apps/web/src/lib/plugins/runtime/use-plugin-label.ts
A  apps/web/src/lib/plugins/runtime/use-plugin-view-shortcuts.test.tsx
A  apps/web/src/lib/plugins/runtime/use-plugin-view-shortcuts.ts
A  apps/web/src/lib/plugins/runtime/use-project-plugin-views.ts
A  apps/web/src/lib/plugins/settings/settings-form-values.test.ts
A  apps/web/src/lib/plugins/settings/settings-form-values.ts
M  apps/web/src/lib/shortcuts/registry.test.ts
M  apps/web/src/lib/shortcuts/registry.ts
A  apps/web/src/lib/task-filters/board-filters.ts
M  apps/web/src/lib/task-filters/count-active-filters.ts
M  apps/web/src/lib/task-filters/task-matches-filters.test.ts
M  apps/web/src/lib/task-filters/task-matches-filters.ts
M  apps/web/src/main.tsx
M  apps/web/src/routeTree.gen.ts
M  apps/web/src/routes/_layout.tsx
A  apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/plugins.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/roles.tsx
A  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/plugin.$pluginId.$pageId.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/gantt.test.tsx
M  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/gantt.tsx
A  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.test.tsx
A  apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.tsx
A  apps/web/src/store/migrate-preferences.test.ts
A  apps/web/src/store/migrate-preferences.ts
A  apps/web/src/store/plugin-runtime.ts
 D apps/web/src/store/project.ts
A  apps/web/src/store/user-preferences-calendar.test.ts
A  apps/web/src/store/user-preferences.test.ts
A  apps/web/src/types/plugin/index.ts
M  apps/web/tsconfig.node.json
A  apps/web/vite-plugins/plugin-runtime/index.ts
A  apps/web/vite-plugins/plugin-runtime/shared-module-shims.test.ts
A  apps/web/vite-plugins/plugin-runtime/shared-module-shims.ts
M  apps/web/vite.config.ts
M  apps/web/vitest.config.ts
 M docs/feature-development/sync-upstream-2026-11/approvals.md
A  docs/feature-development/sync-upstream-2026-11/execution/p04-brief.md
 M docs/feature-development/sync-upstream-2026-11/feature-progress.md
 M docs/feature-development/sync-upstream-2026-11/state.json
?? docs/feature-development/sync-upstream-2026-11/execution/p04.md
```

## git diff --stat 45213565974f040ae4810bb2276a7ca6b6d234ad
```
 apps/web/Dockerfile                                |   5 +
 apps/web/package.json                              |   5 +-
 apps/web/public/licenses/tangled-icon.txt          |  25 +
 .../web/src/components/activity/comment-editor.tsx |  85 +--
 .../admin/audit-log/get-audit-action-label.test.ts |  16 +
 .../admin/audit-log/get-audit-action-label.ts      |   4 +
 .../backlog-list-view/backlog-task-row.test.tsx    |  33 +-
 .../backlog-list-view/backlog-task-row.tsx         |   8 +-
 .../backlog-list-view/backlog-toolbar-actions.tsx  |   3 +
 .../components/backlog-list-view/index.test.tsx    |  79 ++-
 .../web/src/components/backlog-list-view/index.tsx | 149 ++----
 .../backlog-list-view/move-backlog-task.ts         |  85 +++
 .../components/bulk-selection/use-bulk-actions.ts  |   4 +-
 .../components/calendar/calendar-day-column.tsx    |  88 ++++
 .../calendar/calendar-group-rendering.test.tsx     |  31 ++
 .../components/calendar/calendar-task-bar.test.tsx |  17 +
 .../src/components/calendar/calendar-task-bar.tsx  |  65 ++-
 .../components/calendar/month-grid-model.test.ts   |  13 +
 .../src/components/calendar/month-grid.test.tsx    | 377 ++++++++++++++
 apps/web/src/components/calendar/month-grid.tsx    | 265 ++++++++--
 .../components/calendar/move-calendar-task.test.ts |  89 ++++
 .../src/components/calendar/move-calendar-task.ts  |  33 ++
 .../src/components/command-palette/index.test.tsx  |   3 +
 apps/web/src/components/command-palette/index.tsx  |  48 ++
 apps/web/src/components/common/logo.tsx            |  11 +-
 .../src/components/common/project-layout.test.tsx  | 172 +++++-
 .../src/components/editor/paste-editor-content.ts  |  59 +++
 .../external-links-accordion.test.tsx              |  28 +
 .../external-links/external-links-accordion.tsx    |   6 +-
 .../components/external-links/link-host.test.ts    |   6 +
 .../web/src/components/external-links/link-host.ts |   8 +-
 apps/web/src/components/gantt/gantt-task-bar.tsx   | 376 --------------
 .../web/src/components/gantt/gantt-window.test.tsx | 200 -------
 apps/web/src/components/gantt/timeline.test.ts     |  82 ---
 apps/web/src/components/gantt/timeline.ts          |  96 ----
 apps/web/src/components/icons/tangled-icon.tsx     |  16 +
 .../src/components/kanban-board/apply-reorder.ts   |  33 +-
 .../kanban-board/column/column-header.test.tsx     |  47 +-
 .../kanban-board/column/column-header.tsx          |  59 +--
 .../src/components/kanban-board/column/index.tsx   |   6 +
 .../components/kanban-board/filtered-drag.test.tsx |  18 +-
 apps/web/src/components/kanban-board/index.tsx     |  67 +--
 .../kanban-board/select-reorder-board.test.ts      |  36 --
 .../kanban-board/select-reorder-board.ts           |  30 --
 .../task-card-context-menu-content.test.tsx        |   8 +-
 .../task-card-context-menu-content.tsx             |   4 +-
 .../src/components/kanban-board/task-card.test.tsx |   9 +-
 .../kanban-board/task-card/task-card-content.tsx   |  10 +-
 .../kanban-board/task-card/use-task-card-click.ts  |   9 +-
 apps/web/src/components/list-view/index.test.tsx   | 107 +++-
 apps/web/src/components/list-view/index.tsx        | 175 +++----
 .../web/src/components/list-view/keyboard.test.tsx | 145 +++++-
 .../web/src/components/list-view/task-row.test.tsx |   9 +-
 apps/web/src/components/list-view/task-row.tsx     |   4 +-
 .../components/plugins/plugin-boundary.test.tsx    |  55 ++
 .../web/src/components/plugins/plugin-boundary.tsx |  35 ++
 .../components/plugins/plugin-failed-message.tsx   |  24 +
 .../components/plugins/plugin-icon-fallback.tsx    |  11 +
 apps/web/src/components/plugins/plugin-icon.tsx    |  25 +
 .../components/plugins/plugin-layout-display.tsx   |  50 ++
 apps/web/src/components/plugins/plugin-loading.tsx |  14 +
 .../src/components/plugins/plugin-page-status.tsx  |  27 +
 .../plugins/plugin-task-panel-section.tsx          |  46 ++
 .../src/components/plugins/plugin-task-panels.tsx  |  41 ++
 .../src/components/plugins/plugins-provider.tsx    |  48 ++
 .../plugins/settings/plugin-setting-field.tsx      | 200 +++++++
 .../plugins/settings/plugin-settings-card.tsx      | 132 +++++
 .../plugins/settings/plugin-settings-form.test.tsx |  66 +++
 .../plugins/settings/plugin-settings-form.tsx      | 116 +++++
 .../plugins/settings/plugin-settings-panel.tsx     |  32 ++
 .../plugins/settings/plugin-status-badge.tsx       |  33 ++
 .../plugins/settings/plugins-empty-state.tsx       |  38 ++
 .../plugins/settings/secret-setting-field.tsx      | 117 +++++
 .../project/automations/automation-card.tsx        |   5 +-
 .../automations/automations-section.test.tsx       |   7 +-
 .../project/automations/repository-providers.ts    |   9 +-
 .../automations/tangled-automation-card.test.tsx   |  41 ++
 .../automations/use-repository-connections.ts      |   9 +
 .../project/automations/workflow-events.ts         |   1 +
 .../components/project/columns/add-column-row.tsx  |  41 +-
 .../project/columns/column-list.test.tsx           | 126 +++++
 .../project/display/calendar-display-options.tsx   |  37 ++
 .../gitea-integration/gitea-issues-section.tsx     |   8 +-
 .../gitlab-integration/gitlab-issues-section.tsx   |   8 +-
 .../integrations/integration-definitions.tsx       |  12 +
 .../integrations/tangled-provider-icon.test.tsx    |  22 +
 .../telegram/build-telegram-request.test.ts        |  74 ++-
 .../telegram/build-telegram-request.ts             |  39 +-
 .../integrations/telegram/telegram-fields.tsx      |  25 +
 .../integrations/telegram/telegram-form-values.ts  |  12 +-
 .../telegram/telegram-integration-settings.tsx     |  18 +-
 .../telegram/telegram-server-url.test.tsx          | 206 ++++++++
 .../integrations/use-integration-statuses.test.tsx |  19 +
 .../integrations/use-integration-statuses.ts       |  10 +
 .../tangled-integration-settings.test.tsx          | 161 ++++++
 .../tangled-integration-settings.tsx               | 222 ++++++++
 .../tangled-integration/tangled-outcome.tsx        |  35 ++
 .../use-task-action-shortcuts.test.tsx             |   9 +-
 .../task-view-keys/use-task-action-shortcuts.ts    |  10 +-
 .../project/toolbar/use-project-task-view.ts       |   2 +-
 .../project/views/layout-columns.test.ts           |   8 +
 .../src/components/project/views/layout-columns.ts |   7 +
 .../project/views/layout-switch.test.tsx           | 120 ++++-
 .../src/components/project/views/layout-switch.tsx |  40 +-
 .../components/project/views/project-views.test.ts |  37 +-
 .../project/views/use-go-to-project-view.ts        |  44 +-
 .../project/views/use-project-view-href.ts         |  14 +-
 .../project/views/use-project-view-shortcuts.ts    |  11 +-
 .../src/components/project/views/use-tasks-view.ts |  23 +
 .../src/components/project/views/view-location.ts  |  52 ++
 .../public-project/task-detail-modal.test.tsx      |  32 +-
 .../public-project/task-detail-modal.tsx           |   8 +-
 .../settings/nav/build-settings-nav.test.ts        |   2 +-
 .../components/settings/nav/build-settings-nav.ts  |  13 +-
 .../project-general/project-general-page.tsx       |  13 +-
 .../shared/modals/create-task-modal.test.tsx       |   9 -
 .../components/shared/modals/create-task-modal.tsx |  15 +-
 apps/web/src/components/shortcuts/binding-keys.tsx |  83 +++
 .../web/src/components/shortcuts/sequence-hint.tsx |  11 +-
 .../web/src/components/shortcuts/shortcut-keys.tsx |  83 +--
 apps/web/src/components/shortcuts/shortcut-row.tsx |  11 +-
 .../components/shortcuts/shortcuts-panel.test.tsx  |  23 +
 .../src/components/shortcuts/shortcuts-panel.tsx   |  34 +-
 apps/web/src/components/task/task-description.tsx  |  85 +--
 .../src/components/task/task-details-content.tsx   |   7 +
 apps/web/src/components/task/task-title.test.tsx   | 245 +++++++++
 apps/web/src/components/task/task-title.tsx        | 122 +++--
 apps/web/src/components/user-avatar.tsx            |   3 -
 apps/web/src/fetchers/plugin/get-plugins.ts        |  17 +
 .../src/fetchers/plugin/update-plugin-workspace.ts |  31 ++
 .../src/fetchers/tangled-integration/connection.ts |  52 ++
 apps/web/src/fetchers/task/patch-task.ts           |  22 +
 .../create-telegram-integration.ts                 |   2 +-
 .../get-telegram-integration.ts                    |   2 +-
 .../update-telegram-integration.ts                 |   3 +-
 apps/web/src/hooks/filter-storage-failure.test.tsx |  23 +-
 .../plugin/use-update-plugin-workspace.ts          |  25 +
 .../mutations/task/invalidate-bulk-task-status.ts  |  18 +
 .../hooks/mutations/task/use-bulk-archive-tasks.ts |  14 +
 .../hooks/mutations/task/use-bulk-operations.ts    |  31 +-
 .../hooks/mutations/task/use-delete-task.test.tsx  |  17 +-
 .../src/hooks/mutations/task/use-delete-task.ts    |   6 -
 .../mutations/task/use-reorder-tasks.test.tsx      |  75 +++
 .../src/hooks/mutations/task/use-reorder-tasks.ts  |  41 ++
 .../hooks/mutations/task/use-update-task.test.tsx  |  69 +++
 .../src/hooks/mutations/task/use-update-task.ts    |  15 +-
 .../hooks/mutations/use-disconnect-integration.ts  |   4 +
 apps/web/src/hooks/project-message-handler.ts      | 451 ++++++++++++++++
 .../src/hooks/queries/plugin/use-get-plugins.ts    |  11 +
 .../use-tangled-integration.test.tsx               |  44 ++
 .../tangled-integration/use-tangled-integration.ts |  43 ++
 .../tangled-integration/use-tangled-outcome.ts     |  11 +
 .../src/hooks/queries/task/use-cached-project.ts   |  19 +
 .../src/hooks/queries/task/use-get-tasks.test.tsx  |  47 ++
 apps/web/src/hooks/use-project-websocket.ts        | 505 +-----------------
 .../use-task-filters-with-labels-support.test.tsx  |  34 ++
 .../hooks/use-task-filters-with-labels-support.ts  |  26 +-
 apps/web/src/hooks/use-task-filters.ts             | 180 -------
 .../hooks/use-user-websocket-lifecycle.test.tsx    |  65 +--
 apps/web/src/index.css                             | 274 +---------
 apps/web/src/lib/calendar-tasks.ts                 |   5 +-
 .../lib/plugins/host/count-layout-tasks.test.ts    |  36 ++
 .../web/src/lib/plugins/host/count-layout-tasks.ts |  14 +
 .../src/lib/plugins/host/create-api-client.test.ts | 111 ++++
 apps/web/src/lib/plugins/host/create-api-client.ts |  45 ++
 apps/web/src/lib/plugins/host/host-components.ts   |  24 +
 apps/web/src/lib/plugins/host/plugin-host.ts       |  75 +++
 .../plugins/host/plugin-project-view-context.ts    |  16 +
 .../src/lib/plugins/host/plugin-scope-context.ts   |  14 +
 .../plugins/host/route-hosts-task-sheet.test.ts    |  24 +
 .../src/lib/plugins/host/route-hosts-task-sheet.ts |   6 +
 .../src/lib/plugins/host/to-plugin-project.test.ts |  78 +++
 apps/web/src/lib/plugins/host/to-plugin-project.ts |  34 ++
 .../src/lib/plugins/host/to-plugin-task.test.ts    |  73 +++
 apps/web/src/lib/plugins/host/to-plugin-task.ts    |  58 +++
 apps/web/src/lib/plugins/host/use-plugin-api.ts    |  24 +
 .../lib/plugins/host/use-plugin-layout-tasks.ts    |  34 ++
 .../src/lib/plugins/host/use-plugin-open-task.ts   |  42 ++
 .../web/src/lib/plugins/host/use-plugin-project.ts |  20 +
 apps/web/src/lib/plugins/host/use-plugin-tasks.ts  |  20 +
 .../src/lib/plugins/host/use-plugin-translation.ts |  14 +
 .../src/lib/plugins/host/use-plugin-update-task.ts |  18 +
 apps/web/src/lib/plugins/install-shared-modules.ts |  16 +
 apps/web/src/lib/plugins/plugin-api-error.ts       |  64 +++
 apps/web/src/lib/plugins/plugin-layout-id.test.ts  |  32 ++
 apps/web/src/lib/plugins/plugin-layout-id.ts       |  30 ++
 apps/web/src/lib/plugins/plugin-urls.test.ts       |  35 ++
 apps/web/src/lib/plugins/plugin-urls.ts            |  15 +
 .../plugins/runtime/import-plugin-definition.ts    |  31 ++
 .../runtime/inject-plugin-stylesheet.test.ts       |  48 ++
 .../plugins/runtime/inject-plugin-stylesheet.ts    |  31 ++
 .../src/lib/plugins/runtime/load-plugin.test.ts    |  53 ++
 apps/web/src/lib/plugins/runtime/load-plugin.ts    |  39 ++
 .../lib/plugins/runtime/loaded-plugins-fixture.ts  |  39 ++
 .../runtime/normalize-web-definition.test.ts       |  72 +++
 .../plugins/runtime/normalize-web-definition.ts    |  72 +++
 .../plugins/runtime/plugin-translations.test.ts    |  37 ++
 .../src/lib/plugins/runtime/plugin-translations.ts |  56 ++
 .../lib/plugins/runtime/plugin-view-keys.test.ts   |  28 +
 .../src/lib/plugins/runtime/plugin-view-keys.ts    |  23 +
 .../web/src/lib/plugins/runtime/plugins-context.ts |  18 +
 .../plugins/runtime/plugins-for-workspace.test.ts  |  42 ++
 .../lib/plugins/runtime/plugins-for-workspace.ts   |  10 +
 .../plugins/runtime/select-contributions.test.ts   | 170 ++++++
 .../lib/plugins/runtime/select-contributions.ts    |  98 ++++
 .../plugins/runtime/select-view-shortcuts.test.ts  |  53 ++
 .../lib/plugins/runtime/select-view-shortcuts.ts   |  28 +
 .../src/lib/plugins/runtime/use-plugin-label.ts    |  12 +
 .../runtime/use-plugin-view-shortcuts.test.tsx     |  99 ++++
 .../plugins/runtime/use-plugin-view-shortcuts.ts   |  43 ++
 .../plugins/runtime/use-project-plugin-views.ts    |  33 ++
 .../plugins/settings/settings-form-values.test.ts  | 106 ++++
 .../lib/plugins/settings/settings-form-values.ts   | 104 ++++
 apps/web/src/lib/shortcuts/registry.test.ts        |  35 ++
 apps/web/src/lib/shortcuts/registry.ts             |  42 +-
 apps/web/src/lib/task-filters/board-filters.ts     |  10 +
 .../src/lib/task-filters/count-active-filters.ts   |   2 +-
 .../lib/task-filters/task-matches-filters.test.ts  |   2 +-
 .../src/lib/task-filters/task-matches-filters.ts   |   4 +-
 apps/web/src/main.tsx                              |   3 +
 apps/web/src/routeTree.gen.ts                      | 261 +++-------
 apps/web/src/routes/_layout.tsx                    |   7 +-
 .../dashboard/settings/workspace/plugins.tsx       |  62 +++
 .../dashboard/settings/workspace/roles.tsx         |  11 +-
 .../$workspaceId/plugin.$pluginId.$pageId.tsx      |  52 ++
 .../$workspaceId/project/$projectId/backlog.tsx    | 102 ++--
 .../$workspaceId/project/$projectId/board.test.tsx |  57 +-
 .../$workspaceId/project/$projectId/board.tsx      |  41 +-
 .../project/$projectId/calendar.test.tsx           | 117 ++++-
 .../$workspaceId/project/$projectId/calendar.tsx   |  60 ++-
 .../$workspaceId/project/$projectId/gantt.test.tsx | 408 ++-------------
 .../$workspaceId/project/$projectId/gantt.tsx      | 574 +--------------------
 .../$projectId/plugin.$pluginId.$viewId.test.tsx   | 186 +++++++
 .../$projectId/plugin.$pluginId.$viewId.tsx        | 147 ++++++
 apps/web/src/store/migrate-preferences.test.ts     |  18 +
 apps/web/src/store/migrate-preferences.ts          |  16 +
 apps/web/src/store/plugin-runtime.ts               |  22 +
 apps/web/src/store/project.ts                      |  12 -
 .../src/store/user-preferences-calendar.test.ts    |  23 +
 apps/web/src/store/user-preferences.test.ts        |  22 +
 apps/web/src/types/plugin/index.ts                 |  33 ++
 apps/web/tsconfig.node.json                        |   2 +-
 apps/web/vite-plugins/plugin-runtime/index.ts      |  69 +++
 .../plugin-runtime/shared-module-shims.test.ts     | 138 +++++
 .../plugin-runtime/shared-module-shims.ts          | 118 +++++
 apps/web/vite.config.ts                            |   2 +
 apps/web/vitest.config.ts                          |   2 +-
 .../sync-upstream-2026-11/approvals.md             |   4 +
 .../sync-upstream-2026-11/execution/p04-brief.md   |  45 ++
 .../sync-upstream-2026-11/feature-progress.md      |   9 +-
 .../sync-upstream-2026-11/state.json               |  10 +-
 251 files changed, 10036 insertions(+), 3990 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/Dockerfile
- apps/web/package.json
- apps/web/public/licenses/tangled-icon.txt
- apps/web/src/components/activity/comment-editor.tsx
- apps/web/src/components/admin/audit-log/get-audit-action-label.test.ts
- apps/web/src/components/admin/audit-log/get-audit-action-label.ts
- apps/web/src/components/backlog-list-view/backlog-task-row.test.tsx
- apps/web/src/components/backlog-list-view/backlog-task-row.tsx
- apps/web/src/components/backlog-list-view/backlog-toolbar-actions.tsx
- apps/web/src/components/backlog-list-view/index.test.tsx
- apps/web/src/components/backlog-list-view/index.tsx
- apps/web/src/components/backlog-list-view/move-backlog-task.ts
- apps/web/src/components/bulk-selection/use-bulk-actions.ts
- apps/web/src/components/calendar/calendar-day-column.tsx
- apps/web/src/components/calendar/calendar-group-rendering.test.tsx
- apps/web/src/components/calendar/calendar-task-bar.test.tsx
- apps/web/src/components/calendar/calendar-task-bar.tsx
- apps/web/src/components/calendar/month-grid-model.test.ts
- apps/web/src/components/calendar/month-grid.test.tsx
- apps/web/src/components/calendar/month-grid.tsx
- apps/web/src/components/calendar/move-calendar-task.test.ts
- apps/web/src/components/calendar/move-calendar-task.ts
- apps/web/src/components/command-palette/index.test.tsx
- apps/web/src/components/command-palette/index.tsx
- apps/web/src/components/common/logo.tsx
- apps/web/src/components/common/project-layout.test.tsx
- apps/web/src/components/editor/paste-editor-content.ts
- apps/web/src/components/external-links/external-links-accordion.test.tsx
- apps/web/src/components/external-links/external-links-accordion.tsx
- apps/web/src/components/external-links/link-host.test.ts
- apps/web/src/components/external-links/link-host.ts
- apps/web/src/components/gantt/gantt-task-bar.tsx
- apps/web/src/components/gantt/gantt-window.test.tsx
- apps/web/src/components/gantt/timeline.test.ts
- apps/web/src/components/gantt/timeline.ts
- apps/web/src/components/icons/tangled-icon.tsx
- apps/web/src/components/kanban-board/apply-reorder.ts
- apps/web/src/components/kanban-board/column/column-header.test.tsx
- apps/web/src/components/kanban-board/column/column-header.tsx
- apps/web/src/components/kanban-board/column/index.tsx
- apps/web/src/components/kanban-board/filtered-drag.test.tsx
- apps/web/src/components/kanban-board/index.tsx
- apps/web/src/components/kanban-board/select-reorder-board.test.ts
- apps/web/src/components/kanban-board/select-reorder-board.ts
- apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.test.tsx
- apps/web/src/components/kanban-board/task-card-context-menu/task-card-context-menu-content.tsx
- apps/web/src/components/kanban-board/task-card.test.tsx
- apps/web/src/components/kanban-board/task-card/task-card-content.tsx
- apps/web/src/components/kanban-board/task-card/use-task-card-click.ts
- apps/web/src/components/list-view/index.test.tsx
- apps/web/src/components/list-view/index.tsx
- apps/web/src/components/list-view/keyboard.test.tsx
- apps/web/src/components/list-view/task-row.test.tsx
- apps/web/src/components/list-view/task-row.tsx
- apps/web/src/components/plugins/plugin-boundary.test.tsx
- apps/web/src/components/plugins/plugin-boundary.tsx
- apps/web/src/components/plugins/plugin-failed-message.tsx
- apps/web/src/components/plugins/plugin-icon-fallback.tsx
- apps/web/src/components/plugins/plugin-icon.tsx
- apps/web/src/components/plugins/plugin-layout-display.tsx
- apps/web/src/components/plugins/plugin-loading.tsx
- apps/web/src/components/plugins/plugin-page-status.tsx
- apps/web/src/components/plugins/plugin-task-panel-section.tsx
- apps/web/src/components/plugins/plugin-task-panels.tsx
- apps/web/src/components/plugins/plugins-provider.tsx
- apps/web/src/components/plugins/settings/plugin-setting-field.tsx
- apps/web/src/components/plugins/settings/plugin-settings-card.tsx
- apps/web/src/components/plugins/settings/plugin-settings-form.test.tsx
- apps/web/src/components/plugins/settings/plugin-settings-form.tsx
- apps/web/src/components/plugins/settings/plugin-settings-panel.tsx
- apps/web/src/components/plugins/settings/plugin-status-badge.tsx
- apps/web/src/components/plugins/settings/plugins-empty-state.tsx
- apps/web/src/components/plugins/settings/secret-setting-field.tsx
- apps/web/src/components/project/automations/automation-card.tsx
- apps/web/src/components/project/automations/automations-section.test.tsx
- apps/web/src/components/project/automations/repository-providers.ts
- apps/web/src/components/project/automations/tangled-automation-card.test.tsx
- apps/web/src/components/project/automations/use-repository-connections.ts
- apps/web/src/components/project/automations/workflow-events.ts
- apps/web/src/components/project/columns/add-column-row.tsx
- apps/web/src/components/project/columns/column-list.test.tsx
- apps/web/src/components/project/display/calendar-display-options.tsx
- apps/web/src/components/project/gitea-integration/gitea-issues-section.tsx
- apps/web/src/components/project/gitlab-integration/gitlab-issues-section.tsx
- apps/web/src/components/project/integrations/integration-definitions.tsx
- apps/web/src/components/project/integrations/tangled-provider-icon.test.tsx
- apps/web/src/components/project/integrations/telegram/build-telegram-request.test.ts
- apps/web/src/components/project/integrations/telegram/build-telegram-request.ts
- apps/web/src/components/project/integrations/telegram/telegram-fields.tsx
- apps/web/src/components/project/integrations/telegram/telegram-form-values.ts
- apps/web/src/components/project/integrations/telegram/telegram-integration-settings.tsx
- apps/web/src/components/project/integrations/telegram/telegram-server-url.test.tsx
- apps/web/src/components/project/integrations/use-integration-statuses.test.tsx
- apps/web/src/components/project/integrations/use-integration-statuses.ts
- apps/web/src/components/project/tangled-integration/tangled-integration-settings.test.tsx
- apps/web/src/components/project/tangled-integration/tangled-integration-settings.tsx
- apps/web/src/components/project/tangled-integration/tangled-outcome.tsx
- apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.test.tsx
- apps/web/src/components/project/task-view-keys/use-task-action-shortcuts.ts
- apps/web/src/components/project/toolbar/use-project-task-view.ts
- apps/web/src/components/project/views/layout-columns.test.ts
- apps/web/src/components/project/views/layout-columns.ts
- apps/web/src/components/project/views/layout-switch.test.tsx
- apps/web/src/components/project/views/layout-switch.tsx
- apps/web/src/components/project/views/project-views.test.ts
- apps/web/src/components/project/views/use-go-to-project-view.ts
- apps/web/src/components/project/views/use-project-view-href.ts
- apps/web/src/components/project/views/use-project-view-shortcuts.ts
- apps/web/src/components/project/views/use-tasks-view.ts
- apps/web/src/components/project/views/view-location.ts
- apps/web/src/components/public-project/task-detail-modal.test.tsx
- apps/web/src/components/public-project/task-detail-modal.tsx
- apps/web/src/components/settings/nav/build-settings-nav.test.ts
- apps/web/src/components/settings/nav/build-settings-nav.ts
- apps/web/src/components/settings/project-general/project-general-page.tsx
- apps/web/src/components/shared/modals/create-task-modal.test.tsx
- apps/web/src/components/shared/modals/create-task-modal.tsx
- apps/web/src/components/shortcuts/binding-keys.tsx
- apps/web/src/components/shortcuts/sequence-hint.tsx
- apps/web/src/components/shortcuts/shortcut-keys.tsx
- apps/web/src/components/shortcuts/shortcut-row.tsx
- apps/web/src/components/shortcuts/shortcuts-panel.test.tsx
- apps/web/src/components/shortcuts/shortcuts-panel.tsx
- apps/web/src/components/task/task-description.tsx
- apps/web/src/components/task/task-details-content.tsx
- apps/web/src/components/task/task-title.test.tsx
- apps/web/src/components/task/task-title.tsx
- apps/web/src/components/user-avatar.tsx
- apps/web/src/fetchers/plugin/get-plugins.ts
- apps/web/src/fetchers/plugin/update-plugin-workspace.ts
- apps/web/src/fetchers/tangled-integration/connection.ts
- apps/web/src/fetchers/task/patch-task.ts
- apps/web/src/fetchers/telegram-integration/create-telegram-integration.ts
- apps/web/src/fetchers/telegram-integration/get-telegram-integration.ts
- apps/web/src/fetchers/telegram-integration/update-telegram-integration.ts
- apps/web/src/hooks/filter-storage-failure.test.tsx
- apps/web/src/hooks/mutations/plugin/use-update-plugin-workspace.ts
- apps/web/src/hooks/mutations/task/invalidate-bulk-task-status.ts
- apps/web/src/hooks/mutations/task/use-bulk-archive-tasks.ts
- apps/web/src/hooks/mutations/task/use-bulk-operations.ts
- apps/web/src/hooks/mutations/task/use-delete-task.test.tsx
- apps/web/src/hooks/mutations/task/use-delete-task.ts
- apps/web/src/hooks/mutations/task/use-reorder-tasks.test.tsx
- apps/web/src/hooks/mutations/task/use-reorder-tasks.ts
- apps/web/src/hooks/mutations/task/use-update-task.test.tsx
- apps/web/src/hooks/mutations/task/use-update-task.ts
- apps/web/src/hooks/mutations/use-disconnect-integration.ts
- apps/web/src/hooks/project-message-handler.ts
- apps/web/src/hooks/queries/plugin/use-get-plugins.ts
- apps/web/src/hooks/queries/tangled-integration/use-tangled-integration.test.tsx
- apps/web/src/hooks/queries/tangled-integration/use-tangled-integration.ts
- apps/web/src/hooks/queries/tangled-integration/use-tangled-outcome.ts
- apps/web/src/hooks/queries/task/use-cached-project.ts
- apps/web/src/hooks/queries/task/use-get-tasks.test.tsx
- apps/web/src/hooks/use-project-websocket.ts
- apps/web/src/hooks/use-task-filters-with-labels-support.test.tsx
- apps/web/src/hooks/use-task-filters-with-labels-support.ts
- apps/web/src/hooks/use-task-filters.ts
- apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
- apps/web/src/index.css
- apps/web/src/lib/calendar-tasks.ts
- apps/web/src/lib/plugins/host/count-layout-tasks.test.ts
- apps/web/src/lib/plugins/host/count-layout-tasks.ts
- apps/web/src/lib/plugins/host/create-api-client.test.ts
- apps/web/src/lib/plugins/host/create-api-client.ts
- apps/web/src/lib/plugins/host/host-components.ts
- apps/web/src/lib/plugins/host/plugin-host.ts
- apps/web/src/lib/plugins/host/plugin-project-view-context.ts
- apps/web/src/lib/plugins/host/plugin-scope-context.ts
- apps/web/src/lib/plugins/host/route-hosts-task-sheet.test.ts
- apps/web/src/lib/plugins/host/route-hosts-task-sheet.ts
- apps/web/src/lib/plugins/host/to-plugin-project.test.ts
- apps/web/src/lib/plugins/host/to-plugin-project.ts
- apps/web/src/lib/plugins/host/to-plugin-task.test.ts
- apps/web/src/lib/plugins/host/to-plugin-task.ts
- apps/web/src/lib/plugins/host/use-plugin-api.ts
- apps/web/src/lib/plugins/host/use-plugin-layout-tasks.ts
- apps/web/src/lib/plugins/host/use-plugin-open-task.ts
- apps/web/src/lib/plugins/host/use-plugin-project.ts
- apps/web/src/lib/plugins/host/use-plugin-tasks.ts
- apps/web/src/lib/plugins/host/use-plugin-translation.ts
- apps/web/src/lib/plugins/host/use-plugin-update-task.ts
- apps/web/src/lib/plugins/install-shared-modules.ts
- apps/web/src/lib/plugins/plugin-api-error.ts
- apps/web/src/lib/plugins/plugin-layout-id.test.ts
- apps/web/src/lib/plugins/plugin-layout-id.ts
- apps/web/src/lib/plugins/plugin-urls.test.ts
- apps/web/src/lib/plugins/plugin-urls.ts
- apps/web/src/lib/plugins/runtime/import-plugin-definition.ts
- apps/web/src/lib/plugins/runtime/inject-plugin-stylesheet.test.ts
- apps/web/src/lib/plugins/runtime/inject-plugin-stylesheet.ts
- apps/web/src/lib/plugins/runtime/load-plugin.test.ts
- apps/web/src/lib/plugins/runtime/load-plugin.ts
- apps/web/src/lib/plugins/runtime/loaded-plugins-fixture.ts
- apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts
- apps/web/src/lib/plugins/runtime/normalize-web-definition.ts
- apps/web/src/lib/plugins/runtime/plugin-translations.test.ts
- apps/web/src/lib/plugins/runtime/plugin-translations.ts
- apps/web/src/lib/plugins/runtime/plugin-view-keys.test.ts
- apps/web/src/lib/plugins/runtime/plugin-view-keys.ts
- apps/web/src/lib/plugins/runtime/plugins-context.ts
- apps/web/src/lib/plugins/runtime/plugins-for-workspace.test.ts
- apps/web/src/lib/plugins/runtime/plugins-for-workspace.ts
- apps/web/src/lib/plugins/runtime/select-contributions.test.ts
- apps/web/src/lib/plugins/runtime/select-contributions.ts
- apps/web/src/lib/plugins/runtime/select-view-shortcuts.test.ts
- apps/web/src/lib/plugins/runtime/select-view-shortcuts.ts
- apps/web/src/lib/plugins/runtime/use-plugin-label.ts
- apps/web/src/lib/plugins/runtime/use-plugin-view-shortcuts.test.tsx
- apps/web/src/lib/plugins/runtime/use-plugin-view-shortcuts.ts
- apps/web/src/lib/plugins/runtime/use-project-plugin-views.ts
- apps/web/src/lib/plugins/settings/settings-form-values.test.ts
- apps/web/src/lib/plugins/settings/settings-form-values.ts
- apps/web/src/lib/shortcuts/registry.test.ts
- apps/web/src/lib/shortcuts/registry.ts
- apps/web/src/lib/task-filters/board-filters.ts
- apps/web/src/lib/task-filters/count-active-filters.ts
- apps/web/src/lib/task-filters/task-matches-filters.test.ts
- apps/web/src/lib/task-filters/task-matches-filters.ts
- apps/web/src/main.tsx
- apps/web/src/routeTree.gen.ts
- apps/web/src/routes/_layout.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/plugins.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace/roles.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/plugin.$pluginId.$pageId.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/backlog.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/board.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/calendar.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/gantt.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/gantt.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.test.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/project/$projectId/plugin.$pluginId.$viewId.tsx
- apps/web/src/store/migrate-preferences.test.ts
- apps/web/src/store/migrate-preferences.ts
- apps/web/src/store/plugin-runtime.ts
- apps/web/src/store/project.ts
- apps/web/src/store/user-preferences-calendar.test.ts
- apps/web/src/store/user-preferences.test.ts
- apps/web/src/types/plugin/index.ts
- apps/web/tsconfig.node.json
- apps/web/vite-plugins/plugin-runtime/index.ts
- apps/web/vite-plugins/plugin-runtime/shared-module-shims.test.ts
- apps/web/vite-plugins/plugin-runtime/shared-module-shims.ts
- apps/web/vite.config.ts
- apps/web/vitest.config.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
