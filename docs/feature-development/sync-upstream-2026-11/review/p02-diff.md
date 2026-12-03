# P2 - API surface: Git change report

Base SHA: 6af06fb7d0788235daa9e79659de6f3eb5f40040

## git status
```
M  apps/api/package.json
M  apps/api/src/activity/controllers/create-comment.ts
M  apps/api/src/activity/index.ts
A  apps/api/src/api-environment.ts
M  apps/api/src/auth.ts
AM apps/api/src/authenticated-routes.ts
M  apps/api/src/comment/index.ts
M  apps/api/src/discord-integration/index.ts
M  apps/api/src/discord-integration/response.ts
M  apps/api/src/discord-integration/schema.ts
M  apps/api/src/events/index.ts
M  apps/api/src/external-link/schema.ts
M  apps/api/src/generic-webhook-integration/response.ts
M  apps/api/src/generic-webhook-integration/schema.ts
M  apps/api/src/gitea-integration/controllers/import-gitea-issues.ts
M  apps/api/src/github-integration/controllers/import-issues.ts
M  apps/api/src/github-integration/import-lock.ts
M  apps/api/src/github-integration/import-state.ts
M  apps/api/src/github-integration/index.ts
A  apps/api/src/github-integration/publish-import-notifications.ts
M  apps/api/src/gitlab-integration/controllers/import-gitlab-issues.ts
A  apps/api/src/import/numbered-provider-import.test.ts
A  apps/api/src/import/numbered-provider-import.ts
A  apps/api/src/import/read-provider-page.test.ts
A  apps/api/src/import/read-provider-page.ts
A  apps/api/src/import/run-provider-pages.ts
M  apps/api/src/index.ts
M  apps/api/src/integration-sync/controllers/resume-sync.ts
A  apps/api/src/integrations/event-schemas.ts
A  apps/api/src/integrations/mask-webhook-url.test.ts
A  apps/api/src/integrations/mask-webhook-url.ts
D  apps/api/src/integrations/response.ts
A  apps/api/src/label/complete-label-deletion.ts
M  apps/api/src/label/controllers/delete-label.ts
M  apps/api/src/label/controllers/update-label.ts
M  apps/api/src/label/deletion-lock.ts
M  apps/api/src/label/index.ts
A  apps/api/src/label/is-pending-label-deletion-error.ts
A  apps/api/src/label/retry-label-transaction.test.ts
A  apps/api/src/label/retry-label-transaction.ts
M  apps/api/src/mattermost-integration/index.ts
M  apps/api/src/mattermost-integration/response.ts
M  apps/api/src/mattermost-integration/schema.ts
M  apps/api/src/mcp/tools.ts
A  apps/api/src/plugin-host/assets/content-type.ts
A  apps/api/src/plugin-host/assets/etag.ts
A  apps/api/src/plugin-host/assets/parse-asset-path.ts
A  apps/api/src/plugin-host/assets/resolve-asset-file.ts
A  apps/api/src/plugin-host/assets/serve-plugin-asset.ts
A  apps/api/src/plugin-host/config/load-configured-plugins.ts
A  apps/api/src/plugin-host/context/create-plugin-apps.ts
A  apps/api/src/plugin-host/context/create-server-context.ts
A  apps/api/src/plugin-host/context/guards.ts
A  apps/api/src/plugin-host/context/logger.ts
A  apps/api/src/plugin-host/context/permission-map.ts
A  apps/api/src/plugin-host/context/plugin-jobs.test.ts
A  apps/api/src/plugin-host/context/plugin-jobs.ts
A  apps/api/src/plugin-host/context/renew-while-running.test.ts
A  apps/api/src/plugin-host/context/renew-while-running.ts
A  apps/api/src/plugin-host/context/request-auth.ts
A  apps/api/src/plugin-host/context/start-server-plugin.ts
A  apps/api/src/plugin-host/context/storage.ts
A  apps/api/src/plugin-host/controllers/list-plugins.ts
A  apps/api/src/plugin-host/controllers/purge-plugin-data.ts
A  apps/api/src/plugin-host/controllers/purge-refusal.ts
A  apps/api/src/plugin-host/controllers/to-plugin-summary.ts
A  apps/api/src/plugin-host/controllers/update-workspace-plugin.ts
A  apps/api/src/plugin-host/data/plugin-data.ts
A  apps/api/src/plugin-host/data/workspace-plugin-write.test.ts
A  apps/api/src/plugin-host/data/workspace-plugin-write.ts
A  apps/api/src/plugin-host/data/workspace-plugins.ts
A  apps/api/src/plugin-host/enablement/resolve-enabled.ts
A  apps/api/src/plugin-host/events/deliver-event.ts
A  apps/api/src/plugin-host/events/event-bridge.ts
A  apps/api/src/plugin-host/events/event-workspaces.ts
A  apps/api/src/plugin-host/events/map-internal-event.ts
A  apps/api/src/plugin-host/index.ts
A  apps/api/src/plugin-host/loader/load-plugins.ts
A  apps/api/src/plugin-host/plugin-path.ts
A  apps/api/src/plugin-host/registry.ts
A  apps/api/src/plugin-host/routes/dispatch-plugin-route.ts
A  apps/api/src/plugin-host/routes/dispatch-plugin-webhook.ts
A  apps/api/src/plugin-host/routes/index.ts
A  apps/api/src/plugin-host/routes/response.ts
A  apps/api/src/plugin-host/routes/schema.ts
A  apps/api/src/plugin-host/types.ts
M  apps/api/src/plugins/gitea/utils/gitea-api.ts
M  apps/api/src/plugins/gitea/utils/resolve-column.ts
M  apps/api/src/plugins/gitea/webhooks/issue-closed.ts
M  apps/api/src/plugins/gitea/webhooks/issue-labeled.ts
M  apps/api/src/plugins/gitea/webhooks/issue-opened.ts
M  apps/api/src/plugins/gitea/webhooks/issue-reopened.ts
M  apps/api/src/plugins/gitea/webhooks/pull-request-closed.ts
M  apps/api/src/plugins/gitea/webhooks/pull-request-opened.ts
M  apps/api/src/plugins/gitea/webhooks/push.ts
M  apps/api/src/plugins/github/services/apply-observed-task-value.ts
M  apps/api/src/plugins/github/utils/resolve-column.ts
M  apps/api/src/plugins/github/webhooks/issue-closed.ts
M  apps/api/src/plugins/github/webhooks/issue-opened.ts
M  apps/api/src/plugins/github/webhooks/issue-reopened.ts
M  apps/api/src/plugins/github/webhooks/pull-request-closed.ts
M  apps/api/src/plugins/github/webhooks/pull-request-opened.ts
M  apps/api/src/plugins/github/webhooks/push.ts
M  apps/api/src/plugins/gitlab/utils/gitlab-api.ts
M  apps/api/src/plugins/gitlab/utils/resolve-column.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-closed.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-opened.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-reopened.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-updated.ts
M  apps/api/src/plugins/gitlab/webhooks/merge-request-closed.ts
M  apps/api/src/plugins/gitlab/webhooks/merge-request-opened.ts
M  apps/api/src/plugins/gitlab/webhooks/push.ts
M  apps/api/src/plugins/index.ts
A  apps/api/src/plugins/sync/provider-rate-limit-headers.ts
A  apps/api/src/plugins/sync/resolve-workflow-column.ts
M  apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
A  apps/api/src/plugins/tangled/api-contract.test.ts
A  apps/api/src/plugins/tangled/api-contract.ts
A  apps/api/src/plugins/tangled/api-url.test.ts
A  apps/api/src/plugins/tangled/api-url.ts
A  apps/api/src/plugins/tangled/apply-workflow.ts
A  apps/api/src/plugins/tangled/config.test.ts
A  apps/api/src/plugins/tangled/config.ts
A  apps/api/src/plugins/tangled/connection.ts
A  apps/api/src/plugins/tangled/index.ts
A  apps/api/src/plugins/tangled/log-failure.test.ts
A  apps/api/src/plugins/tangled/log-failure.ts
A  apps/api/src/plugins/tangled/payload.test.ts
A  apps/api/src/plugins/tangled/payload.ts
A  apps/api/src/plugins/tangled/public-lookup.test.ts
A  apps/api/src/plugins/tangled/public-lookup.ts
A  apps/api/src/plugins/tangled/read-client.test.ts
A  apps/api/src/plugins/tangled/read-client.ts
A  apps/api/src/plugins/tangled/reconcile-branch.ts
A  apps/api/src/plugins/tangled/record-outcome.ts
A  apps/api/src/plugins/tangled/remove-missing-branch.ts
A  apps/api/src/plugins/tangled/request-json.test.ts
A  apps/api/src/plugins/tangled/request-json.ts
A  apps/api/src/plugins/tangled/stored-branch-head.ts
A  apps/api/src/plugins/tangled/transaction-admission.ts
A  apps/api/src/plugins/tangled/utils/verify-signature.test.ts
A  apps/api/src/plugins/tangled/utils/verify-signature.ts
M  apps/api/src/plugins/telegram/client.ts
MM apps/api/src/plugins/telegram/config.ts
MM apps/api/src/plugins/telegram/events.ts
M  apps/api/src/project/index.ts
A  apps/api/src/public-asset-routes.ts
A  apps/api/src/public-routes.ts
M  apps/api/src/scheduler/index.ts
M  apps/api/src/scheduler/leader-lock.ts
A  apps/api/src/scheduler/tangled-branch-reconciliation.ts
M  apps/api/src/slack-integration/index.ts
M  apps/api/src/slack-integration/response.ts
M  apps/api/src/slack-integration/schema.ts
A  apps/api/src/tangled-integration/controllers/create-tangled-integration.ts
A  apps/api/src/tangled-integration/controllers/delete-tangled-integration.ts
A  apps/api/src/tangled-integration/controllers/get-tangled-outcome.ts
A  apps/api/src/tangled-integration/controllers/project-connection.ts
A  apps/api/src/tangled-integration/controllers/update-tangled-integration.ts
A  apps/api/src/tangled-integration/controllers/verify-tangled-repository.ts
A  apps/api/src/tangled-integration/index.ts
A  apps/api/src/tangled-integration/response.ts
A  apps/api/src/tangled-integration/schema.ts
A  apps/api/src/tangled-integration/webhook.ts
M  apps/api/src/task/controllers/bulk-update-tasks.ts
M  apps/api/src/task/controllers/delete-task.ts
M  apps/api/src/task/controllers/duplicate-task.ts
M  apps/api/src/task/controllers/get-tasks.ts
M  apps/api/src/task/controllers/import-tasks.ts
M  apps/api/src/task/controllers/move-task.ts
A  apps/api/src/task/controllers/patch-task.ts
M  apps/api/src/task/controllers/reorder-tasks.ts
A  apps/api/src/task/controllers/resolve-task-status-column.ts
M  apps/api/src/task/controllers/task-mutation-effects.ts
M  apps/api/src/task/controllers/update-task-assignee.ts
M  apps/api/src/task/controllers/update-task-description.ts
M  apps/api/src/task/controllers/update-task-due-date.ts
M  apps/api/src/task/controllers/update-task-priority.ts
M  apps/api/src/task/controllers/update-task-status.ts
M  apps/api/src/task/controllers/update-task-title.ts
M  apps/api/src/task/controllers/update-task.ts
M  apps/api/src/task/controllers/with-locked-task.ts
M  apps/api/src/task/index.ts
M  apps/api/src/task/schema.ts
M  apps/api/src/telegram-integration/controllers/telegram-controller.ts
M  apps/api/src/telegram-integration/index.ts
M  apps/api/src/telegram-integration/response.ts
 M apps/api/src/telegram-integration/schema.ts
A  apps/api/src/utils/authenticated-api-middleware.ts
A  apps/api/src/utils/check-workspace-role-name.ts
MM apps/api/src/utils/workspace-access-middleware.ts
A  apps/api/src/workflow-rule/schema.test.ts
M  apps/api/src/workflow-rule/schema.ts
M  apps/api/src/ws/broadcast-adapter.ts
M  apps/api/src/ws/index.ts
A  apps/api/src/ws/list-workspace-recipient-ids.ts
A  apps/api/src/ws/project-message-schema.ts
M  apps/api/src/ws/redis-broadcast-adapter.ts
A  apps/api/src/ws/routes.ts
 M docs/feature-development/sync-upstream-2026-11/approvals.md
 M docs/feature-development/sync-upstream-2026-11/feature-progress.md
 M docs/feature-development/sync-upstream-2026-11/implementation-plan.md
 M docs/feature-development/sync-upstream-2026-11/state.json
?? docs/feature-development/sync-upstream-2026-11/execution/p02-brief.md
?? docs/feature-development/sync-upstream-2026-11/execution/p02.md
?? docs/feature-development/sync-upstream-2026-11/review/p02-diff.md
?? docs/feature-development/sync-upstream-2026-11/review/p02-review.md
```

