# P3 - API surface + OpenAPI: Git change report

Base SHA: 297a426e6fd037285747d280201d5198852ef31a

## git status
```
M  apps/api/src/activity/controllers/create-activities.ts
M  apps/api/src/activity/controllers/create-activity.ts
A  apps/api/src/activity/controllers/create-comment.test.ts
M  apps/api/src/activity/controllers/create-comment.ts
M  apps/api/src/activity/controllers/delete-comment.ts
M  apps/api/src/activity/controllers/get-activities.ts
M  apps/api/src/activity/controllers/get-workspace-activities.ts
A  apps/api/src/activity/controllers/mutate-comment.ts
M  apps/api/src/activity/controllers/update-comment.ts
A  apps/api/src/activity/external-actor.test.ts
A  apps/api/src/activity/external-actor.ts
M  apps/api/src/activity/index.ts
M  apps/api/src/activity/response.ts
M  apps/api/src/admin/controllers/update-user.ts
A  apps/api/src/admin/roles/require-trusted-admin-origin.ts
M  apps/api/src/admin/user-account-routes.ts
M  apps/api/src/admin/user-routes.ts
A  apps/api/src/admin/users/account-email-subjects.test.ts
M  apps/api/src/admin/users/account-email-subjects.ts
M  apps/api/src/admin/webhook-routes.ts
M  apps/api/src/auth.ts
M  apps/api/src/billing/index.ts
M  apps/api/src/calendar-feed/index.ts
A  apps/api/src/calendar-feed/labels.ts
M  apps/api/src/calendar-feed/service.ts
M  apps/api/src/column/controllers/reorder-columns.ts
M  apps/api/src/comment/index.ts
M  apps/api/src/custom-field/choice-options.ts
M  apps/api/src/events/index.ts
A  apps/api/src/events/pending.ts
M  apps/api/src/gitea-integration/controllers/import-gitea-issues.ts
M  apps/api/src/gitea-integration/index.ts
M  apps/api/src/github-integration/controllers/import-issues.ts
M  apps/api/src/github-integration/import-lock.ts
M  apps/api/src/github-integration/import-state.ts
M  apps/api/src/gitlab-integration/controllers/import-gitlab-issues.ts
M  apps/api/src/gitlab-integration/index.ts
M  apps/api/src/import/writer/write-import-labels.ts
M  apps/api/src/index.ts
M  apps/api/src/integration-sync/controllers/apply-resume.ts
M  apps/api/src/integration-sync/controllers/review-resume.ts
M  apps/api/src/label/controllers/assign-label-to-task.ts
A  apps/api/src/label/controllers/bulk-task-labels.ts
M  apps/api/src/label/controllers/create-label.ts
M  apps/api/src/label/controllers/delete-label.ts
M  apps/api/src/label/controllers/get-label.ts
M  apps/api/src/label/controllers/get-labels-by-task-id.ts
M  apps/api/src/label/controllers/get-labels-by-workspace-id.ts
M  apps/api/src/label/controllers/unassign-label-from-task.ts
M  apps/api/src/label/controllers/update-label.ts
A  apps/api/src/label/copy-task-labels.ts
A  apps/api/src/label/ensure-workspace-label.ts
M  apps/api/src/label/index.ts
A  apps/api/src/label/insert-task-label.ts
A  apps/api/src/label/lock-label-definition.ts
A  apps/api/src/label/lock-label-task.ts
M  apps/api/src/label/schema.ts
A  apps/api/src/label/sync-new-task-label.ts
A  apps/api/src/label/visible-workspace-label.ts
A  apps/api/src/label/with-label-transaction.ts
M  apps/api/src/mcp/oauth.ts
M  apps/api/src/notification-preferences/delivery-copy.test.ts
M  apps/api/src/notification-preferences/delivery-copy.ts
M  apps/api/src/notification-preferences/delivery.ts
M  apps/api/src/notification/controllers/create-notification.ts
M  apps/api/src/oauth/index.ts
M  apps/api/src/plugin-host/context/plugin-jobs.test.ts
M  apps/api/src/plugin-host/context/plugin-jobs.ts
M  apps/api/src/plugins/discord/events.ts
M  apps/api/src/plugins/generic-webhook/events.ts
M  apps/api/src/plugins/gitea/events/task-created.ts
M  apps/api/src/plugins/gitea/utils/gitea-api.ts
A  apps/api/src/plugins/gitea/utils/webhook-actor.ts
M  apps/api/src/plugins/gitea/webhooks/issue-closed.ts
M  apps/api/src/plugins/gitea/webhooks/issue-comment-created.ts
M  apps/api/src/plugins/gitea/webhooks/issue-edited.ts
M  apps/api/src/plugins/gitea/webhooks/issue-opened.ts
M  apps/api/src/plugins/gitea/webhooks/issue-reopened.ts
M  apps/api/src/plugins/gitea/webhooks/pull-request-closed.ts
M  apps/api/src/plugins/gitea/webhooks/pull-request-opened.ts
M  apps/api/src/plugins/gitea/webhooks/push.ts
M  apps/api/src/plugins/github/events/task-created.ts
M  apps/api/src/plugins/github/events/task-description-changed.ts
M  apps/api/src/plugins/github/events/task-title-changed.ts
M  apps/api/src/plugins/github/services/apply-observed-task-value.ts
M  apps/api/src/plugins/github/services/defer-issue-edit.ts
A  apps/api/src/plugins/github/services/defer-restored-task-text.ts
M  apps/api/src/plugins/github/services/deferred-issue-edits.ts
A  apps/api/src/plugins/github/services/detached-issue.ts
M  apps/api/src/plugins/github/services/integration-task-scope.ts
M  apps/api/src/plugins/github/services/link-manager.ts
A  apps/api/src/plugins/github/services/queue-github-move.ts
M  apps/api/src/plugins/github/services/reconcile-issue-state.ts
A  apps/api/src/plugins/github/services/replay-github-moves.ts
A  apps/api/src/plugins/github/services/restore-issue-job.ts
M  apps/api/src/plugins/github/services/sync-latest-task-value.ts
A  apps/api/src/plugins/github/services/sync-restored-issue.ts
M  apps/api/src/plugins/github/services/task-service.ts
M  apps/api/src/plugins/github/services/with-integration-link.ts
M  apps/api/src/plugins/github/utils/labels.ts
A  apps/api/src/plugins/github/utils/restore-retry.test.ts
A  apps/api/src/plugins/github/utils/restore-retry.ts
A  apps/api/src/plugins/github/utils/webhook-actor.ts
M  apps/api/src/plugins/github/webhooks/issue-closed.ts
M  apps/api/src/plugins/github/webhooks/issue-comment-created.ts
M  apps/api/src/plugins/github/webhooks/issue-edited.ts
M  apps/api/src/plugins/github/webhooks/issue-opened.ts
M  apps/api/src/plugins/github/webhooks/issue-reopened.ts
M  apps/api/src/plugins/github/webhooks/pull-request-closed.ts
M  apps/api/src/plugins/github/webhooks/pull-request-opened.ts
M  apps/api/src/plugins/github/webhooks/push.ts
M  apps/api/src/plugins/gitlab/events/task-created.ts
M  apps/api/src/plugins/gitlab/utils/gitlab-api.ts
A  apps/api/src/plugins/gitlab/utils/webhook-actor.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-closed.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-opened.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-reopened.ts
M  apps/api/src/plugins/gitlab/webhooks/issue-updated.ts
M  apps/api/src/plugins/gitlab/webhooks/merge-request-closed.ts
M  apps/api/src/plugins/gitlab/webhooks/merge-request-opened.ts
M  apps/api/src/plugins/gitlab/webhooks/note-created.ts
M  apps/api/src/plugins/gitlab/webhooks/push.ts
M  apps/api/src/plugins/mattermost/events.ts
M  apps/api/src/plugins/registry.ts
M  apps/api/src/plugins/slack/events.ts
A  apps/api/src/plugins/sync/claim-confirmed-issue.ts
A  apps/api/src/plugins/sync/create-issue-once.ts
M  apps/api/src/plugins/sync/create-task-issue.ts
M  apps/api/src/plugins/sync/dispatch-issue-write.ts
M  apps/api/src/plugins/sync/eligibility.ts
A  apps/api/src/plugins/sync/fetch-deferred-issue-open.ts
M  apps/api/src/plugins/sync/initialize-task-issue.ts
M  apps/api/src/plugins/sync/initialize-task-text.ts
M  apps/api/src/plugins/sync/integrations.ts
A  apps/api/src/plugins/sync/issue-creation-scope.ts
A  apps/api/src/plugins/sync/issue-initialization-receipt.ts
A  apps/api/src/plugins/sync/issue-preparation-error.ts
A  apps/api/src/plugins/sync/issue-sync-failure.test.ts
A  apps/api/src/plugins/sync/issue-sync-failure.ts
A  apps/api/src/plugins/sync/issue-text-receipt.ts
M  apps/api/src/plugins/sync/lease.ts
M  apps/api/src/plugins/sync/provider-issue.ts
M  apps/api/src/plugins/sync/reconcile.ts
M  apps/api/src/plugins/sync/reconciliation-predicate.ts
A  apps/api/src/plugins/sync/replay-deferred-issue-opens.ts
M  apps/api/src/plugins/sync/replay-deferred-label-fields.ts
A  apps/api/src/plugins/sync/replay-issue-creation-receipts.ts
M  apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
M  apps/api/src/plugins/sync/sync-task-field-labels.ts
A  apps/api/src/plugins/sync/wait-for-issue-creation.ts
M  apps/api/src/plugins/tangled/apply-workflow.ts
M  apps/api/src/plugins/telegram/events.ts
M  apps/api/src/plugins/types.ts
M  apps/api/src/project/controllers/move-project.ts
M  apps/api/src/scheduler/due-date-reminders.ts
M  apps/api/src/scheduler/index.ts
M  apps/api/src/scheduler/project-webhook-reminders.ts
A  apps/api/src/scheduler/reminder-due-condition.ts
M  apps/api/src/scheduler/reminder-timing.ts
A  apps/api/src/server-requests.ts
A  apps/api/src/shutdown-server.ts
M  apps/api/src/storage/cleanup-assets.ts
M  apps/api/src/storage/cleanup-queue.ts
M  apps/api/src/task-relation/controllers/get-task-relations.ts
M  apps/api/src/task-relation/response.ts
M  apps/api/src/task/controllers/bulk-update-tasks.ts
M  apps/api/src/task/controllers/create-task.ts
M  apps/api/src/task/controllers/duplicate-task.ts
M  apps/api/src/task/controllers/get-tasks.ts
M  apps/api/src/task/controllers/import-tasks.ts
A  apps/api/src/task/controllers/lock-confirmed-column.ts
A  apps/api/src/task/controllers/lock-task-update-access.ts
M  apps/api/src/task/controllers/move-task.ts
M  apps/api/src/task/controllers/patch-task.ts
A  apps/api/src/task/controllers/reorder-snapshot.ts
M  apps/api/src/task/controllers/reorder-tasks.ts
M  apps/api/src/task/controllers/require-task-permission.ts
A  apps/api/src/task/controllers/resolve-due-date.ts
A  apps/api/src/task/controllers/resolve-task-edit-column.ts
A  apps/api/src/task/controllers/task-mutation-effects.test.ts
M  apps/api/src/task/controllers/task-mutation-effects.ts
M  apps/api/src/task/controllers/update-task-assignee.ts
M  apps/api/src/task/controllers/update-task-description.ts
M  apps/api/src/task/controllers/update-task-due-date.ts
M  apps/api/src/task/controllers/update-task-priority.ts
M  apps/api/src/task/controllers/update-task-status.ts
M  apps/api/src/task/controllers/update-task.ts
M  apps/api/src/task/get-subtask-counts.ts
M  apps/api/src/task/get-subtask-parent-projects.ts
M  apps/api/src/task/index.ts
A  apps/api/src/task/is-time-zone.ts
A  apps/api/src/task/notify-description-mentions.ts
M  apps/api/src/task/recurrence/schema.ts
M  apps/api/src/task/recurrence/subscribe.ts
M  apps/api/src/task/response.ts
M  apps/api/src/task/schema.ts
M  apps/api/src/task/task-is-completed.ts
M  apps/api/src/utils/api-key-usage.test.ts
M  apps/api/src/utils/api-key-usage.ts
A  apps/api/src/utils/auth-email-subjects.test.ts
A  apps/api/src/utils/auth-email-subjects.ts
A  apps/api/src/utils/get-workspace-invitation-email-copy.test.ts
M  apps/api/src/utils/get-workspace-invitation-email-copy.ts
A  apps/api/src/utils/parse-mentions.test.ts
M  apps/api/src/utils/parse-mentions.ts
M  apps/api/src/utils/seed-default-workspace-roles.ts
M  apps/api/src/utils/supported-locales.ts
M  apps/api/src/utils/verify-api-key.ts
M  apps/api/src/utils/workspace-access-middleware.ts
A  apps/api/src/ws/deliver-in-order.ts
M  apps/api/src/ws/index.ts
M  apps/api/src/ws/redis-broadcast-adapter.ts
M  apps/docs/openapi.json
 M docs/feature-development/sync-upstream-2026-12/approvals.md
 M docs/feature-development/sync-upstream-2026-12/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12/state.json
M  tests/api-integration/admin-instance-roles.test.ts
M  tests/api-integration/admin-instance-webhooks.test.ts
M  tests/api-integration/admin-user-credentials.test.ts
M  tests/api-integration/api-key-rate-limit.test.ts
M  tests/api-integration/billing-enforcement.test.ts
A  tests/api-integration/bulk-backlog.test.ts
M  tests/api-integration/calendar-feed.test.ts
M  tests/api-integration/comment.test.ts
M  tests/api-integration/custom-field-hidden-options.test.ts
M  tests/api-integration/date-only-reminders.test.ts
M  tests/api-integration/deferred-issue-edits.test.ts
M  tests/api-integration/due-date-reminders.test.ts
A  tests/api-integration/generic-webhook-actor.test.ts
M  tests/api-integration/github-import-bounds.test.ts
A  tests/api-integration/github-restore-verification.test.ts
M  tests/api-integration/helpers/database.test.ts
M  tests/api-integration/helpers/database.ts
M  tests/api-integration/import.test.ts
A  tests/api-integration/inbound-asset-cleanup.test.ts
M  tests/api-integration/intake-tasks.test.ts
M  tests/api-integration/integration-import-permissions.test.ts
M  tests/api-integration/integration-label-echo-loop.test.ts
A  tests/api-integration/integration-status-change-actor.test.ts
M  tests/api-integration/integration-sync-imported-link.test.ts
M  tests/api-integration/integration-sync-providers.test.ts
M  tests/api-integration/integration-sync-rules.test.ts
M  tests/api-integration/integration-sync-task-moved.test.ts
M  tests/api-integration/integration-task-ownership.test.ts
A  tests/api-integration/issue-creation-races.test.ts
A  tests/api-integration/issue-creation-recovery-identity.test.ts
M  tests/api-integration/label-deletion-bounds.test.ts
M  tests/api-integration/label-deletion-reassignment.test.ts
M  tests/api-integration/label-detach.test.ts
M  tests/api-integration/label-live-updates.test.ts
A  tests/api-integration/label-transfer-scope.test.ts
M  tests/api-integration/label.test.ts
M  tests/api-integration/mcp-code-revocation.test.ts
A  tests/api-integration/move-issue-recovery.test.ts
M  tests/api-integration/not-found-status-codes.test.ts
M  tests/api-integration/notification-access.test.ts
M  tests/api-integration/notification-delivery-events.test.ts
A  tests/api-integration/orphaned-asset-cleanup.test.ts
M  tests/api-integration/project-move.test.ts
A  tests/api-integration/reconcile-253-maintenance.test.ts
M  tests/api-integration/reminder-atomicity.test.ts
M  tests/api-integration/subtask-counts.test.ts
M  tests/api-integration/tangled-webhooks.test.ts
A  tests/api-integration/task-due-date-range.test.ts
M  tests/api-integration/task-duplicate.test.ts
A  tests/api-integration/task-edit-column.test.ts
M  tests/api-integration/task-mutation-parity.test.ts
M  tests/api-integration/task-recurrence.test.ts
M  tests/api-integration/task-related-pages.test.ts
A  tests/api-integration/task-reorder-large.test.ts
M  tests/api-integration/task-reorder.test.ts
A  tests/api-integration/task-start-date.test.ts
M  tests/api-integration/tenant-resource-boundaries.test.ts
A  tests/api-integration/websocket-shutdown.test.ts
M  tests/api-integration/workspace-endpoints.test.ts
A  tests/api-integration/workspace-label-creation.test.ts
A  tests/api-integration/workspace-label-migration.test.ts
M  tests/api-integration/workspace-rbac.test.ts
M  tests/api/billing/session-required.test.ts
M  tests/api/events/publish-event.test.ts
M  tests/api/gitlab-integration/import-gitlab-issues.test.ts
M  tests/api/label/assign-and-unassign-label.test.ts
M  tests/api/mcp-oauth-security.test.ts
M  tests/api/plugins/gitea/comment-sync.test.ts
M  tests/api/plugins/gitea/webhooks/issue-opened.test.ts
M  tests/api/plugins/github/utils/labels.test.ts
M  tests/api/plugins/github/webhooks/issue-opened.test.ts
M  tests/api/plugins/gitlab/webhooks/issue-opened.test.ts
M  tests/api/scheduler/reminder-timing.test.ts
A  tests/api/shutdown-server.test.ts
M  tests/api/utils/workspace-access-middleware.test.ts
M  tests/api/ws/project-move.test.ts
M  tests/api/ws/redis-link-refresh.test.ts
M  tests/e2e/smoke.spec.ts
?? docs/feature-development/sync-upstream-2026-12/execution/p03.md
?? docs/feature-development/sync-upstream-2026-12/review/p03-review.md
```

## git diff --stat 297a426e6fd037285747d280201d5198852ef31a
```
 .../src/activity/controllers/create-activities.ts  |  11 +-
 .../src/activity/controllers/create-activity.ts    |  46 +-
 .../activity/controllers/create-comment.test.ts    | 173 +++++
 .../api/src/activity/controllers/create-comment.ts |  98 ++-
 .../api/src/activity/controllers/delete-comment.ts |  76 +-
 .../api/src/activity/controllers/get-activities.ts |   2 +
 .../controllers/get-workspace-activities.ts        |   5 +-
 .../api/src/activity/controllers/mutate-comment.ts | 100 +++
 .../api/src/activity/controllers/update-comment.ts |  82 +--
 apps/api/src/activity/external-actor.test.ts       |  52 ++
 apps/api/src/activity/external-actor.ts            |  41 ++
 apps/api/src/activity/index.ts                     | 139 +---
 apps/api/src/activity/response.ts                  |   5 +-
 apps/api/src/admin/controllers/update-user.ts      |  46 +-
 .../admin/roles/require-trusted-admin-origin.ts    |  23 +
 apps/api/src/admin/user-account-routes.ts          |   2 +-
 apps/api/src/admin/user-routes.ts                  |   7 +-
 .../src/admin/users/account-email-subjects.test.ts |  31 +
 apps/api/src/admin/users/account-email-subjects.ts |   9 +-
 apps/api/src/admin/webhook-routes.ts               |   8 +-
 apps/api/src/auth.ts                               |  66 +-
 apps/api/src/billing/index.ts                      |   2 +
 apps/api/src/calendar-feed/index.ts                |  50 +-
 apps/api/src/calendar-feed/labels.ts               | 183 +++++
 apps/api/src/calendar-feed/service.ts              | 119 +--
 apps/api/src/column/controllers/reorder-columns.ts |  47 +-
 apps/api/src/comment/index.ts                      |  14 +-
 apps/api/src/custom-field/choice-options.ts        |  13 +
 apps/api/src/events/index.ts                       |  26 +-
 apps/api/src/events/pending.ts                     |  13 +
 .../controllers/import-gitea-issues.ts             |  49 +-
 apps/api/src/gitea-integration/index.ts            |   2 +-
 .../controllers/import-issues.ts                   | 108 ++-
 apps/api/src/github-integration/import-lock.ts     |   6 +-
 apps/api/src/github-integration/import-state.ts    |   1 +
 .../controllers/import-gitlab-issues.ts            |  49 +-
 apps/api/src/gitlab-integration/index.ts           |   2 +-
 apps/api/src/import/writer/write-import-labels.ts  |  95 ++-
 apps/api/src/index.ts                              |  69 +-
 .../integration-sync/controllers/apply-resume.ts   |  20 +-
 .../integration-sync/controllers/review-resume.ts  |  23 +-
 .../src/label/controllers/assign-label-to-task.ts  | 257 ++-----
 apps/api/src/label/controllers/bulk-task-labels.ts | 108 +++
 apps/api/src/label/controllers/create-label.ts     | 153 ++--
 apps/api/src/label/controllers/delete-label.ts     |  11 +-
 apps/api/src/label/controllers/get-label.ts        |   8 +-
 .../src/label/controllers/get-labels-by-task-id.ts |  10 +-
 .../controllers/get-labels-by-workspace-id.ts      |  30 +-
 .../label/controllers/unassign-label-from-task.ts  |  26 +-
 apps/api/src/label/controllers/update-label.ts     | 155 ++--
 apps/api/src/label/copy-task-labels.ts             |  71 ++
 apps/api/src/label/ensure-workspace-label.ts       |  38 +
 apps/api/src/label/index.ts                        |  97 ++-
 apps/api/src/label/insert-task-label.ts            |  68 ++
 apps/api/src/label/lock-label-definition.ts        |  30 +
 apps/api/src/label/lock-label-task.ts              |  51 ++
 apps/api/src/label/schema.ts                       |   2 +-
 apps/api/src/label/sync-new-task-label.ts          |  13 +
 apps/api/src/label/visible-workspace-label.ts      |  26 +
 apps/api/src/label/with-label-transaction.ts       |  35 +
 apps/api/src/mcp/oauth.ts                          |  36 +-
 .../notification-preferences/delivery-copy.test.ts |  42 ++
 .../src/notification-preferences/delivery-copy.ts  |  39 +-
 apps/api/src/notification-preferences/delivery.ts  |  24 +-
 .../controllers/create-notification.ts             |   3 +-
 apps/api/src/oauth/index.ts                        |  22 +-
 .../src/plugin-host/context/plugin-jobs.test.ts    |  39 +
 apps/api/src/plugin-host/context/plugin-jobs.ts    |   4 +-
 apps/api/src/plugins/discord/events.ts             |  13 +-
 apps/api/src/plugins/generic-webhook/events.ts     |   2 +-
 apps/api/src/plugins/gitea/events/task-created.ts  |  51 +-
 apps/api/src/plugins/gitea/utils/gitea-api.ts      |  10 +-
 apps/api/src/plugins/gitea/utils/webhook-actor.ts  |  20 +
 .../api/src/plugins/gitea/webhooks/issue-closed.ts |   3 +
 .../gitea/webhooks/issue-comment-created.ts        |   7 +
 .../api/src/plugins/gitea/webhooks/issue-edited.ts |   7 +
 .../api/src/plugins/gitea/webhooks/issue-opened.ts |  10 +
 .../src/plugins/gitea/webhooks/issue-reopened.ts   |   3 +
 .../plugins/gitea/webhooks/pull-request-closed.ts  |   3 +
 .../plugins/gitea/webhooks/pull-request-opened.ts  |   3 +
 apps/api/src/plugins/gitea/webhooks/push.ts        |   3 +
 apps/api/src/plugins/github/events/task-created.ts | 203 +++--
 .../github/events/task-description-changed.ts      |  23 +
 .../plugins/github/events/task-title-changed.ts    |  20 +
 .../github/services/apply-observed-task-value.ts   |  18 +-
 .../plugins/github/services/defer-issue-edit.ts    |   2 +
 .../github/services/defer-restored-task-text.ts    |  67 ++
 .../github/services/deferred-issue-edits.ts        |  83 ++-
 .../src/plugins/github/services/detached-issue.ts  | 226 ++++++
 .../github/services/integration-task-scope.ts      |   9 +-
 .../src/plugins/github/services/link-manager.ts    |  58 +-
 .../plugins/github/services/queue-github-move.ts   |  60 ++
 .../github/services/reconcile-issue-state.ts       |   3 +
 .../plugins/github/services/replay-github-moves.ts | 130 ++++
 .../plugins/github/services/restore-issue-job.ts   | 245 +++++++
 .../github/services/sync-latest-task-value.ts      |  22 +-
 .../plugins/github/services/sync-restored-issue.ts | 107 +++
 .../src/plugins/github/services/task-service.ts    |  37 +-
 .../github/services/with-integration-link.ts       |   6 +-
 apps/api/src/plugins/github/utils/labels.ts        |  15 +-
 .../src/plugins/github/utils/restore-retry.test.ts |  45 ++
 apps/api/src/plugins/github/utils/restore-retry.ts |  42 ++
 apps/api/src/plugins/github/utils/webhook-actor.ts |  15 +
 .../src/plugins/github/webhooks/issue-closed.ts    |   3 +
 .../github/webhooks/issue-comment-created.ts       |   7 +
 .../src/plugins/github/webhooks/issue-edited.ts    |   7 +
 .../src/plugins/github/webhooks/issue-opened.ts    |  32 +-
 .../src/plugins/github/webhooks/issue-reopened.ts  |   3 +
 .../plugins/github/webhooks/pull-request-closed.ts |   3 +
 .../plugins/github/webhooks/pull-request-opened.ts |   3 +
 apps/api/src/plugins/github/webhooks/push.ts       |   3 +
 apps/api/src/plugins/gitlab/events/task-created.ts |  48 +-
 apps/api/src/plugins/gitlab/utils/gitlab-api.ts    |  12 +-
 apps/api/src/plugins/gitlab/utils/webhook-actor.ts |  15 +
 .../src/plugins/gitlab/webhooks/issue-closed.ts    |   5 +-
 .../src/plugins/gitlab/webhooks/issue-opened.ts    |  12 +
 .../src/plugins/gitlab/webhooks/issue-reopened.ts  |   5 +-
 .../src/plugins/gitlab/webhooks/issue-updated.ts   |  17 +-
 .../gitlab/webhooks/merge-request-closed.ts        |   5 +-
 .../gitlab/webhooks/merge-request-opened.ts        |   2 +
 .../src/plugins/gitlab/webhooks/note-created.ts    |   7 +
 apps/api/src/plugins/gitlab/webhooks/push.ts       |   9 +
 apps/api/src/plugins/mattermost/events.ts          |   2 +-
 apps/api/src/plugins/registry.ts                   |   6 +-
 apps/api/src/plugins/slack/events.ts               |   2 +-
 apps/api/src/plugins/sync/claim-confirmed-issue.ts |  79 ++
 apps/api/src/plugins/sync/create-issue-once.ts     | 244 +++++++
 apps/api/src/plugins/sync/create-task-issue.ts     |  33 +-
 apps/api/src/plugins/sync/dispatch-issue-write.ts  |  30 +-
 apps/api/src/plugins/sync/eligibility.ts           |  43 +-
 .../src/plugins/sync/fetch-deferred-issue-open.ts  | 124 ++++
 apps/api/src/plugins/sync/initialize-task-issue.ts |   8 +-
 apps/api/src/plugins/sync/initialize-task-text.ts  |  69 +-
 apps/api/src/plugins/sync/integrations.ts          |   8 +-
 apps/api/src/plugins/sync/issue-creation-scope.ts  |  41 ++
 .../plugins/sync/issue-initialization-receipt.ts   |  41 ++
 .../src/plugins/sync/issue-preparation-error.ts    |   8 +
 .../src/plugins/sync/issue-sync-failure.test.ts    |  35 +
 apps/api/src/plugins/sync/issue-sync-failure.ts    |  39 +
 apps/api/src/plugins/sync/issue-text-receipt.ts    |  69 ++
 apps/api/src/plugins/sync/lease.ts                 |  39 +-
 apps/api/src/plugins/sync/provider-issue.ts        |  26 +-
 apps/api/src/plugins/sync/reconcile.ts             |  71 +-
 .../src/plugins/sync/reconciliation-predicate.ts   |   8 +-
 .../plugins/sync/replay-deferred-issue-opens.ts    |  92 +++
 .../plugins/sync/replay-deferred-label-fields.ts   |   6 +-
 .../plugins/sync/replay-issue-creation-receipts.ts | 150 ++++
 .../plugins/sync/sync-label-fields-from-issue.ts   |   6 +-
 .../api/src/plugins/sync/sync-task-field-labels.ts |  24 +-
 .../src/plugins/sync/wait-for-issue-creation.ts    | 132 ++++
 apps/api/src/plugins/tangled/apply-workflow.ts     |   2 +
 apps/api/src/plugins/telegram/events.ts            |  13 +-
 apps/api/src/plugins/types.ts                      |   7 +
 apps/api/src/project/controllers/move-project.ts   |   3 +-
 apps/api/src/scheduler/due-date-reminders.ts       |  73 +-
 apps/api/src/scheduler/index.ts                    |  19 +-
 .../api/src/scheduler/project-webhook-reminders.ts |  33 +-
 apps/api/src/scheduler/reminder-due-condition.ts   |  27 +
 apps/api/src/scheduler/reminder-timing.ts          |   9 +-
 apps/api/src/server-requests.ts                    |  60 ++
 apps/api/src/shutdown-server.ts                    | 118 +++
 apps/api/src/storage/cleanup-assets.ts             | 248 ++++---
 apps/api/src/storage/cleanup-queue.ts              |  71 +-
 .../controllers/get-task-relations.ts              |  99 ++-
 apps/api/src/task-relation/response.ts             |   3 +-
 apps/api/src/task/controllers/bulk-update-tasks.ts | 341 +++++----
 apps/api/src/task/controllers/create-task.ts       |  24 +
 apps/api/src/task/controllers/duplicate-task.ts    |  91 ++-
 apps/api/src/task/controllers/get-tasks.ts         | 101 ++-
 apps/api/src/task/controllers/import-tasks.ts      |  16 +
 .../src/task/controllers/lock-confirmed-column.ts  | 114 +++
 .../task/controllers/lock-task-update-access.ts    |  69 ++
 apps/api/src/task/controllers/move-task.ts         |  22 +
 apps/api/src/task/controllers/patch-task.ts        |  28 +-
 apps/api/src/task/controllers/reorder-snapshot.ts  |  31 +
 apps/api/src/task/controllers/reorder-tasks.ts     |  91 ++-
 .../task/controllers/require-task-permission.ts    |   4 +-
 apps/api/src/task/controllers/resolve-due-date.ts  |  22 +
 .../task/controllers/resolve-task-edit-column.ts   |  46 ++
 .../task/controllers/task-mutation-effects.test.ts | 176 +++++
 .../src/task/controllers/task-mutation-effects.ts  | 141 +++-
 .../src/task/controllers/update-task-assignee.ts   |  12 +-
 .../task/controllers/update-task-description.ts    |   8 +-
 .../src/task/controllers/update-task-due-date.ts   |   8 +-
 .../src/task/controllers/update-task-priority.ts   |   9 +-
 .../api/src/task/controllers/update-task-status.ts |  15 +-
 apps/api/src/task/controllers/update-task.ts       |  53 +-
 apps/api/src/task/get-subtask-counts.ts            |   4 +-
 apps/api/src/task/get-subtask-parent-projects.ts   |   4 +-
 apps/api/src/task/index.ts                         |  43 +-
 apps/api/src/task/is-time-zone.ts                  |  10 +
 apps/api/src/task/notify-description-mentions.ts   |  83 +++
 apps/api/src/task/recurrence/schema.ts             |  12 +-
 apps/api/src/task/recurrence/subscribe.ts          |   3 +
 apps/api/src/task/response.ts                      |  10 +-
 apps/api/src/task/schema.ts                        |  74 +-
 apps/api/src/task/task-is-completed.ts             |  12 +
 apps/api/src/utils/api-key-usage.test.ts           |  35 +-
 apps/api/src/utils/api-key-usage.ts                |   9 +-
 apps/api/src/utils/auth-email-subjects.test.ts     |  41 ++
 apps/api/src/utils/auth-email-subjects.ts          |  55 ++
 .../get-workspace-invitation-email-copy.test.ts    |  20 +
 .../utils/get-workspace-invitation-email-copy.ts   |  18 +-
 apps/api/src/utils/parse-mentions.test.ts          |  41 ++
 apps/api/src/utils/parse-mentions.ts               |  45 +-
 apps/api/src/utils/seed-default-workspace-roles.ts |   3 +-
 apps/api/src/utils/supported-locales.ts            |   1 +
 apps/api/src/utils/verify-api-key.ts               |   1 +
 apps/api/src/utils/workspace-access-middleware.ts  |  61 +-
 apps/api/src/ws/deliver-in-order.ts                |  24 +
 apps/api/src/ws/index.ts                           | 412 ++++++-----
 apps/api/src/ws/redis-broadcast-adapter.ts         |  82 ++-
 apps/docs/openapi.json                             | 368 ++++++++--
 .../sync-upstream-2026-12/approvals.md             |   8 +
 .../sync-upstream-2026-12/feature-progress.md      |  10 +-
 .../sync-upstream-2026-12/state.json               |  10 +-
 tests/api-integration/admin-instance-roles.test.ts |  31 +
 .../admin-instance-webhooks.test.ts                |  10 +-
 .../api-integration/admin-user-credentials.test.ts |  16 +
 tests/api-integration/api-key-rate-limit.test.ts   | 224 ++++++
 tests/api-integration/billing-enforcement.test.ts  |  32 +-
 tests/api-integration/bulk-backlog.test.ts         | 566 ++++++++++++++
 tests/api-integration/calendar-feed.test.ts        | 337 ++++++++-
 tests/api-integration/comment.test.ts              |  68 +-
 .../custom-field-hidden-options.test.ts            |  20 +
 tests/api-integration/date-only-reminders.test.ts  |  84 ++-
 tests/api-integration/deferred-issue-edits.test.ts |   4 +-
 tests/api-integration/due-date-reminders.test.ts   |   2 +
 .../api-integration/generic-webhook-actor.test.ts  | 161 ++++
 tests/api-integration/github-import-bounds.test.ts |  93 ++-
 .../github-restore-verification.test.ts            | 481 ++++++++++++
 tests/api-integration/helpers/database.test.ts     |  28 +-
 tests/api-integration/helpers/database.ts          |   4 +
 tests/api-integration/import.test.ts               | 118 ++-
 .../api-integration/inbound-asset-cleanup.test.ts  | 215 ++++++
 tests/api-integration/intake-tasks.test.ts         |   8 +
 .../integration-import-permissions.test.ts         | 116 ++-
 .../integration-label-echo-loop.test.ts            |  32 +-
 .../integration-status-change-actor.test.ts        | 518 +++++++++++++
 .../integration-sync-imported-link.test.ts         |   5 +
 .../integration-sync-providers.test.ts             | 813 +++++++++++++++++++--
 .../api-integration/integration-sync-rules.test.ts |  30 +-
 .../integration-sync-task-moved.test.ts            | 744 ++++++++++++++++++-
 .../integration-task-ownership.test.ts             |   7 +-
 tests/api-integration/issue-creation-races.test.ts | 684 +++++++++++++++++
 .../issue-creation-recovery-identity.test.ts       | 137 ++++
 .../api-integration/label-deletion-bounds.test.ts  |   1 +
 .../label-deletion-reassignment.test.ts            |  70 +-
 tests/api-integration/label-detach.test.ts         |   3 +
 tests/api-integration/label-live-updates.test.ts   |  10 +-
 tests/api-integration/label-transfer-scope.test.ts |  48 ++
 tests/api-integration/label.test.ts                | 103 +++
 tests/api-integration/mcp-code-revocation.test.ts  |  43 +-
 tests/api-integration/move-issue-recovery.test.ts  | 165 +++++
 .../api-integration/not-found-status-codes.test.ts |  21 +
 tests/api-integration/notification-access.test.ts  | 137 +++-
 .../notification-delivery-events.test.ts           |  40 +
 .../api-integration/orphaned-asset-cleanup.test.ts | 374 ++++++++++
 tests/api-integration/project-move.test.ts         |  20 +
 .../reconcile-253-maintenance.test.ts              | 168 +++++
 tests/api-integration/reminder-atomicity.test.ts   |   1 +
 tests/api-integration/subtask-counts.test.ts       | 208 ++++++
 tests/api-integration/tangled-webhooks.test.ts     |  23 +
 tests/api-integration/task-due-date-range.test.ts  | 147 ++++
 tests/api-integration/task-duplicate.test.ts       | 207 ++++++
 tests/api-integration/task-edit-column.test.ts     | 145 ++++
 tests/api-integration/task-mutation-parity.test.ts |  77 +-
 tests/api-integration/task-recurrence.test.ts      |  37 +
 tests/api-integration/task-related-pages.test.ts   |  85 +++
 tests/api-integration/task-reorder-large.test.ts   | 110 +++
 tests/api-integration/task-reorder.test.ts         |  94 ++-
 tests/api-integration/task-start-date.test.ts      | 273 +++++++
 .../tenant-resource-boundaries.test.ts             |  22 +-
 tests/api-integration/websocket-shutdown.test.ts   | 103 +++
 tests/api-integration/workspace-endpoints.test.ts  |  32 -
 .../workspace-label-creation.test.ts               | 541 ++++++++++++++
 .../workspace-label-migration.test.ts              | 202 +++++
 tests/api-integration/workspace-rbac.test.ts       |  14 +-
 tests/api/billing/session-required.test.ts         |   8 +
 tests/api/events/publish-event.test.ts             |  47 ++
 .../import-gitlab-issues.test.ts                   |   6 +-
 tests/api/label/assign-and-unassign-label.test.ts  |  84 ++-
 tests/api/mcp-oauth-security.test.ts               |  13 +-
 tests/api/plugins/gitea/comment-sync.test.ts       |   6 +-
 .../plugins/gitea/webhooks/issue-opened.test.ts    |   1 +
 tests/api/plugins/github/utils/labels.test.ts      |  21 +
 .../plugins/github/webhooks/issue-opened.test.ts   |   8 +
 .../plugins/gitlab/webhooks/issue-opened.test.ts   |   1 +
 tests/api/scheduler/reminder-timing.test.ts        |  17 +-
 tests/api/shutdown-server.test.ts                  | 357 +++++++++
 .../api/utils/workspace-access-middleware.test.ts  |  80 ++
 tests/api/ws/project-move.test.ts                  | 196 ++++-
 tests/api/ws/redis-link-refresh.test.ts            |  42 ++
 tests/e2e/smoke.spec.ts                            |   6 +-
 294 files changed, 17644 insertions(+), 2582 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/activity/controllers/create-activities.ts
- apps/api/src/activity/controllers/create-activity.ts
- apps/api/src/activity/controllers/create-comment.test.ts
- apps/api/src/activity/controllers/create-comment.ts
- apps/api/src/activity/controllers/delete-comment.ts
- apps/api/src/activity/controllers/get-activities.ts
- apps/api/src/activity/controllers/get-workspace-activities.ts
- apps/api/src/activity/controllers/mutate-comment.ts
- apps/api/src/activity/controllers/update-comment.ts
- apps/api/src/activity/external-actor.test.ts
- apps/api/src/activity/external-actor.ts
- apps/api/src/activity/index.ts
- apps/api/src/activity/response.ts
- apps/api/src/admin/controllers/update-user.ts
- apps/api/src/admin/roles/require-trusted-admin-origin.ts
- apps/api/src/admin/user-account-routes.ts
- apps/api/src/admin/user-routes.ts
- apps/api/src/admin/users/account-email-subjects.test.ts
- apps/api/src/admin/users/account-email-subjects.ts
- apps/api/src/admin/webhook-routes.ts
- apps/api/src/auth.ts
- apps/api/src/billing/index.ts
- apps/api/src/calendar-feed/index.ts
- apps/api/src/calendar-feed/labels.ts
- apps/api/src/calendar-feed/service.ts
- apps/api/src/column/controllers/reorder-columns.ts
- apps/api/src/comment/index.ts
- apps/api/src/custom-field/choice-options.ts
- apps/api/src/events/index.ts
- apps/api/src/events/pending.ts
- apps/api/src/gitea-integration/controllers/import-gitea-issues.ts
- apps/api/src/gitea-integration/index.ts
- apps/api/src/github-integration/controllers/import-issues.ts
- apps/api/src/github-integration/import-lock.ts
- apps/api/src/github-integration/import-state.ts
- apps/api/src/gitlab-integration/controllers/import-gitlab-issues.ts
- apps/api/src/gitlab-integration/index.ts
- apps/api/src/import/writer/write-import-labels.ts
- apps/api/src/index.ts
- apps/api/src/integration-sync/controllers/apply-resume.ts
- apps/api/src/integration-sync/controllers/review-resume.ts
- apps/api/src/label/controllers/assign-label-to-task.ts
- apps/api/src/label/controllers/bulk-task-labels.ts
- apps/api/src/label/controllers/create-label.ts
- apps/api/src/label/controllers/delete-label.ts
- apps/api/src/label/controllers/get-label.ts
- apps/api/src/label/controllers/get-labels-by-task-id.ts
- apps/api/src/label/controllers/get-labels-by-workspace-id.ts
- apps/api/src/label/controllers/unassign-label-from-task.ts
- apps/api/src/label/controllers/update-label.ts
- apps/api/src/label/copy-task-labels.ts
- apps/api/src/label/ensure-workspace-label.ts
- apps/api/src/label/index.ts
- apps/api/src/label/insert-task-label.ts
- apps/api/src/label/lock-label-definition.ts
- apps/api/src/label/lock-label-task.ts
- apps/api/src/label/schema.ts
- apps/api/src/label/sync-new-task-label.ts
- apps/api/src/label/visible-workspace-label.ts
- apps/api/src/label/with-label-transaction.ts
- apps/api/src/mcp/oauth.ts
- apps/api/src/notification-preferences/delivery-copy.test.ts
- apps/api/src/notification-preferences/delivery-copy.ts
- apps/api/src/notification-preferences/delivery.ts
- apps/api/src/notification/controllers/create-notification.ts
- apps/api/src/oauth/index.ts
- apps/api/src/plugin-host/context/plugin-jobs.test.ts
- apps/api/src/plugin-host/context/plugin-jobs.ts
- apps/api/src/plugins/discord/events.ts
- apps/api/src/plugins/generic-webhook/events.ts
- apps/api/src/plugins/gitea/events/task-created.ts
- apps/api/src/plugins/gitea/utils/gitea-api.ts
- apps/api/src/plugins/gitea/utils/webhook-actor.ts
- apps/api/src/plugins/gitea/webhooks/issue-closed.ts
- apps/api/src/plugins/gitea/webhooks/issue-comment-created.ts
- apps/api/src/plugins/gitea/webhooks/issue-edited.ts
- apps/api/src/plugins/gitea/webhooks/issue-opened.ts
- apps/api/src/plugins/gitea/webhooks/issue-reopened.ts
- apps/api/src/plugins/gitea/webhooks/pull-request-closed.ts
- apps/api/src/plugins/gitea/webhooks/pull-request-opened.ts
- apps/api/src/plugins/gitea/webhooks/push.ts
- apps/api/src/plugins/github/events/task-created.ts
- apps/api/src/plugins/github/events/task-description-changed.ts
- apps/api/src/plugins/github/events/task-title-changed.ts
- apps/api/src/plugins/github/services/apply-observed-task-value.ts
- apps/api/src/plugins/github/services/defer-issue-edit.ts
- apps/api/src/plugins/github/services/defer-restored-task-text.ts
- apps/api/src/plugins/github/services/deferred-issue-edits.ts
- apps/api/src/plugins/github/services/detached-issue.ts
- apps/api/src/plugins/github/services/integration-task-scope.ts
- apps/api/src/plugins/github/services/link-manager.ts
- apps/api/src/plugins/github/services/queue-github-move.ts
- apps/api/src/plugins/github/services/reconcile-issue-state.ts
- apps/api/src/plugins/github/services/replay-github-moves.ts
- apps/api/src/plugins/github/services/restore-issue-job.ts
- apps/api/src/plugins/github/services/sync-latest-task-value.ts
- apps/api/src/plugins/github/services/sync-restored-issue.ts
- apps/api/src/plugins/github/services/task-service.ts
- apps/api/src/plugins/github/services/with-integration-link.ts
- apps/api/src/plugins/github/utils/labels.ts
- apps/api/src/plugins/github/utils/restore-retry.test.ts
- apps/api/src/plugins/github/utils/restore-retry.ts
- apps/api/src/plugins/github/utils/webhook-actor.ts
- apps/api/src/plugins/github/webhooks/issue-closed.ts
- apps/api/src/plugins/github/webhooks/issue-comment-created.ts
- apps/api/src/plugins/github/webhooks/issue-edited.ts
- apps/api/src/plugins/github/webhooks/issue-opened.ts
- apps/api/src/plugins/github/webhooks/issue-reopened.ts
- apps/api/src/plugins/github/webhooks/pull-request-closed.ts
- apps/api/src/plugins/github/webhooks/pull-request-opened.ts
- apps/api/src/plugins/github/webhooks/push.ts
- apps/api/src/plugins/gitlab/events/task-created.ts
- apps/api/src/plugins/gitlab/utils/gitlab-api.ts
- apps/api/src/plugins/gitlab/utils/webhook-actor.ts
- apps/api/src/plugins/gitlab/webhooks/issue-closed.ts
- apps/api/src/plugins/gitlab/webhooks/issue-opened.ts
- apps/api/src/plugins/gitlab/webhooks/issue-reopened.ts
- apps/api/src/plugins/gitlab/webhooks/issue-updated.ts
- apps/api/src/plugins/gitlab/webhooks/merge-request-closed.ts
- apps/api/src/plugins/gitlab/webhooks/merge-request-opened.ts
- apps/api/src/plugins/gitlab/webhooks/note-created.ts
- apps/api/src/plugins/gitlab/webhooks/push.ts
- apps/api/src/plugins/mattermost/events.ts
- apps/api/src/plugins/registry.ts
- apps/api/src/plugins/slack/events.ts
- apps/api/src/plugins/sync/claim-confirmed-issue.ts
- apps/api/src/plugins/sync/create-issue-once.ts
- apps/api/src/plugins/sync/create-task-issue.ts
- apps/api/src/plugins/sync/dispatch-issue-write.ts
- apps/api/src/plugins/sync/eligibility.ts
- apps/api/src/plugins/sync/fetch-deferred-issue-open.ts
- apps/api/src/plugins/sync/initialize-task-issue.ts
- apps/api/src/plugins/sync/initialize-task-text.ts
- apps/api/src/plugins/sync/integrations.ts
- apps/api/src/plugins/sync/issue-creation-scope.ts
- apps/api/src/plugins/sync/issue-initialization-receipt.ts
- apps/api/src/plugins/sync/issue-preparation-error.ts
- apps/api/src/plugins/sync/issue-sync-failure.test.ts
- apps/api/src/plugins/sync/issue-sync-failure.ts
- apps/api/src/plugins/sync/issue-text-receipt.ts
- apps/api/src/plugins/sync/lease.ts
- apps/api/src/plugins/sync/provider-issue.ts
- apps/api/src/plugins/sync/reconcile.ts
- apps/api/src/plugins/sync/reconciliation-predicate.ts
- apps/api/src/plugins/sync/replay-deferred-issue-opens.ts
- apps/api/src/plugins/sync/replay-deferred-label-fields.ts
- apps/api/src/plugins/sync/replay-issue-creation-receipts.ts
- apps/api/src/plugins/sync/sync-label-fields-from-issue.ts
- apps/api/src/plugins/sync/sync-task-field-labels.ts
- apps/api/src/plugins/sync/wait-for-issue-creation.ts
- apps/api/src/plugins/tangled/apply-workflow.ts
- apps/api/src/plugins/telegram/events.ts
- apps/api/src/plugins/types.ts
- apps/api/src/project/controllers/move-project.ts
- apps/api/src/scheduler/due-date-reminders.ts
- apps/api/src/scheduler/index.ts
- apps/api/src/scheduler/project-webhook-reminders.ts
- apps/api/src/scheduler/reminder-due-condition.ts
- apps/api/src/scheduler/reminder-timing.ts
- apps/api/src/server-requests.ts
- apps/api/src/shutdown-server.ts
- apps/api/src/storage/cleanup-assets.ts
- apps/api/src/storage/cleanup-queue.ts
- apps/api/src/task-relation/controllers/get-task-relations.ts
- apps/api/src/task-relation/response.ts
- apps/api/src/task/controllers/bulk-update-tasks.ts
- apps/api/src/task/controllers/create-task.ts
- apps/api/src/task/controllers/duplicate-task.ts
- apps/api/src/task/controllers/get-tasks.ts
- apps/api/src/task/controllers/import-tasks.ts
- apps/api/src/task/controllers/lock-confirmed-column.ts
- apps/api/src/task/controllers/lock-task-update-access.ts
- apps/api/src/task/controllers/move-task.ts
- apps/api/src/task/controllers/patch-task.ts
- apps/api/src/task/controllers/reorder-snapshot.ts
- apps/api/src/task/controllers/reorder-tasks.ts
- apps/api/src/task/controllers/require-task-permission.ts
- apps/api/src/task/controllers/resolve-due-date.ts
- apps/api/src/task/controllers/resolve-task-edit-column.ts
- apps/api/src/task/controllers/task-mutation-effects.test.ts
- apps/api/src/task/controllers/task-mutation-effects.ts
- apps/api/src/task/controllers/update-task-assignee.ts
- apps/api/src/task/controllers/update-task-description.ts
- apps/api/src/task/controllers/update-task-due-date.ts
- apps/api/src/task/controllers/update-task-priority.ts
- apps/api/src/task/controllers/update-task-status.ts
- apps/api/src/task/controllers/update-task.ts
- apps/api/src/task/get-subtask-counts.ts
- apps/api/src/task/get-subtask-parent-projects.ts
- apps/api/src/task/index.ts
- apps/api/src/task/is-time-zone.ts
- apps/api/src/task/notify-description-mentions.ts
- apps/api/src/task/recurrence/schema.ts
- apps/api/src/task/recurrence/subscribe.ts
- apps/api/src/task/response.ts
- apps/api/src/task/schema.ts
- apps/api/src/task/task-is-completed.ts
- apps/api/src/utils/api-key-usage.test.ts
- apps/api/src/utils/api-key-usage.ts
- apps/api/src/utils/auth-email-subjects.test.ts
- apps/api/src/utils/auth-email-subjects.ts
- apps/api/src/utils/get-workspace-invitation-email-copy.test.ts
- apps/api/src/utils/get-workspace-invitation-email-copy.ts
- apps/api/src/utils/parse-mentions.test.ts
- apps/api/src/utils/parse-mentions.ts
- apps/api/src/utils/seed-default-workspace-roles.ts
- apps/api/src/utils/supported-locales.ts
- apps/api/src/utils/verify-api-key.ts
- apps/api/src/utils/workspace-access-middleware.ts
- apps/api/src/ws/deliver-in-order.ts
- apps/api/src/ws/index.ts
- apps/api/src/ws/redis-broadcast-adapter.ts
- apps/docs/openapi.json
- tests/api-integration/admin-instance-roles.test.ts
- tests/api-integration/admin-instance-webhooks.test.ts
- tests/api-integration/admin-user-credentials.test.ts
- tests/api-integration/api-key-rate-limit.test.ts
- tests/api-integration/billing-enforcement.test.ts
- tests/api-integration/bulk-backlog.test.ts
- tests/api-integration/calendar-feed.test.ts
- tests/api-integration/comment.test.ts
- tests/api-integration/custom-field-hidden-options.test.ts
- tests/api-integration/date-only-reminders.test.ts
- tests/api-integration/deferred-issue-edits.test.ts
- tests/api-integration/due-date-reminders.test.ts
- tests/api-integration/generic-webhook-actor.test.ts
- tests/api-integration/github-import-bounds.test.ts
- tests/api-integration/github-restore-verification.test.ts
- tests/api-integration/helpers/database.test.ts
- tests/api-integration/helpers/database.ts
- tests/api-integration/import.test.ts
- tests/api-integration/inbound-asset-cleanup.test.ts
- tests/api-integration/intake-tasks.test.ts
- tests/api-integration/integration-import-permissions.test.ts
- tests/api-integration/integration-label-echo-loop.test.ts
- tests/api-integration/integration-status-change-actor.test.ts
- tests/api-integration/integration-sync-imported-link.test.ts
- tests/api-integration/integration-sync-providers.test.ts
- tests/api-integration/integration-sync-rules.test.ts
- tests/api-integration/integration-sync-task-moved.test.ts
- tests/api-integration/integration-task-ownership.test.ts
- tests/api-integration/issue-creation-races.test.ts
- tests/api-integration/issue-creation-recovery-identity.test.ts
- tests/api-integration/label-deletion-bounds.test.ts
- tests/api-integration/label-deletion-reassignment.test.ts
- tests/api-integration/label-detach.test.ts
- tests/api-integration/label-live-updates.test.ts
- tests/api-integration/label-transfer-scope.test.ts
- tests/api-integration/label.test.ts
- tests/api-integration/mcp-code-revocation.test.ts
- tests/api-integration/move-issue-recovery.test.ts
- tests/api-integration/not-found-status-codes.test.ts
- tests/api-integration/notification-access.test.ts
- tests/api-integration/notification-delivery-events.test.ts
- tests/api-integration/orphaned-asset-cleanup.test.ts
- tests/api-integration/project-move.test.ts
- tests/api-integration/reconcile-253-maintenance.test.ts
- tests/api-integration/reminder-atomicity.test.ts
- tests/api-integration/subtask-counts.test.ts
- tests/api-integration/tangled-webhooks.test.ts
- tests/api-integration/task-due-date-range.test.ts
- tests/api-integration/task-duplicate.test.ts
- tests/api-integration/task-edit-column.test.ts
- tests/api-integration/task-mutation-parity.test.ts
- tests/api-integration/task-recurrence.test.ts
- tests/api-integration/task-related-pages.test.ts
- tests/api-integration/task-reorder-large.test.ts
- tests/api-integration/task-reorder.test.ts
- tests/api-integration/task-start-date.test.ts
- tests/api-integration/tenant-resource-boundaries.test.ts
- tests/api-integration/websocket-shutdown.test.ts
- tests/api-integration/workspace-endpoints.test.ts
- tests/api-integration/workspace-label-creation.test.ts
- tests/api-integration/workspace-label-migration.test.ts
- tests/api-integration/workspace-rbac.test.ts
- tests/api/billing/session-required.test.ts
- tests/api/events/publish-event.test.ts
- tests/api/gitlab-integration/import-gitlab-issues.test.ts
- tests/api/label/assign-and-unassign-label.test.ts
- tests/api/mcp-oauth-security.test.ts
- tests/api/plugins/gitea/comment-sync.test.ts
- tests/api/plugins/gitea/webhooks/issue-opened.test.ts
- tests/api/plugins/github/utils/labels.test.ts
- tests/api/plugins/github/webhooks/issue-opened.test.ts
- tests/api/plugins/gitlab/webhooks/issue-opened.test.ts
- tests/api/scheduler/reminder-timing.test.ts
- tests/api/shutdown-server.test.ts
- tests/api/utils/workspace-access-middleware.test.ts
- tests/api/ws/project-move.test.ts
- tests/api/ws/redis-link-refresh.test.ts
- tests/e2e/smoke.spec.ts

## Out of expected scope
- tests/api-integration/admin-instance-roles.test.ts
- tests/api-integration/admin-instance-webhooks.test.ts
- tests/api-integration/admin-user-credentials.test.ts
- tests/api-integration/api-key-rate-limit.test.ts
- tests/api-integration/billing-enforcement.test.ts
- tests/api-integration/bulk-backlog.test.ts
- tests/api-integration/calendar-feed.test.ts
- tests/api-integration/comment.test.ts
- tests/api-integration/custom-field-hidden-options.test.ts
- tests/api-integration/date-only-reminders.test.ts
- tests/api-integration/deferred-issue-edits.test.ts
- tests/api-integration/due-date-reminders.test.ts
- tests/api-integration/generic-webhook-actor.test.ts
- tests/api-integration/github-import-bounds.test.ts
- tests/api-integration/github-restore-verification.test.ts
- tests/api-integration/helpers/database.test.ts
- tests/api-integration/helpers/database.ts
- tests/api-integration/import.test.ts
- tests/api-integration/inbound-asset-cleanup.test.ts
- tests/api-integration/intake-tasks.test.ts
- tests/api-integration/integration-import-permissions.test.ts
- tests/api-integration/integration-label-echo-loop.test.ts
- tests/api-integration/integration-status-change-actor.test.ts
- tests/api-integration/integration-sync-imported-link.test.ts
- tests/api-integration/integration-sync-providers.test.ts
- tests/api-integration/integration-sync-rules.test.ts
- tests/api-integration/integration-sync-task-moved.test.ts
- tests/api-integration/integration-task-ownership.test.ts
- tests/api-integration/issue-creation-races.test.ts
- tests/api-integration/issue-creation-recovery-identity.test.ts
- tests/api-integration/label-deletion-bounds.test.ts
- tests/api-integration/label-deletion-reassignment.test.ts
- tests/api-integration/label-detach.test.ts
- tests/api-integration/label-live-updates.test.ts
- tests/api-integration/label-transfer-scope.test.ts
- tests/api-integration/label.test.ts
- tests/api-integration/mcp-code-revocation.test.ts
- tests/api-integration/move-issue-recovery.test.ts
- tests/api-integration/not-found-status-codes.test.ts
- tests/api-integration/notification-access.test.ts
- tests/api-integration/notification-delivery-events.test.ts
- tests/api-integration/orphaned-asset-cleanup.test.ts
- tests/api-integration/project-move.test.ts
- tests/api-integration/reconcile-253-maintenance.test.ts
- tests/api-integration/reminder-atomicity.test.ts
- tests/api-integration/subtask-counts.test.ts
- tests/api-integration/tangled-webhooks.test.ts
- tests/api-integration/task-due-date-range.test.ts
- tests/api-integration/task-duplicate.test.ts
- tests/api-integration/task-edit-column.test.ts
- tests/api-integration/task-mutation-parity.test.ts
- tests/api-integration/task-recurrence.test.ts
- tests/api-integration/task-related-pages.test.ts
- tests/api-integration/task-reorder-large.test.ts
- tests/api-integration/task-reorder.test.ts
- tests/api-integration/task-start-date.test.ts
- tests/api-integration/tenant-resource-boundaries.test.ts
- tests/api-integration/websocket-shutdown.test.ts
- tests/api-integration/workspace-endpoints.test.ts
- tests/api-integration/workspace-label-creation.test.ts
- tests/api-integration/workspace-label-migration.test.ts
- tests/api-integration/workspace-rbac.test.ts
- tests/api/billing/session-required.test.ts
- tests/api/events/publish-event.test.ts
- tests/api/gitlab-integration/import-gitlab-issues.test.ts
- tests/api/label/assign-and-unassign-label.test.ts
- tests/api/mcp-oauth-security.test.ts
- tests/api/plugins/gitea/comment-sync.test.ts
- tests/api/plugins/gitea/webhooks/issue-opened.test.ts
- tests/api/plugins/github/utils/labels.test.ts
- tests/api/plugins/github/webhooks/issue-opened.test.ts
- tests/api/plugins/gitlab/webhooks/issue-opened.test.ts
- tests/api/scheduler/reminder-timing.test.ts
- tests/api/shutdown-server.test.ts
- tests/api/utils/workspace-access-middleware.test.ts
- tests/api/ws/project-move.test.ts
- tests/api/ws/redis-link-refresh.test.ts
- tests/e2e/smoke.spec.ts

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