## git diff --stat 6af06fb7d0788235daa9e79659de6f3eb5f40040
```
 apps/api/package.json                              |  11 +-
 .../api/src/activity/controllers/create-comment.ts | 104 +--
 apps/api/src/activity/index.ts                     |  10 +-
 apps/api/src/api-environment.ts                    |  12 +
 apps/api/src/auth.ts                               |  52 +-
 apps/api/src/authenticated-routes.ts               | 153 ++++
 apps/api/src/comment/index.ts                      |   8 +-
 apps/api/src/discord-integration/index.ts          |  14 +-
 apps/api/src/discord-integration/response.ts       |   2 +-
 apps/api/src/discord-integration/schema.ts         |   2 +-
 apps/api/src/events/index.ts                       |  28 +-
 apps/api/src/external-link/schema.ts               |  55 +-
 .../src/generic-webhook-integration/response.ts    |   2 +-
 apps/api/src/generic-webhook-integration/schema.ts |   2 +-
 .../controllers/import-gitea-issues.ts             | 153 ++--
 .../controllers/import-issues.ts                   |  94 ++-
 apps/api/src/github-integration/import-lock.ts     |  69 +-
 apps/api/src/github-integration/import-state.ts    |  12 +-
 apps/api/src/github-integration/index.ts           |   2 +-
 .../publish-import-notifications.ts                |  46 ++
 .../controllers/import-gitlab-issues.ts            | 125 ++--
 .../src/import/numbered-provider-import.test.ts    |  59 ++
 apps/api/src/import/numbered-provider-import.ts    |  76 ++
 apps/api/src/import/read-provider-page.test.ts     |  36 +
 apps/api/src/import/read-provider-page.ts          |  58 ++
 apps/api/src/import/run-provider-pages.ts          |   9 +
 apps/api/src/index.ts                              | 812 ++-------------------
 .../integration-sync/controllers/resume-sync.ts    |   1 +
 apps/api/src/integrations/event-schemas.ts         |  30 +
 apps/api/src/integrations/mask-webhook-url.test.ts |  35 +
 apps/api/src/integrations/mask-webhook-url.ts      |  12 +
 apps/api/src/integrations/response.ts              |  23 -
 apps/api/src/label/complete-label-deletion.ts      |  97 +++
 apps/api/src/label/controllers/delete-label.ts     | 210 +++---
 apps/api/src/label/controllers/update-label.ts     | 129 ++--
 apps/api/src/label/deletion-lock.ts                |  75 +-
 apps/api/src/label/index.ts                        |  17 +-
 .../src/label/is-pending-label-deletion-error.ts   |  16 +
 apps/api/src/label/retry-label-transaction.test.ts |  37 +
 apps/api/src/label/retry-label-transaction.ts      |  29 +
 apps/api/src/mattermost-integration/index.ts       |  14 +-
 apps/api/src/mattermost-integration/response.ts    |   2 +-
 apps/api/src/mattermost-integration/schema.ts      |   2 +-
 apps/api/src/mcp/tools.ts                          |   7 +-
 apps/api/src/plugin-host/assets/content-type.ts    |  31 +
 apps/api/src/plugin-host/assets/etag.ts            |  18 +
 .../api/src/plugin-host/assets/parse-asset-path.ts |  27 +
 .../src/plugin-host/assets/resolve-asset-file.ts   |  28 +
 .../src/plugin-host/assets/serve-plugin-asset.ts   |  44 ++
 .../plugin-host/config/load-configured-plugins.ts  |  42 ++
 .../src/plugin-host/context/create-plugin-apps.ts  |  51 ++
 .../plugin-host/context/create-server-context.ts   |  63 ++
 apps/api/src/plugin-host/context/guards.ts         |  63 ++
 apps/api/src/plugin-host/context/logger.ts         |  10 +
 apps/api/src/plugin-host/context/permission-map.ts |  11 +
 .../src/plugin-host/context/plugin-jobs.test.ts    | 139 ++++
 apps/api/src/plugin-host/context/plugin-jobs.ts    |  86 +++
 .../context/renew-while-running.test.ts            |  61 ++
 .../src/plugin-host/context/renew-while-running.ts |  12 +
 apps/api/src/plugin-host/context/request-auth.ts   |  25 +
 .../src/plugin-host/context/start-server-plugin.ts |  23 +
 apps/api/src/plugin-host/context/storage.ts        | 112 +++
 .../src/plugin-host/controllers/list-plugins.ts    |  19 +
 .../plugin-host/controllers/purge-plugin-data.ts   |  40 +
 .../src/plugin-host/controllers/purge-refusal.ts   |  13 +
 .../plugin-host/controllers/to-plugin-summary.ts   |  53 ++
 .../controllers/update-workspace-plugin.ts         |  81 ++
 apps/api/src/plugin-host/data/plugin-data.ts       |  32 +
 .../data/workspace-plugin-write.test.ts            |  46 ++
 .../src/plugin-host/data/workspace-plugin-write.ts |  32 +
 apps/api/src/plugin-host/data/workspace-plugins.ts | 100 +++
 .../src/plugin-host/enablement/resolve-enabled.ts  |  43 ++
 apps/api/src/plugin-host/events/deliver-event.ts   |  31 +
 apps/api/src/plugin-host/events/event-bridge.ts    |  62 ++
 .../api/src/plugin-host/events/event-workspaces.ts |  24 +
 .../src/plugin-host/events/map-internal-event.ts   | 182 +++++
 apps/api/src/plugin-host/index.ts                  |   8 +
 apps/api/src/plugin-host/loader/load-plugins.ts    |  66 ++
 apps/api/src/plugin-host/plugin-path.ts            |   7 +
 apps/api/src/plugin-host/registry.ts               |  26 +
 .../plugin-host/routes/dispatch-plugin-route.ts    |  26 +
 .../plugin-host/routes/dispatch-plugin-webhook.ts  |  10 +
 apps/api/src/plugin-host/routes/index.ts           | 142 ++++
 apps/api/src/plugin-host/routes/response.ts        | 121 +++
 apps/api/src/plugin-host/routes/schema.ts          |  31 +
 apps/api/src/plugin-host/types.ts                  |  38 +
 apps/api/src/plugins/gitea/utils/gitea-api.ts      |   3 +
 apps/api/src/plugins/gitea/utils/resolve-column.ts |  65 +-
 .../api/src/plugins/gitea/webhooks/issue-closed.ts |  45 +-
 .../src/plugins/gitea/webhooks/issue-labeled.ts    |   3 +
 .../api/src/plugins/gitea/webhooks/issue-opened.ts |   1 +
 .../src/plugins/gitea/webhooks/issue-reopened.ts   |  45 +-
 .../plugins/gitea/webhooks/pull-request-closed.ts  |  48 +-
 .../plugins/gitea/webhooks/pull-request-opened.ts  |   5 +-
 apps/api/src/plugins/gitea/webhooks/push.ts        |   5 +-
 .../github/services/apply-observed-task-value.ts   |   6 +-
 .../api/src/plugins/github/utils/resolve-column.ts |  67 +-
 .../src/plugins/github/webhooks/issue-closed.ts    |  45 +-
 .../src/plugins/github/webhooks/issue-opened.ts    |   1 +
 .../src/plugins/github/webhooks/issue-reopened.ts  |  45 +-
 .../plugins/github/webhooks/pull-request-closed.ts |  48 +-
 .../plugins/github/webhooks/pull-request-opened.ts |   5 +-
 apps/api/src/plugins/github/webhooks/push.ts       |   7 +-
 apps/api/src/plugins/gitlab/utils/gitlab-api.ts    |   3 +
 .../api/src/plugins/gitlab/utils/resolve-column.ts |  65 +-
 .../src/plugins/gitlab/webhooks/issue-closed.ts    |  43 +-
 .../src/plugins/gitlab/webhooks/issue-opened.ts    |   1 +
 .../src/plugins/gitlab/webhooks/issue-reopened.ts  |  43 +-
 .../src/plugins/gitlab/webhooks/issue-updated.ts   |   4 +
 .../gitlab/webhooks/merge-request-closed.ts        |  49 +-
 .../gitlab/webhooks/merge-request-opened.ts        |   5 +-
 apps/api/src/plugins/gitlab/webhooks/push.ts       |   5 +-
 apps/api/src/plugins/index.ts                      |   2 +
 .../plugins/sync/provider-rate-limit-headers.ts    |  16 +
 .../src/plugins/sync/resolve-workflow-column.ts    |  77 ++
 .../plugins/sync/sync-label-fields-from-issue.ts   |   6 +
 apps/api/src/plugins/tangled/api-contract.test.ts  | 162 ++++
 apps/api/src/plugins/tangled/api-contract.ts       |  74 ++
 apps/api/src/plugins/tangled/api-url.test.ts       | 105 +++
 apps/api/src/plugins/tangled/api-url.ts            |  73 ++
 apps/api/src/plugins/tangled/apply-workflow.ts     | 112 +++
 apps/api/src/plugins/tangled/config.test.ts        | 104 +++
 apps/api/src/plugins/tangled/config.ts             |  84 +++
 apps/api/src/plugins/tangled/connection.ts         |  99 +++
 apps/api/src/plugins/tangled/index.ts              |   8 +
 apps/api/src/plugins/tangled/log-failure.test.ts   |  59 ++
 apps/api/src/plugins/tangled/log-failure.ts        |  55 ++
 apps/api/src/plugins/tangled/payload.test.ts       |  90 +++
 apps/api/src/plugins/tangled/payload.ts            |  88 +++
 apps/api/src/plugins/tangled/public-lookup.test.ts | 121 +++
 apps/api/src/plugins/tangled/public-lookup.ts      |  75 ++
 apps/api/src/plugins/tangled/read-client.test.ts   | 155 ++++
 apps/api/src/plugins/tangled/read-client.ts        | 112 +++
 apps/api/src/plugins/tangled/reconcile-branch.ts   | 182 +++++
 apps/api/src/plugins/tangled/record-outcome.ts     |  19 +
 .../src/plugins/tangled/remove-missing-branch.ts   |  67 ++
 apps/api/src/plugins/tangled/request-json.test.ts  | 233 ++++++
 apps/api/src/plugins/tangled/request-json.ts       | 121 +++
 apps/api/src/plugins/tangled/stored-branch-head.ts |  16 +
 .../src/plugins/tangled/transaction-admission.ts   |  48 ++
 .../plugins/tangled/utils/verify-signature.test.ts |  54 ++
 .../src/plugins/tangled/utils/verify-signature.ts  |  24 +
 apps/api/src/plugins/telegram/client.ts            |  13 +-
 apps/api/src/plugins/telegram/config.ts            |  43 ++
 apps/api/src/plugins/telegram/events.ts            |  18 +-
 apps/api/src/project/index.ts                      |  14 +-
 apps/api/src/public-asset-routes.ts                | 191 +++++
 apps/api/src/public-routes.ts                      | 191 +++++
 apps/api/src/scheduler/index.ts                    |  11 +
 apps/api/src/scheduler/leader-lock.ts              |  68 +-
 .../src/scheduler/tangled-branch-reconciliation.ts | 188 +++++
 apps/api/src/slack-integration/index.ts            |  14 +-
 apps/api/src/slack-integration/response.ts         |   2 +-
 apps/api/src/slack-integration/schema.ts           |   2 +-
 .../controllers/create-tangled-integration.ts      |  84 +++
 .../controllers/delete-tangled-integration.ts      |  21 +
 .../controllers/get-tangled-outcome.ts             |  30 +
 .../controllers/project-connection.ts              |  28 +
 .../controllers/update-tangled-integration.ts      | 100 +++
 .../controllers/verify-tangled-repository.ts       |  27 +
 apps/api/src/tangled-integration/index.ts          | 168 +++++
 apps/api/src/tangled-integration/response.ts       |  26 +
 apps/api/src/tangled-integration/schema.ts         |  38 +
 apps/api/src/tangled-integration/webhook.ts        | 135 ++++
 apps/api/src/task/controllers/bulk-update-tasks.ts | 145 ++--
 apps/api/src/task/controllers/delete-task.ts       |   2 +
 apps/api/src/task/controllers/duplicate-task.ts    |   1 +
 apps/api/src/task/controllers/get-tasks.ts         |  49 +-
 apps/api/src/task/controllers/import-tasks.ts      |   1 +
 apps/api/src/task/controllers/move-task.ts         |   6 +
 apps/api/src/task/controllers/patch-task.ts        | 105 +++
 apps/api/src/task/controllers/reorder-tasks.ts     |  26 +-
 .../task/controllers/resolve-task-status-column.ts |  33 +
 .../src/task/controllers/task-mutation-effects.ts  |   6 +-
 .../src/task/controllers/update-task-assignee.ts   |  66 +-
 .../task/controllers/update-task-description.ts    |  34 +-
 .../src/task/controllers/update-task-due-date.ts   |   9 +-
 .../src/task/controllers/update-task-priority.ts   |  34 +-
 .../api/src/task/controllers/update-task-status.ts |  55 +-
 apps/api/src/task/controllers/update-task-title.ts |   7 +-
 apps/api/src/task/controllers/update-task.ts       |  23 +-
 apps/api/src/task/controllers/with-locked-task.ts  |  18 +-
 apps/api/src/task/index.ts                         |  57 +-
 apps/api/src/task/schema.ts                        |  22 +-
 .../controllers/telegram-controller.ts             | 114 +++
 apps/api/src/telegram-integration/index.ts         |  68 +-
 apps/api/src/telegram-integration/response.ts      |   6 +-
 apps/api/src/telegram-integration/schema.ts        |  21 +
 apps/api/src/utils/authenticated-api-middleware.ts |  37 +
 apps/api/src/utils/check-workspace-role-name.ts    |  45 ++
 apps/api/src/utils/workspace-access-middleware.ts  | 104 +--
 apps/api/src/workflow-rule/schema.test.ts          |  38 +
 apps/api/src/workflow-rule/schema.ts               |  23 +-
 apps/api/src/ws/broadcast-adapter.ts               |  13 +-
 apps/api/src/ws/index.ts                           | 113 +--
 apps/api/src/ws/list-workspace-recipient-ids.ts    |  20 +
 apps/api/src/ws/project-message-schema.ts          |  43 ++
 apps/api/src/ws/redis-broadcast-adapter.ts         |  20 +-
 apps/api/src/ws/routes.ts                          | 113 +++
 .../sync-upstream-2026-11/approvals.md             |  17 +
 .../sync-upstream-2026-11/feature-progress.md      |  10 +-
 .../sync-upstream-2026-11/implementation-plan.md   |  21 +-
 .../sync-upstream-2026-11/state.json               | 278 +++----
 203 files changed, 8814 insertions(+), 2325 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/package.json
- apps/api/src/activity/controllers/create-comment.ts
- apps/api/src/activity/index.ts
- apps/api/src/api-environment.ts
- apps/api/src/auth.ts
- apps/api/src/authenticated-routes.ts
- apps/api/src/comment/index.ts
- apps/api/src/discord-integration/index.ts
- apps/api/src/discord-integration/response.ts
- apps/api/src/discord-integration/schema.ts
- apps/api/src/events/index.ts
- apps/api/src/external-link/schema.ts
- apps/api/src/generic-webhook-integration/response.ts
- apps/api/src/generic-webhook-integration/schema.ts
- apps/api/src/gitea-integration/controllers/import-gitea-issues.ts
- apps/api/src/github-integration/controllers/import-issues.ts
- apps/api/src/github-integration/import-lock.ts
- apps/api/src/github-integration/import-state.ts
- apps/api/src/github-integration/index.ts
- apps/api/src/github-integration/publish-import-notifications.ts
- apps/api/src/gitlab-integration/controllers/import-gitlab-issues.ts
- apps/api/src/import/numbered-provider-import.test.ts
- apps/api/src/import/numbered-provider-import.ts
- apps/api/src/import/read-provider-page.test.ts
- apps/api/src/import/read-provider-page.ts
- apps/api/src/import/run-provider-pages.ts
- apps/api/src/index.ts
- apps/api/src/integration-sync/controllers/resume-sync.ts
- apps/api/src/integrations/event-schemas.ts
- apps/api/src/integrations/mask-webhook-url.test.ts
- apps/api/src/integrations/mask-webhook-url.ts
- apps/api/src/integrations/response.ts
- apps/api/src/label/complete-label-deletion.ts
- apps/api/src/label/controllers/delete-label.ts
- apps/api/src/label/controllers/update-label.ts
- apps/api/src/label/deletion-lock.ts
- apps/api/src/label/index.ts
- apps/api/src/label/is-pending-label-deletion-error.ts
- apps/api/src/label/retry-label-transaction.test.ts
- apps/api/src/label/retry-label-transaction.ts
- apps/api/src/mattermost-integration/index.ts
- apps/api/src/mattermost-integration/response.ts
- apps/api/src/mattermost-integration/schema.ts
- apps/api/src/mcp/tools.ts
- apps/api/src/plugin-host/assets/content-type.ts
- apps/api/src/plugin-host/assets/etag.ts
- apps/api/src/plugin-host/assets/parse-asset-path.ts
- apps/api/src/plugin-host/assets/resolve-asset-file.ts
- apps/api/src/plugin-host/assets/serve-plugin-asset.ts
- apps/api/src/plugin-host/config/load-configured-plugins.ts
- apps/api/src/plugin-host/context/create-plugin-apps.ts
- apps/api/src/plugin-host/context/create-server-context.ts
- apps/api/src/plugin-host/context/guards.ts
- apps/api/src/plugin-host/context/logger.ts
- apps/api/src/plugin-host/context/permission-map.ts
- apps/api/src/plugin-host/context/plugin-jobs.test.ts
- apps/api/src/plugin-host/context/plugin-jobs.ts
- apps/api/src/plugin-host/context/renew-while-running.test.ts
- apps/api/src/plugin-host/context/renew-while-running.ts
- apps/api/src/plugin-host/context/request-auth.ts
- apps/api/src/plugin-host/context/start-server-plugin.ts
- apps/api/src/plugin-host/context/storage.ts
- apps/api/src/plugin-host/controllers/list-plugins.ts
- apps/api/src/plugin-host/controllers/purge-plugin-data.ts
- apps/api/src/plugin-host/controllers/purge-refusal.ts
- apps/api/src/plugin-host/controllers/to-plugin-summary.ts
- apps/api/src/plugin-host/controllers/update-workspace-plugin.ts
- apps/api/src/plugin-host/data/plugin-data.ts
- apps/api/src/plugin-host/data/workspace-plugin-write.test.ts
- apps/api/src/plugin-host/data/workspace-plugin-write.ts
- apps/api/src/plugin-host/data/workspace-plugins.ts
- apps/api/src/plugin-host/enablement/resolve-enabled.ts
- apps/api/src/plugin-host/events/deliver-event.ts
- apps/api/src/plugin-host/events/event-bridge.ts
- apps/api/src/plugin-host/events/event-workspaces.ts
- apps/api/src/plugin-host/events/map-internal-event.ts
- apps/api/src/plugin-host/index.ts
- apps/api/src/plugin-host/loader/load-plugins.ts
- apps/api/src/plugin-host/plugin-path.ts
- apps/api/src/plugin-host/registry.ts
- apps/api/src/plugin-host/routes/dispatch-plugin-route.ts
- apps/api/src/plugin-host/routes/dispatch-plugin-webhook.ts
- apps/api/src/plugin-host/routes/index.ts
- apps/api/src/plugin-host/routes/response.ts
- apps/api/src/plugin-host/routes/schema.ts
- apps/api/src/plugin-host/types.ts
- apps/api/src/plugins/gitea/utils/gitea-api.ts
- apps/api/src/plugins/gitea/utils/resolve-column.ts
- apps/api/src/plugins/gitea/webhooks/issue-closed.ts
- apps/api/src/plugins/gitea/webhooks/issue-labeled.ts
- apps/api/src/plugins/gitea/webhooks/issue-opened.ts
- apps/api/src/plugins/gitea/webhooks/issue-reopened.ts
- apps/api/src/plugins/gitea/webhooks/pull-request-closed.ts
- apps/api/src/plugins/gitea/webhooks/pull-request-opened.ts
- apps/api/src/plugins/gitea/webhooks/push.ts
- apps/api/src/plugins/github/services/apply-observed-task-value.ts
- apps/api/src/plugins/github/utils/resolve-column.ts
- apps/api/src/plugins/github/webhooks/issue-closed.ts
- apps/api/src/plugins/github/webhooks/issue-opened.ts
- apps/api/src/plugins/github/webhooks/issue-reopened.ts
- apps/api/src/plugins/github/webhooks/pull-request-closed.ts
- apps/api/src/plugins/github/webhooks/pull-request-opened.ts
- apps/api/src/plugins/github/webhooks/push.ts
- apps/api/src/plugins/gitlab/utils/gitlab-api.ts
- apps/api/src/plugins/gitlab/utils/resolve-column.ts
- apps/api/src/plugins/gitlab/webhooks/issue-closed.ts
- apps/api/src/plugins/gitlab/webhooks/issue-opened.ts
- apps/api/src/plugins/gitlab/webhooks/issue-reopened.ts
- apps/api/src/plugins/gitlab/webhooks/issue-updated.ts
- apps/api/src/plugins/gitlab/webhooks/merge-request-closed.ts
- apps/api/src/plugins/gitlab/webhooks/merge-request-opened.ts
- apps/api/src/plugins/gitlab/webhooks/push.ts
- apps/api/src/plugins/index.ts
- apps/api/src/plugins/sync/provider-rate-limit-headers.ts
- apps/api/src/plugins/sync/resolve-workflow-column.ts
- apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
- apps/api/src/plugins/tangled/api-contract.test.ts
- apps/api/src/plugins/tangled/api-contract.ts
- apps/api/src/plugins/tangled/api-url.test.ts
- apps/api/src/plugins/tangled/api-url.ts
- apps/api/src/plugins/tangled/apply-workflow.ts
- apps/api/src/plugins/tangled/config.test.ts
- apps/api/src/plugins/tangled/config.ts
- apps/api/src/plugins/tangled/connection.ts
- apps/api/src/plugins/tangled/index.ts
- apps/api/src/plugins/tangled/log-failure.test.ts
- apps/api/src/plugins/tangled/log-failure.ts
- apps/api/src/plugins/tangled/payload.test.ts
- apps/api/src/plugins/tangled/payload.ts
- apps/api/src/plugins/tangled/public-lookup.test.ts
- apps/api/src/plugins/tangled/public-lookup.ts
- apps/api/src/plugins/tangled/read-client.test.ts
- apps/api/src/plugins/tangled/read-client.ts
- apps/api/src/plugins/tangled/reconcile-branch.ts
- apps/api/src/plugins/tangled/record-outcome.ts
- apps/api/src/plugins/tangled/remove-missing-branch.ts
- apps/api/src/plugins/tangled/request-json.test.ts
- apps/api/src/plugins/tangled/request-json.ts
- apps/api/src/plugins/tangled/stored-branch-head.ts
- apps/api/src/plugins/tangled/transaction-admission.ts
- apps/api/src/plugins/tangled/utils/verify-signature.test.ts
- apps/api/src/plugins/tangled/utils/verify-signature.ts
- apps/api/src/plugins/telegram/client.ts
- apps/api/src/plugins/telegram/config.ts
- apps/api/src/plugins/telegram/events.ts
- apps/api/src/project/index.ts
- apps/api/src/public-asset-routes.ts
- apps/api/src/public-routes.ts
- apps/api/src/scheduler/index.ts
- apps/api/src/scheduler/leader-lock.ts
- apps/api/src/scheduler/tangled-branch-reconciliation.ts
- apps/api/src/slack-integration/index.ts
- apps/api/src/slack-integration/response.ts
- apps/api/src/slack-integration/schema.ts
- apps/api/src/tangled-integration/controllers/create-tangled-integration.ts
- apps/api/src/tangled-integration/controllers/delete-tangled-integration.ts
- apps/api/src/tangled-integration/controllers/get-tangled-outcome.ts
- apps/api/src/tangled-integration/controllers/project-connection.ts
- apps/api/src/tangled-integration/controllers/update-tangled-integration.ts
- apps/api/src/tangled-integration/controllers/verify-tangled-repository.ts
- apps/api/src/tangled-integration/index.ts
- apps/api/src/tangled-integration/response.ts
- apps/api/src/tangled-integration/schema.ts
- apps/api/src/tangled-integration/webhook.ts
- apps/api/src/task/controllers/bulk-update-tasks.ts
- apps/api/src/task/controllers/delete-task.ts
- apps/api/src/task/controllers/duplicate-task.ts
- apps/api/src/task/controllers/get-tasks.ts
- apps/api/src/task/controllers/import-tasks.ts
- apps/api/src/task/controllers/move-task.ts
- apps/api/src/task/controllers/patch-task.ts
- apps/api/src/task/controllers/reorder-tasks.ts
- apps/api/src/task/controllers/resolve-task-status-column.ts
- apps/api/src/task/controllers/task-mutation-effects.ts
- apps/api/src/task/controllers/update-task-assignee.ts
- apps/api/src/task/controllers/update-task-description.ts
- apps/api/src/task/controllers/update-task-due-date.ts
- apps/api/src/task/controllers/update-task-priority.ts
- apps/api/src/task/controllers/update-task-status.ts
- apps/api/src/task/controllers/update-task-title.ts
- apps/api/src/task/controllers/update-task.ts
- apps/api/src/task/controllers/with-locked-task.ts
- apps/api/src/task/index.ts
- apps/api/src/task/schema.ts
- apps/api/src/telegram-integration/controllers/telegram-controller.ts
- apps/api/src/telegram-integration/index.ts
- apps/api/src/telegram-integration/response.ts
- apps/api/src/telegram-integration/schema.ts
- apps/api/src/utils/authenticated-api-middleware.ts
- apps/api/src/utils/check-workspace-role-name.ts
- apps/api/src/utils/workspace-access-middleware.ts
- apps/api/src/workflow-rule/schema.test.ts
- apps/api/src/workflow-rule/schema.ts
- apps/api/src/ws/broadcast-adapter.ts
- apps/api/src/ws/index.ts
- apps/api/src/ws/list-workspace-recipient-ids.ts
- apps/api/src/ws/project-message-schema.ts
- apps/api/src/ws/redis-broadcast-adapter.ts
- apps/api/src/ws/routes.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
