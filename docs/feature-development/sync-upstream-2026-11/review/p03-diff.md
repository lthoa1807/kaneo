# P3 - Packages, plugin system, infra, tests: Git change report

Base SHA: 6af06fb7d0788235daa9e79659de6f3eb5f40040

## git status
```
M  .github/workflows/android.yml
M  .github/workflows/mellon.yml
M  .github/workflows/release.yml
M  .trufflehog-exclude
M  CONTRIBUTING.md
M  Dockerfile.kaneo
M  ENVIRONMENT_SETUP.md
M  README.md
M  apps/api/package.json
M  apps/api/src/activity/controllers/create-comment.ts
M  apps/api/src/activity/index.ts
A  apps/api/src/api-environment.ts
M  apps/api/src/auth.ts
AM apps/api/src/authenticated-routes.ts
M  apps/api/src/comment/index.ts
D  apps/api/src/database/session-lock-budget.ts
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
M  apps/docs/api-reference/endpoints/labels/deleteLabel.mdx
M  apps/docs/cli/reference.mdx
M  apps/docs/core/functional/calendar-and-gantt.mdx
M  apps/docs/core/functional/configure-workflows.mdx
M  apps/docs/core/installation/environment-variables.mdx
M  apps/docs/core/integrations/github/configuration.mdx
M  apps/docs/core/integrations/gitlab/setup.mdx
M  apps/docs/core/integrations/index.mdx
M  apps/docs/core/integrations/outgoing-webhooks.mdx
A  apps/docs/core/integrations/tangled/setup.mdx
M  apps/docs/core/integrations/telegram.mdx
M  apps/docs/core/operations/troubleshooting.mdx
A  apps/docs/core/plugins/index.mdx
A  apps/docs/core/plugins/reference.mdx
A  apps/docs/core/plugins/writing-plugins.mdx
M  apps/docs/docs.json
M  apps/docs/openapi.json
M  apps/mobile/README.md
M  apps/mobile/src/app/(app)/board/[projectId].tsx
M  apps/mobile/src/features/board/model.test.ts
M  apps/mobile/src/features/board/model.ts
M  apps/mobile/src/features/board/task-card.tsx
A  apps/mobile/src/features/task/link-url.test.ts
A  apps/mobile/src/features/task/link-url.ts
M  apps/mobile/src/features/task/sections.tsx
M  apps/mobile/src/features/task/use-task.ts
A  apps/mobile/src/lib/api/board.test.ts
M  apps/mobile/src/lib/api/board.ts
A  apps/mobile/src/lib/api/description.test.ts
A  apps/mobile/src/lib/api/description.ts
M  apps/site/app/llms.txt/route.ts
A  apps/site/app/plugins/page.tsx
M  apps/site/app/sitemap-pages.xml/route.ts
M  apps/site/components/landing/footer.tsx
A  apps/site/components/landing/install-command.tsx
A  apps/site/components/landing/plugin-card.tsx
A  apps/site/components/landing/plugin-catalog-empty.tsx
M  apps/site/constants/sponsors.json
A  apps/site/lib/plugins.ts
M  apps/site/package.json
A  catalog/README.md
A  catalog/index.json
A  catalog/schema.json
M  compose.yml
A  deploy/kaneo-cli.sh
 M docs/feature-development/sync-upstream-2026-11/approvals.md
A  docs/feature-development/sync-upstream-2026-11/execution/p03.md
 M docs/feature-development/sync-upstream-2026-11/feature-progress.md
 M docs/feature-development/sync-upstream-2026-11/implementation-plan.md
 M docs/feature-development/sync-upstream-2026-11/state.json
A  examples/instance/README.md
A  examples/instance/kaneo.config.ts
A  examples/instance/package.json
A  examples/instance/tsconfig.json
A  examples/plugins/task-progress/README.md
A  examples/plugins/task-progress/package.json
A  examples/plugins/task-progress/src/css.d.ts
A  examples/plugins/task-progress/src/index.ts
A  examples/plugins/task-progress/src/server.ts
A  examples/plugins/task-progress/src/server/context.ts
A  examples/plugins/task-progress/src/server/events.test.ts
A  examples/plugins/task-progress/src/server/events.ts
A  examples/plugins/task-progress/src/server/in-order.test.ts
A  examples/plugins/task-progress/src/server/in-order.ts
A  examples/plugins/task-progress/src/server/move-project-progress.ts
A  examples/plugins/task-progress/src/server/progress-body.ts
A  examples/plugins/task-progress/src/server/progress-key.ts
A  examples/plugins/task-progress/src/server/routes.ts
A  examples/plugins/task-progress/src/server/settings.ts
A  examples/plugins/task-progress/src/web.css
A  examples/plugins/task-progress/src/web.tsx
A  examples/plugins/task-progress/src/web/average-progress.ts
A  examples/plugins/task-progress/src/web/progress-bar.tsx
A  examples/plugins/task-progress/src/web/progress-icon.tsx
A  examples/plugins/task-progress/src/web/progress-panel.tsx
A  examples/plugins/task-progress/src/web/progress-paths.ts
A  examples/plugins/task-progress/src/web/progress-row.tsx
A  examples/plugins/task-progress/src/web/progress-view.tsx
A  examples/plugins/task-progress/src/web/query-keys.ts
A  examples/plugins/task-progress/src/web/translations.ts
A  examples/plugins/task-progress/src/web/use-project-progress.ts
A  examples/plugins/task-progress/src/web/use-task-progress.ts
A  examples/plugins/task-progress/tsconfig.json
A  examples/plugins/task-progress/vite.config.ts
M  package.json
M  packages/cli/README.md
M  packages/cli/package.json
A  packages/cli/src/api/plugins.ts
M  packages/cli/src/api/schemas.ts
M  packages/cli/src/bulk/bulk-status.test.ts
M  packages/cli/src/bulk/bulk-status.ts
M  packages/cli/src/cli/root.ts
A  packages/cli/src/commands/plugin/add.test.ts
A  packages/cli/src/commands/plugin/add.ts
A  packages/cli/src/commands/plugin/check.test.ts
A  packages/cli/src/commands/plugin/check.ts
A  packages/cli/src/commands/plugin/flags.ts
A  packages/cli/src/commands/plugin/index.ts
A  packages/cli/src/commands/plugin/list.test.ts
A  packages/cli/src/commands/plugin/list.ts
A  packages/cli/src/commands/plugin/purge.test.ts
A  packages/cli/src/commands/plugin/purge.ts
M  packages/cli/src/commands/task/bulk.ts
M  packages/cli/src/commands/task/create.ts
M  packages/cli/src/commands/task/list.ts
M  packages/cli/src/commands/task/status.ts
M  packages/cli/src/doctor/required-operations.ts
A  packages/cli/src/plugins/catalog-status.test.ts
A  packages/cli/src/plugins/catalog-status.ts
A  packages/cli/src/plugins/catalog-warning.test.ts
A  packages/cli/src/plugins/catalog-warning.ts
A  packages/cli/src/plugins/check-project.ts
A  packages/cli/src/plugins/check-report.ts
A  packages/cli/src/plugins/cli-dir.ts
A  packages/cli/src/plugins/config-package-version.test.ts
A  packages/cli/src/plugins/config-package-version.ts
A  packages/cli/src/plugins/config-path.test.ts
A  packages/cli/src/plugins/config-path.ts
A  packages/cli/src/plugins/config-source/add-plugin-to-config.test.ts
A  packages/cli/src/plugins/config-source/add-plugin-to-config.ts
A  packages/cli/src/plugins/config-source/append-item.ts
A  packages/cli/src/plugins/config-source/brackets.ts
A  packages/cli/src/plugins/config-source/config-template.ts
A  packages/cli/src/plugins/config-source/edits.ts
A  packages/cli/src/plugins/config-source/find-config-object.ts
A  packages/cli/src/plugins/config-source/find-last-import.ts
A  packages/cli/src/plugins/config-source/find-plugins-array.ts
A  packages/cli/src/plugins/config-source/has-plugin-call.ts
A  packages/cli/src/plugins/config-source/mask-source.ts
A  packages/cli/src/plugins/confirm-catalog.ts
A  packages/cli/src/plugins/human-note.ts
A  packages/cli/src/plugins/import-name.test.ts
A  packages/cli/src/plugins/import-name.ts
A  packages/cli/src/plugins/install-plugin.ts
A  packages/cli/src/plugins/kaneo-installation.test.ts
A  packages/cli/src/plugins/kaneo-installation.ts
A  packages/cli/src/plugins/kaneo-target.test.ts
A  packages/cli/src/plugins/kaneo-target.ts
A  packages/cli/src/plugins/load-failure.test.ts
A  packages/cli/src/plugins/load-failure.ts
A  packages/cli/src/plugins/lookup-catalog.test.ts
A  packages/cli/src/plugins/lookup-catalog.ts
A  packages/cli/src/plugins/npm-args.test.ts
A  packages/cli/src/plugins/npm-args.ts
A  packages/cli/src/plugins/package-name.test.ts
A  packages/cli/src/plugins/package-name.ts
A  packages/cli/src/plugins/parse-npm-view.test.ts
A  packages/cli/src/plugins/parse-npm-view.ts
A  packages/cli/src/plugins/pick-release.ts
A  packages/cli/src/plugins/plugin-add-result.ts
A  packages/cli/src/plugins/plugin-json.ts
A  packages/cli/src/plugins/plugin-project.ts
A  packages/cli/src/plugins/plugin-target.ts
A  packages/cli/src/plugins/project-dir.test.ts
A  packages/cli/src/plugins/project-dir.ts
A  packages/cli/src/plugins/project-package.ts
A  packages/cli/src/plugins/render-plugin-add.test.ts
A  packages/cli/src/plugins/render-plugin-add.ts
A  packages/cli/src/plugins/render-plugin-check.test.ts
A  packages/cli/src/plugins/render-plugin-check.ts
A  packages/cli/src/plugins/render-plugin-list.test.ts
A  packages/cli/src/plugins/render-plugin-list.ts
A  packages/cli/src/plugins/render-plugin-purge.test.ts
A  packages/cli/src/plugins/render-plugin-purge.ts
A  packages/cli/src/plugins/select-version.test.ts
A  packages/cli/src/plugins/select-version.ts
A  packages/cli/src/plugins/update-config-file.ts
A  packages/cli/src/plugins/version-error.test.ts
A  packages/cli/src/plugins/version-error.ts
M  packages/cli/src/projects/project-view.ts
A  packages/cli/src/services/npm.ts
A  packages/cli/src/services/plugin-catalog.ts
A  packages/cli/src/tasks/backlog.test.ts
A  packages/cli/src/tasks/backlog.ts
M  packages/cli/src/tasks/create-status.test.ts
M  packages/cli/src/tasks/create-status.ts
M  packages/cli/src/tasks/load-board.ts
A  packages/cli/src/testing/plugin-layers.ts
A  packages/cli/src/testing/plugin-project.ts
M  packages/cli/vite.config.ts
A  packages/config/LICENSE
A  packages/config/README.md
A  packages/config/package.json
A  packages/config/src/index.ts
A  packages/config/tsconfig.json
A  packages/config/vite.config.ts
M  packages/editor/src/base-extensions.ts
M  packages/editor/src/index.ts
A  packages/editor/src/inline-code-input-rule.test.ts
A  packages/editor/src/inline-code-input-rule.ts
M  packages/libs/src/index.ts
M  packages/mcp/src/tools/register.test.ts
M  packages/mcp/src/tools/register.ts
M  packages/permissions/package.json
A  packages/plugin-loader/package.json
A  packages/plugin-loader/src/config/find-config-path.test.ts
A  packages/plugin-loader/src/config/find-config-path.ts
A  packages/plugin-loader/src/config/load-config.test.ts
A  packages/plugin-loader/src/config/load-config.ts
A  packages/plugin-loader/src/config/load-declared-plugins.test.ts
A  packages/plugin-loader/src/config/load-declared-plugins.ts
A  packages/plugin-loader/src/index.ts
A  packages/plugin-loader/src/is-inside-directory.test.ts
A  packages/plugin-loader/src/is-inside-directory.ts
A  packages/plugin-loader/src/kaneo-installation.test.ts
A  packages/plugin-loader/src/kaneo-installation.ts
A  packages/plugin-loader/src/kaneo-version.test.ts
A  packages/plugin-loader/src/kaneo-version.ts
A  packages/plugin-loader/src/load-error.ts
A  packages/plugin-loader/src/loader/check-compatibility.test.ts
A  packages/plugin-loader/src/loader/check-compatibility.ts
A  packages/plugin-loader/src/loader/check-plugins.test.ts
A  packages/plugin-loader/src/loader/check-plugins.ts
A  packages/plugin-loader/src/loader/format-issues.ts
A  packages/plugin-loader/src/loader/guess-package-name.ts
A  packages/plugin-loader/src/loader/id-clash.ts
A  packages/plugin-loader/src/loader/import-server.test.ts
A  packages/plugin-loader/src/loader/import-server.ts
A  packages/plugin-loader/src/loader/prepare-plugin.ts
A  packages/plugin-loader/src/loader/resolve-entries.test.ts
A  packages/plugin-loader/src/loader/resolve-entries.ts
A  packages/plugin-loader/src/loader/resolve-package.ts
A  packages/plugin-loader/src/loader/stage-error.ts
A  packages/plugin-loader/src/loader/stage-hint.test.ts
A  packages/plugin-loader/src/loader/stage-hint.ts
A  packages/plugin-loader/src/loader/stage-runner.ts
A  packages/plugin-loader/src/loader/validate-options.test.ts
A  packages/plugin-loader/src/loader/validate-options.ts
A  packages/plugin-loader/src/official/import-official-factory.ts
A  packages/plugin-loader/src/official/load-official-descriptors.test.ts
A  packages/plugin-loader/src/official/load-official-descriptors.ts
A  packages/plugin-loader/src/official/official-plugins.ts
A  packages/plugin-loader/src/official/select-official-plugins.test.ts
A  packages/plugin-loader/src/official/select-official-plugins.ts
A  packages/plugin-loader/src/testing/fixtures.ts
A  packages/plugin-loader/src/types.ts
A  packages/plugin-loader/tsconfig.json
A  packages/plugin-loader/vite.config.ts
A  packages/plugin-loader/vitest.config.ts
A  packages/plugin-sdk/LICENSE
A  packages/plugin-sdk/README.md
A  packages/plugin-sdk/bin/kaneo-plugin.js
A  packages/plugin-sdk/package.json
A  packages/plugin-sdk/scripts/build-cli.mjs
A  packages/plugin-sdk/scripts/build-lib.mjs
A  packages/plugin-sdk/src/api-version.ts
A  packages/plugin-sdk/src/cli/attempt.ts
A  packages/plugin-sdk/src/cli/bin.ts
A  packages/plugin-sdk/src/cli/build-command.ts
A  packages/plugin-sdk/src/cli/build-result.ts
A  packages/plugin-sdk/src/cli/build.ts
A  packages/plugin-sdk/src/cli/built-files.ts
A  packages/plugin-sdk/src/cli/bundler-warnings.ts
A  packages/plugin-sdk/src/cli/check-outputs.ts
A  packages/plugin-sdk/src/cli/css-class-selectors.test.ts
A  packages/plugin-sdk/src/cli/css-class-selectors.ts
A  packages/plugin-sdk/src/cli/css-collisions.test.ts
A  packages/plugin-sdk/src/cli/css-collisions.ts
A  packages/plugin-sdk/src/cli/declaration-graph.ts
A  packages/plugin-sdk/src/cli/declared-type.test.ts
A  packages/plugin-sdk/src/cli/declared-type.ts
A  packages/plugin-sdk/src/cli/emit-types.ts
A  packages/plugin-sdk/src/cli/entries.ts
A  packages/plugin-sdk/src/cli/environment.ts
A  packages/plugin-sdk/src/cli/errors/describe.test.ts
A  packages/plugin-sdk/src/cli/errors/describe.ts
A  packages/plugin-sdk/src/cli/errors/error-message.test.ts
A  packages/plugin-sdk/src/cli/errors/error-message.ts
A  packages/plugin-sdk/src/cli/errors/errors.ts
A  packages/plugin-sdk/src/cli/errors/is-build-error.ts
A  packages/plugin-sdk/src/cli/errors/to-build-error.ts
A  packages/plugin-sdk/src/cli/export-targets.test.ts
A  packages/plugin-sdk/src/cli/export-targets.ts
A  packages/plugin-sdk/src/cli/follow-watcher.test.ts
A  packages/plugin-sdk/src/cli/follow-watcher.ts
A  packages/plugin-sdk/src/cli/formatter.ts
A  packages/plugin-sdk/src/cli/global-flags.ts
A  packages/plugin-sdk/src/cli/inline-declaration.test.ts
A  packages/plugin-sdk/src/cli/inline-declaration.ts
A  packages/plugin-sdk/src/cli/jsx-options.ts
A  packages/plugin-sdk/src/cli/list-files.ts
A  packages/plugin-sdk/src/cli/load-vite.ts
A  packages/plugin-sdk/src/cli/main.ts
A  packages/plugin-sdk/src/cli/manifest.ts
A  packages/plugin-sdk/src/cli/module-specifiers.test.ts
A  packages/plugin-sdk/src/cli/module-specifiers.ts
A  packages/plugin-sdk/src/cli/node-config.ts
A  packages/plugin-sdk/src/cli/output/capturing-console.ts
A  packages/plugin-sdk/src/cli/output/detect-color.test.ts
A  packages/plugin-sdk/src/cli/output/detect-color.ts
A  packages/plugin-sdk/src/cli/output/emit.ts
A  packages/plugin-sdk/src/cli/output/output-mode.test.ts
A  packages/plugin-sdk/src/cli/output/output-mode.ts
A  packages/plugin-sdk/src/cli/output/output.ts
A  packages/plugin-sdk/src/cli/output/progress.ts
A  packages/plugin-sdk/src/cli/output/render-notice.ts
A  packages/plugin-sdk/src/cli/output/report-failure.test.ts
A  packages/plugin-sdk/src/cli/output/report-failure.ts
A  packages/plugin-sdk/src/cli/output/theme.ts
A  packages/plugin-sdk/src/cli/prepare-build.ts
A  packages/plugin-sdk/src/cli/render-summary.test.ts
A  packages/plugin-sdk/src/cli/render-summary.ts
A  packages/plugin-sdk/src/cli/root.ts
A  packages/plugin-sdk/src/cli/run-cli.test.ts
A  packages/plugin-sdk/src/cli/run-cli.ts
A  packages/plugin-sdk/src/cli/run-tsc.ts
A  packages/plugin-sdk/src/cli/tailwind-class.test.ts
A  packages/plugin-sdk/src/cli/tailwind-class.ts
A  packages/plugin-sdk/src/cli/type-probe.ts
A  packages/plugin-sdk/src/cli/types-config.ts
A  packages/plugin-sdk/src/cli/watch-event.test.ts
A  packages/plugin-sdk/src/cli/watch-event.ts
A  packages/plugin-sdk/src/cli/watch.ts
A  packages/plugin-sdk/src/cli/web-config.ts
A  packages/plugin-sdk/src/define-plugin.ts
A  packages/plugin-sdk/src/events/names.ts
A  packages/plugin-sdk/src/events/types.ts
A  packages/plugin-sdk/src/index.ts
A  packages/plugin-sdk/src/package/parse-plugin-package.test.ts
A  packages/plugin-sdk/src/package/parse-plugin-package.ts
A  packages/plugin-sdk/src/package/plugin-id.ts
A  packages/plugin-sdk/src/server/define-server.ts
A  packages/plugin-sdk/src/server/index.ts
A  packages/plugin-sdk/src/server/types.ts
A  packages/plugin-sdk/src/settings/check-setting-choices.ts
A  packages/plugin-sdk/src/settings/check-setting-field.ts
A  packages/plugin-sdk/src/settings/check-setting-range.ts
A  packages/plugin-sdk/src/settings/check-settings-schema.test.ts
A  packages/plugin-sdk/src/settings/check-settings-schema.ts
A  packages/plugin-sdk/src/settings/is-record.ts
A  packages/plugin-sdk/src/settings/parse-settings.test.ts
A  packages/plugin-sdk/src/settings/parse-settings.ts
A  packages/plugin-sdk/src/settings/read-settings.ts
A  packages/plugin-sdk/src/settings/types.ts
A  packages/plugin-sdk/src/settings/validate-field.ts
A  packages/plugin-sdk/src/shared-modules.ts
A  packages/plugin-sdk/src/standard-schema.ts
A  packages/plugin-sdk/src/ui/index.ts
A  packages/plugin-sdk/src/ui/types.ts
A  packages/plugin-sdk/src/ui/week-start-control.test.ts
A  packages/plugin-sdk/src/web/define-web.ts
A  packages/plugin-sdk/src/web/hooks.ts
A  packages/plugin-sdk/src/web/host.ts
A  packages/plugin-sdk/src/web/index.ts
A  packages/plugin-sdk/src/web/is-plugin-api-error.ts
A  packages/plugin-sdk/src/web/project-view.test.ts
A  packages/plugin-sdk/src/web/types.ts
A  packages/plugin-sdk/theme.css
A  packages/plugin-sdk/tsconfig.build.json
A  packages/plugin-sdk/tsconfig.json
A  packages/plugin-sdk/vite.config.ts
A  packages/plugin-sdk/vitest.config.ts
A  patches/better-auth@1.7.27.patch
A  plugins/gantt/package.json
A  plugins/gantt/src/css.d.ts
A  plugins/gantt/src/index.ts
A  plugins/gantt/src/web.css
A  plugins/gantt/src/web.test.ts
A  plugins/gantt/src/web.tsx
A  plugins/gantt/src/web/bar-grid-columns.test.ts
A  plugins/gantt/src/web/bar-grid-columns.ts
A  plugins/gantt/src/web/bar-layout.test.ts
A  plugins/gantt/src/web/bar-layout.ts
A  plugins/gantt/src/web/cn.ts
A  plugins/gantt/src/web/drag-range.test.ts
A  plugins/gantt/src/web/drag-range.ts
A  plugins/gantt/src/web/gantt-chart.tsx
A  plugins/gantt/src/web/gantt-day-header.tsx
A  plugins/gantt/src/web/gantt-message.tsx
A  plugins/gantt/src/web/gantt-period-nav.tsx
A  plugins/gantt/src/web/gantt-task-bar.test.tsx
A  plugins/gantt/src/web/gantt-task-bar.tsx
A  plugins/gantt/src/web/gantt-task-row.tsx
A  plugins/gantt/src/web/gantt-task-summary.tsx
A  plugins/gantt/src/web/gantt-toolbar.test.tsx
A  plugins/gantt/src/web/gantt-toolbar.tsx
A  plugins/gantt/src/web/gantt-view.test.tsx
A  plugins/gantt/src/web/gantt-view.tsx
A  plugins/gantt/src/web/gantt-window.test.tsx
A  plugins/gantt/src/web/is-scheduled.test.ts
A  plugins/gantt/src/web/is-scheduled.ts
A  plugins/gantt/src/web/schedule-tasks.test.ts
A  plugins/gantt/src/web/schedule-tasks.ts
A  plugins/gantt/src/web/scheduled-task.ts
A  plugins/gantt/src/web/status-label.test.ts
A  plugins/gantt/src/web/status-label.ts
A  plugins/gantt/src/web/timeline.test.ts
A  plugins/gantt/src/web/timeline.ts
A  plugins/gantt/src/web/translations/az-AZ.ts
A  plugins/gantt/src/web/translations/de-DE.ts
A  plugins/gantt/src/web/translations/el-GR.ts
A  plugins/gantt/src/web/translations/en-US.ts
A  plugins/gantt/src/web/translations/es-ES.ts
A  plugins/gantt/src/web/translations/fr-FR.ts
A  plugins/gantt/src/web/translations/hi-IN.ts
A  plugins/gantt/src/web/translations/id-ID.ts
A  plugins/gantt/src/web/translations/index.ts
A  plugins/gantt/src/web/translations/it-IT.ts
A  plugins/gantt/src/web/translations/ja-JP.ts
A  plugins/gantt/src/web/translations/ko-KR.ts
A  plugins/gantt/src/web/translations/mk-MK.ts
A  plugins/gantt/src/web/translations/nl-NL.ts
A  plugins/gantt/src/web/translations/pl-PL.ts
A  plugins/gantt/src/web/translations/pt-BR.ts
A  plugins/gantt/src/web/translations/ru-RU.ts
A  plugins/gantt/src/web/translations/tr-TR.ts
A  plugins/gantt/src/web/translations/translations.test.ts
A  plugins/gantt/src/web/translations/uk-UA.ts
A  plugins/gantt/src/web/translations/vi-VN.ts
A  plugins/gantt/src/web/translations/zh-CN.ts
A  plugins/gantt/src/web/translations/zh-TW.ts
A  plugins/gantt/src/web/use-is-mobile.ts
A  plugins/gantt/src/web/use-pixels-per-day.ts
A  plugins/gantt/tsconfig.json
A  plugins/gantt/vite.config.ts
A  plugins/gantt/vitest.config.ts
M  pnpm-lock.yaml
M  pnpm-workspace.yaml
A  scripts/catalog/check.mjs
A  scripts/catalog/command.mjs
A  scripts/catalog/errors.mjs
A  scripts/catalog/npm-checks.mjs
A  scripts/catalog/npm-checks.test.mjs
A  scripts/catalog/npm-view.mjs
A  scripts/catalog/plugin-export.mjs
A  scripts/catalog/plugin-export.test.mjs
A  scripts/catalog/report.mjs
A  scripts/catalog/report.test.mjs
A  scripts/catalog/run-check.mjs
A  scripts/catalog/run-check.test.mjs
A  scripts/catalog/semver-range.mjs
A  scripts/catalog/semver-range.test.mjs
A  scripts/catalog/validate.mjs
A  scripts/catalog/validate.test.mjs
M  scripts/ci/browser.mjs
M  scripts/release/apply-version.mjs
A  scripts/security/android-signing-workflow.test.mjs
A  scripts/security/plugin-publish-workflow.test.mjs
M  scripts/security/release-inputs.test.mjs
M  tests/api-integration/deferred-issue-edits.test.ts
M  tests/api-integration/error-shape.test.ts
M  tests/api-integration/github-import-bounds.test.ts
M  tests/api-integration/github-import-status.test.ts
M  tests/api-integration/gitlab-completed-task-status.test.ts
A  tests/api-integration/helpers/plugin-package.ts
A  tests/api-integration/helpers/tangled.ts
M  tests/api-integration/inbound-state-echo.test.ts
M  tests/api-integration/integration-pr-task-ownership.test.ts
M  tests/api-integration/integration-push-task-ownership.test.ts
M  tests/api-integration/invitation-legacy-owner-role.test.ts
M  tests/api-integration/invitation-visibility.test.ts
M  tests/api-integration/label-deletion-bounds.test.ts
A  tests/api-integration/label-deletion-reassignment.test.ts
M  tests/api-integration/leader-lock.test.ts
A  tests/api-integration/legacy-credential-login-migration.test.ts
M  tests/api-integration/manual-external-links.test.ts
M  tests/api-integration/outbound-intent-correlation.test.ts
A  tests/api-integration/plugin-host.test.ts
A  tests/api-integration/plugin-purge.test.ts
A  tests/api-integration/plugin-task-guard.test.ts
A  tests/api-integration/plugin-workspace-update-race.test.ts
M  tests/api-integration/project-move.test.ts
M  tests/api-integration/pull-request-task-links.test.ts
A  tests/api-integration/request-lease-pool-capacity.test.ts
A  tests/api-integration/request-lease-shutdown.test.ts
A  tests/api-integration/request-lease.test.ts
A  tests/api-integration/request-lock-pooling.test.ts
A  tests/api-integration/tangled-admission-small-pool.test.ts
A  tests/api-integration/tangled-admission.test.ts
A  tests/api-integration/tangled-connection-routes.test.ts
A  tests/api-integration/tangled-reconciliation.test.ts
A  tests/api-integration/tangled-webhooks.test.ts
M  tests/api-integration/task-pagination.test.ts
M  tests/api-integration/task-reorder.test.ts
M  tests/api-integration/task.test.ts
A  tests/api-integration/telegram-token-rotation.test.ts
M  tests/api-integration/websocket-security.test.ts
A  tests/api-integration/workflow-rule-dont-move.test.ts
A  tests/api-integration/workspace-recipients.test.ts
D  tests/api/database/session-lock-budget.test.ts
M  tests/api/external-link/schema.test.ts
M  tests/api/mcp-stateless.test.ts
M  tests/api/mcp-tools.test.ts
A  tests/api/plugin-host/deliver-event.test.ts
A  tests/api/plugin-host/event-workspaces.test.ts
A  tests/api/plugin-host/fixtures.ts
A  tests/api/plugin-host/load-configured-plugins.test.ts
A  tests/api/plugin-host/load-plugins.test.ts
A  tests/api/plugin-host/map-internal-event.test.ts
A  tests/api/plugin-host/official-gantt.test.ts
A  tests/api/plugin-host/plugin-assets.test.ts
A  tests/api/plugin-host/purge-refusal.test.ts
A  tests/api/plugin-host/resolve-enabled.test.ts
A  tests/api/plugin-host/to-plugin-summary.test.ts
A  tests/api/plugin-host/update-workspace-plugin.test.ts
M  tests/api/plugins/gitea/rapid-text-sync.test.ts
A  tests/api/plugins/sync/resolve-workflow-column.test.ts
A  tests/api/plugins/telegram-server-url.test.ts
A  tests/api/tangled-integration/project-connection.test.ts
A  tests/api/telegram-integration/telegram-controller.test.ts
A  tests/api/utils/check-workspace-role-name.test.ts
M  tests/api/ws/project-move.test.ts
M  tests/api/ws/redis-link-refresh.test.ts
A  tests/api/ws/workspace-plugin-updated.test.ts
M  tests/e2e/pnpm-lock.yaml
M  tests/e2e/tasks.spec.ts
?? docs/feature-development/sync-upstream-2026-11/execution/p02-brief.md
?? docs/feature-development/sync-upstream-2026-11/execution/p02.md
?? docs/feature-development/sync-upstream-2026-11/execution/p03-brief.md
?? docs/feature-development/sync-upstream-2026-11/review/p02-diff.md
?? docs/feature-development/sync-upstream-2026-11/review/p02-review.md
```

## git diff --stat 6af06fb7d0788235daa9e79659de6f3eb5f40040
```
 .github/workflows/android.yml                      |   123 +-
 .github/workflows/mellon.yml                       |     2 +-
 .github/workflows/release.yml                      |    72 +-
 .trufflehog-exclude                                |     4 +
 CONTRIBUTING.md                                    |     2 +
 Dockerfile.kaneo                                   |    35 +-
 ENVIRONMENT_SETUP.md                               |     2 +-
 README.md                                          |     2 +-
 apps/api/package.json                              |    11 +-
 .../api/src/activity/controllers/create-comment.ts |   104 +-
 apps/api/src/activity/index.ts                     |    10 +-
 apps/api/src/api-environment.ts                    |    12 +
 apps/api/src/auth.ts                               |    52 +-
 apps/api/src/authenticated-routes.ts               |   153 +
 apps/api/src/comment/index.ts                      |     8 +-
 apps/api/src/database/session-lock-budget.ts       |    14 -
 apps/api/src/discord-integration/index.ts          |    14 +-
 apps/api/src/discord-integration/response.ts       |     2 +-
 apps/api/src/discord-integration/schema.ts         |     2 +-
 apps/api/src/events/index.ts                       |    28 +-
 apps/api/src/external-link/schema.ts               |    55 +-
 .../src/generic-webhook-integration/response.ts    |     2 +-
 apps/api/src/generic-webhook-integration/schema.ts |     2 +-
 .../controllers/import-gitea-issues.ts             |   153 +-
 .../controllers/import-issues.ts                   |    94 +-
 apps/api/src/github-integration/import-lock.ts     |    69 +-
 apps/api/src/github-integration/import-state.ts    |    12 +-
 apps/api/src/github-integration/index.ts           |     2 +-
 .../publish-import-notifications.ts                |    46 +
 .../controllers/import-gitlab-issues.ts            |   125 +-
 .../src/import/numbered-provider-import.test.ts    |    59 +
 apps/api/src/import/numbered-provider-import.ts    |    76 +
 apps/api/src/import/read-provider-page.test.ts     |    36 +
 apps/api/src/import/read-provider-page.ts          |    58 +
 apps/api/src/import/run-provider-pages.ts          |     9 +
 apps/api/src/index.ts                              |   812 +-
 .../integration-sync/controllers/resume-sync.ts    |     1 +
 apps/api/src/integrations/event-schemas.ts         |    30 +
 apps/api/src/integrations/mask-webhook-url.test.ts |    35 +
 apps/api/src/integrations/mask-webhook-url.ts      |    12 +
 apps/api/src/integrations/response.ts              |    23 -
 apps/api/src/label/complete-label-deletion.ts      |    97 +
 apps/api/src/label/controllers/delete-label.ts     |   210 +-
 apps/api/src/label/controllers/update-label.ts     |   129 +-
 apps/api/src/label/deletion-lock.ts                |    75 +-
 apps/api/src/label/index.ts                        |    17 +-
 .../src/label/is-pending-label-deletion-error.ts   |    16 +
 apps/api/src/label/retry-label-transaction.test.ts |    37 +
 apps/api/src/label/retry-label-transaction.ts      |    29 +
 apps/api/src/mattermost-integration/index.ts       |    14 +-
 apps/api/src/mattermost-integration/response.ts    |     2 +-
 apps/api/src/mattermost-integration/schema.ts      |     2 +-
 apps/api/src/mcp/tools.ts                          |     7 +-
 apps/api/src/plugin-host/assets/content-type.ts    |    31 +
 apps/api/src/plugin-host/assets/etag.ts            |    18 +
 .../api/src/plugin-host/assets/parse-asset-path.ts |    27 +
 .../src/plugin-host/assets/resolve-asset-file.ts   |    28 +
 .../src/plugin-host/assets/serve-plugin-asset.ts   |    44 +
 .../plugin-host/config/load-configured-plugins.ts  |    42 +
 .../src/plugin-host/context/create-plugin-apps.ts  |    51 +
 .../plugin-host/context/create-server-context.ts   |    63 +
 apps/api/src/plugin-host/context/guards.ts         |    63 +
 apps/api/src/plugin-host/context/logger.ts         |    10 +
 apps/api/src/plugin-host/context/permission-map.ts |    11 +
 .../src/plugin-host/context/plugin-jobs.test.ts    |   139 +
 apps/api/src/plugin-host/context/plugin-jobs.ts    |    86 +
 .../context/renew-while-running.test.ts            |    61 +
 .../src/plugin-host/context/renew-while-running.ts |    12 +
 apps/api/src/plugin-host/context/request-auth.ts   |    25 +
 .../src/plugin-host/context/start-server-plugin.ts |    23 +
 apps/api/src/plugin-host/context/storage.ts        |   112 +
 .../src/plugin-host/controllers/list-plugins.ts    |    19 +
 .../plugin-host/controllers/purge-plugin-data.ts   |    40 +
 .../src/plugin-host/controllers/purge-refusal.ts   |    13 +
 .../plugin-host/controllers/to-plugin-summary.ts   |    53 +
 .../controllers/update-workspace-plugin.ts         |    81 +
 apps/api/src/plugin-host/data/plugin-data.ts       |    32 +
 .../data/workspace-plugin-write.test.ts            |    46 +
 .../src/plugin-host/data/workspace-plugin-write.ts |    32 +
 apps/api/src/plugin-host/data/workspace-plugins.ts |   100 +
 .../src/plugin-host/enablement/resolve-enabled.ts  |    43 +
 apps/api/src/plugin-host/events/deliver-event.ts   |    31 +
 apps/api/src/plugin-host/events/event-bridge.ts    |    62 +
 .../api/src/plugin-host/events/event-workspaces.ts |    24 +
 .../src/plugin-host/events/map-internal-event.ts   |   182 +
 apps/api/src/plugin-host/index.ts                  |     8 +
 apps/api/src/plugin-host/loader/load-plugins.ts    |    66 +
 apps/api/src/plugin-host/plugin-path.ts            |     7 +
 apps/api/src/plugin-host/registry.ts               |    26 +
 .../plugin-host/routes/dispatch-plugin-route.ts    |    26 +
 .../plugin-host/routes/dispatch-plugin-webhook.ts  |    10 +
 apps/api/src/plugin-host/routes/index.ts           |   142 +
 apps/api/src/plugin-host/routes/response.ts        |   121 +
 apps/api/src/plugin-host/routes/schema.ts          |    31 +
 apps/api/src/plugin-host/types.ts                  |    38 +
 apps/api/src/plugins/gitea/utils/gitea-api.ts      |     3 +
 apps/api/src/plugins/gitea/utils/resolve-column.ts |    65 +-
 .../api/src/plugins/gitea/webhooks/issue-closed.ts |    45 +-
 .../src/plugins/gitea/webhooks/issue-labeled.ts    |     3 +
 .../api/src/plugins/gitea/webhooks/issue-opened.ts |     1 +
 .../src/plugins/gitea/webhooks/issue-reopened.ts   |    45 +-
 .../plugins/gitea/webhooks/pull-request-closed.ts  |    48 +-
 .../plugins/gitea/webhooks/pull-request-opened.ts  |     5 +-
 apps/api/src/plugins/gitea/webhooks/push.ts        |     5 +-
 .../github/services/apply-observed-task-value.ts   |     6 +-
 .../api/src/plugins/github/utils/resolve-column.ts |    67 +-
 .../src/plugins/github/webhooks/issue-closed.ts    |    45 +-
 .../src/plugins/github/webhooks/issue-opened.ts    |     1 +
 .../src/plugins/github/webhooks/issue-reopened.ts  |    45 +-
 .../plugins/github/webhooks/pull-request-closed.ts |    48 +-
 .../plugins/github/webhooks/pull-request-opened.ts |     5 +-
 apps/api/src/plugins/github/webhooks/push.ts       |     7 +-
 apps/api/src/plugins/gitlab/utils/gitlab-api.ts    |     3 +
 .../api/src/plugins/gitlab/utils/resolve-column.ts |    65 +-
 .../src/plugins/gitlab/webhooks/issue-closed.ts    |    43 +-
 .../src/plugins/gitlab/webhooks/issue-opened.ts    |     1 +
 .../src/plugins/gitlab/webhooks/issue-reopened.ts  |    43 +-
 .../src/plugins/gitlab/webhooks/issue-updated.ts   |     4 +
 .../gitlab/webhooks/merge-request-closed.ts        |    49 +-
 .../gitlab/webhooks/merge-request-opened.ts        |     5 +-
 apps/api/src/plugins/gitlab/webhooks/push.ts       |     5 +-
 apps/api/src/plugins/index.ts                      |     2 +
 .../plugins/sync/provider-rate-limit-headers.ts    |    16 +
 .../src/plugins/sync/resolve-workflow-column.ts    |    77 +
 .../plugins/sync/sync-label-fields-from-issue.ts   |     6 +
 apps/api/src/plugins/tangled/api-contract.test.ts  |   162 +
 apps/api/src/plugins/tangled/api-contract.ts       |    74 +
 apps/api/src/plugins/tangled/api-url.test.ts       |   105 +
 apps/api/src/plugins/tangled/api-url.ts            |    73 +
 apps/api/src/plugins/tangled/apply-workflow.ts     |   112 +
 apps/api/src/plugins/tangled/config.test.ts        |   104 +
 apps/api/src/plugins/tangled/config.ts             |    84 +
 apps/api/src/plugins/tangled/connection.ts         |    99 +
 apps/api/src/plugins/tangled/index.ts              |     8 +
 apps/api/src/plugins/tangled/log-failure.test.ts   |    59 +
 apps/api/src/plugins/tangled/log-failure.ts        |    55 +
 apps/api/src/plugins/tangled/payload.test.ts       |    90 +
 apps/api/src/plugins/tangled/payload.ts            |    88 +
 apps/api/src/plugins/tangled/public-lookup.test.ts |   121 +
 apps/api/src/plugins/tangled/public-lookup.ts      |    75 +
 apps/api/src/plugins/tangled/read-client.test.ts   |   155 +
 apps/api/src/plugins/tangled/read-client.ts        |   112 +
 apps/api/src/plugins/tangled/reconcile-branch.ts   |   182 +
 apps/api/src/plugins/tangled/record-outcome.ts     |    19 +
 .../src/plugins/tangled/remove-missing-branch.ts   |    67 +
 apps/api/src/plugins/tangled/request-json.test.ts  |   233 +
 apps/api/src/plugins/tangled/request-json.ts       |   121 +
 apps/api/src/plugins/tangled/stored-branch-head.ts |    16 +
 .../src/plugins/tangled/transaction-admission.ts   |    48 +
 .../plugins/tangled/utils/verify-signature.test.ts |    54 +
 .../src/plugins/tangled/utils/verify-signature.ts  |    24 +
 apps/api/src/plugins/telegram/client.ts            |    13 +-
 apps/api/src/plugins/telegram/config.ts            |    43 +
 apps/api/src/plugins/telegram/events.ts            |    18 +-
 apps/api/src/project/index.ts                      |    14 +-
 apps/api/src/public-asset-routes.ts                |   191 +
 apps/api/src/public-routes.ts                      |   191 +
 apps/api/src/scheduler/index.ts                    |    11 +
 apps/api/src/scheduler/leader-lock.ts              |    68 +-
 .../src/scheduler/tangled-branch-reconciliation.ts |   188 +
 apps/api/src/slack-integration/index.ts            |    14 +-
 apps/api/src/slack-integration/response.ts         |     2 +-
 apps/api/src/slack-integration/schema.ts           |     2 +-
 .../controllers/create-tangled-integration.ts      |    84 +
 .../controllers/delete-tangled-integration.ts      |    21 +
 .../controllers/get-tangled-outcome.ts             |    30 +
 .../controllers/project-connection.ts              |    28 +
 .../controllers/update-tangled-integration.ts      |   100 +
 .../controllers/verify-tangled-repository.ts       |    27 +
 apps/api/src/tangled-integration/index.ts          |   168 +
 apps/api/src/tangled-integration/response.ts       |    26 +
 apps/api/src/tangled-integration/schema.ts         |    38 +
 apps/api/src/tangled-integration/webhook.ts        |   135 +
 apps/api/src/task/controllers/bulk-update-tasks.ts |   145 +-
 apps/api/src/task/controllers/delete-task.ts       |     2 +
 apps/api/src/task/controllers/duplicate-task.ts    |     1 +
 apps/api/src/task/controllers/get-tasks.ts         |    49 +-
 apps/api/src/task/controllers/import-tasks.ts      |     1 +
 apps/api/src/task/controllers/move-task.ts         |     6 +
 apps/api/src/task/controllers/patch-task.ts        |   105 +
 apps/api/src/task/controllers/reorder-tasks.ts     |    26 +-
 .../task/controllers/resolve-task-status-column.ts |    33 +
 .../src/task/controllers/task-mutation-effects.ts  |     6 +-
 .../src/task/controllers/update-task-assignee.ts   |    66 +-
 .../task/controllers/update-task-description.ts    |    34 +-
 .../src/task/controllers/update-task-due-date.ts   |     9 +-
 .../src/task/controllers/update-task-priority.ts   |    34 +-
 .../api/src/task/controllers/update-task-status.ts |    55 +-
 apps/api/src/task/controllers/update-task-title.ts |     7 +-
 apps/api/src/task/controllers/update-task.ts       |    23 +-
 apps/api/src/task/controllers/with-locked-task.ts  |    18 +-
 apps/api/src/task/index.ts                         |    57 +-
 apps/api/src/task/schema.ts                        |    22 +-
 .../controllers/telegram-controller.ts             |   114 +
 apps/api/src/telegram-integration/index.ts         |    68 +-
 apps/api/src/telegram-integration/response.ts      |     6 +-
 apps/api/src/telegram-integration/schema.ts        |    21 +
 apps/api/src/utils/authenticated-api-middleware.ts |    37 +
 apps/api/src/utils/check-workspace-role-name.ts    |    45 +
 apps/api/src/utils/workspace-access-middleware.ts  |   104 +-
 apps/api/src/workflow-rule/schema.test.ts          |    38 +
 apps/api/src/workflow-rule/schema.ts               |    23 +-
 apps/api/src/ws/broadcast-adapter.ts               |    13 +-
 apps/api/src/ws/index.ts                           |   113 +-
 apps/api/src/ws/list-workspace-recipient-ids.ts    |    20 +
 apps/api/src/ws/project-message-schema.ts          |    43 +
 apps/api/src/ws/redis-broadcast-adapter.ts         |    20 +-
 apps/api/src/ws/routes.ts                          |   113 +
 .../api-reference/endpoints/labels/deleteLabel.mdx |     9 +
 apps/docs/cli/reference.mdx                        |    42 +-
 apps/docs/core/functional/calendar-and-gantt.mdx   |     4 +-
 apps/docs/core/functional/configure-workflows.mdx  |     2 +
 .../core/installation/environment-variables.mdx    |    11 +-
 .../core/integrations/github/configuration.mdx     |    20 +-
 apps/docs/core/integrations/gitlab/setup.mdx       |     4 +
 apps/docs/core/integrations/index.mdx              |     5 +-
 apps/docs/core/integrations/outgoing-webhooks.mdx  |     2 +-
 apps/docs/core/integrations/tangled/setup.mdx      |    73 +
 apps/docs/core/integrations/telegram.mdx           |    22 +-
 apps/docs/core/operations/troubleshooting.mdx      |     2 +
 apps/docs/core/plugins/index.mdx                   |   296 +
 apps/docs/core/plugins/reference.mdx               |   441 +
 apps/docs/core/plugins/writing-plugins.mdx         |   568 +
 apps/docs/docs.json                                |    12 +-
 apps/docs/openapi.json                             | 20888 ++++++++-----------
 apps/mobile/README.md                              |    14 +-
 apps/mobile/src/app/(app)/board/[projectId].tsx    |     3 +-
 apps/mobile/src/features/board/model.test.ts       |    29 +
 apps/mobile/src/features/board/model.ts            |    10 +-
 apps/mobile/src/features/board/task-card.tsx       |     6 +-
 apps/mobile/src/features/task/link-url.test.ts     |    49 +
 apps/mobile/src/features/task/link-url.ts          |    26 +
 apps/mobile/src/features/task/sections.tsx         |    22 +-
 apps/mobile/src/features/task/use-task.ts          |     2 +-
 apps/mobile/src/lib/api/board.test.ts              |   112 +
 apps/mobile/src/lib/api/board.ts                   |    48 +-
 apps/mobile/src/lib/api/description.test.ts        |    42 +
 apps/mobile/src/lib/api/description.ts             |    19 +
 apps/site/app/llms.txt/route.ts                    |     1 +
 apps/site/app/plugins/page.tsx                     |   154 +
 apps/site/app/sitemap-pages.xml/route.ts           |     1 +
 apps/site/components/landing/footer.tsx            |     6 +
 apps/site/components/landing/install-command.tsx   |    61 +
 apps/site/components/landing/plugin-card.tsx       |    83 +
 .../components/landing/plugin-catalog-empty.tsx    |    34 +
 apps/site/constants/sponsors.json                  |    29 +-
 apps/site/lib/plugins.ts                           |    25 +
 apps/site/package.json                             |     2 +-
 catalog/README.md                                  |    88 +
 catalog/index.json                                 |     4 +
 catalog/schema.json                                |    82 +
 compose.yml                                        |     4 +
 deploy/kaneo-cli.sh                                |     8 +
 .../sync-upstream-2026-11/approvals.md             |    40 +
 .../sync-upstream-2026-11/execution/p03.md         |    53 +
 .../sync-upstream-2026-11/feature-progress.md      |    10 +-
 .../sync-upstream-2026-11/implementation-plan.md   |    21 +-
 .../sync-upstream-2026-11/state.json               |   678 +-
 examples/instance/README.md                        |    74 +
 examples/instance/kaneo.config.ts                  |     6 +
 examples/instance/package.json                     |    10 +
 examples/instance/tsconfig.json                    |    13 +
 examples/plugins/task-progress/README.md           |    78 +
 examples/plugins/task-progress/package.json        |    43 +
 examples/plugins/task-progress/src/css.d.ts        |     1 +
 examples/plugins/task-progress/src/index.ts        |     8 +
 examples/plugins/task-progress/src/server.ts       |    16 +
 .../plugins/task-progress/src/server/context.ts    |     9 +
 .../task-progress/src/server/events.test.ts        |   146 +
 .../plugins/task-progress/src/server/events.ts     |    48 +
 .../task-progress/src/server/in-order.test.ts      |    22 +
 .../plugins/task-progress/src/server/in-order.ts   |     8 +
 .../src/server/move-project-progress.ts            |    22 +
 .../task-progress/src/server/progress-body.ts      |     5 +
 .../task-progress/src/server/progress-key.ts       |     7 +
 .../plugins/task-progress/src/server/routes.ts     |    57 +
 .../plugins/task-progress/src/server/settings.ts   |     9 +
 examples/plugins/task-progress/src/web.css         |   147 +
 examples/plugins/task-progress/src/web.tsx         |    25 +
 .../task-progress/src/web/average-progress.ts      |     5 +
 .../plugins/task-progress/src/web/progress-bar.tsx |    20 +
 .../task-progress/src/web/progress-icon.tsx        |    19 +
 .../task-progress/src/web/progress-panel.tsx       |    73 +
 .../task-progress/src/web/progress-paths.ts        |     7 +
 .../plugins/task-progress/src/web/progress-row.tsx |    25 +
 .../task-progress/src/web/progress-view.tsx        |    55 +
 .../plugins/task-progress/src/web/query-keys.ts    |     9 +
 .../plugins/task-progress/src/web/translations.ts  |    17 +
 .../task-progress/src/web/use-project-progress.ts  |    17 +
 .../task-progress/src/web/use-task-progress.ts     |    41 +
 examples/plugins/task-progress/tsconfig.json       |     8 +
 examples/plugins/task-progress/vite.config.ts      |    32 +
 package.json                                       |     7 +-
 packages/cli/README.md                             |     1 +
 packages/cli/package.json                          |    10 +-
 packages/cli/src/api/plugins.ts                    |    38 +
 packages/cli/src/api/schemas.ts                    |     1 +
 packages/cli/src/bulk/bulk-status.test.ts          |    12 +-
 packages/cli/src/bulk/bulk-status.ts               |     5 +-
 packages/cli/src/cli/root.ts                       |     2 +
 packages/cli/src/commands/plugin/add.test.ts       |   276 +
 packages/cli/src/commands/plugin/add.ts            |   102 +
 packages/cli/src/commands/plugin/check.test.ts     |   200 +
 packages/cli/src/commands/plugin/check.ts          |    66 +
 packages/cli/src/commands/plugin/flags.ts          |    15 +
 packages/cli/src/commands/plugin/index.ts          |    12 +
 packages/cli/src/commands/plugin/list.test.ts      |    81 +
 packages/cli/src/commands/plugin/list.ts           |    24 +
 packages/cli/src/commands/plugin/purge.test.ts     |   101 +
 packages/cli/src/commands/plugin/purge.ts          |    69 +
 packages/cli/src/commands/task/bulk.ts             |     4 +-
 packages/cli/src/commands/task/create.ts           |     2 +-
 packages/cli/src/commands/task/list.ts             |     2 +-
 packages/cli/src/commands/task/status.ts           |    18 +-
 packages/cli/src/doctor/required-operations.ts     |     2 +
 packages/cli/src/plugins/catalog-status.test.ts    |    19 +
 packages/cli/src/plugins/catalog-status.ts         |    17 +
 packages/cli/src/plugins/catalog-warning.test.ts   |    18 +
 packages/cli/src/plugins/catalog-warning.ts        |    10 +
 packages/cli/src/plugins/check-project.ts          |    52 +
 packages/cli/src/plugins/check-report.ts           |    51 +
 packages/cli/src/plugins/cli-dir.ts                |    12 +
 .../cli/src/plugins/config-package-version.test.ts |    26 +
 packages/cli/src/plugins/config-package-version.ts |    17 +
 packages/cli/src/plugins/config-path.test.ts       |    45 +
 packages/cli/src/plugins/config-path.ts            |    30 +
 .../config-source/add-plugin-to-config.test.ts     |   437 +
 .../plugins/config-source/add-plugin-to-config.ts  |   154 +
 .../cli/src/plugins/config-source/append-item.ts   |    60 +
 packages/cli/src/plugins/config-source/brackets.ts |    37 +
 .../src/plugins/config-source/config-template.ts   |    14 +
 packages/cli/src/plugins/config-source/edits.ts    |    13 +
 .../plugins/config-source/find-config-object.ts    |    34 +
 .../src/plugins/config-source/find-last-import.ts  |    36 +
 .../plugins/config-source/find-plugins-array.ts    |    70 +
 .../src/plugins/config-source/has-plugin-call.ts   |    13 +
 .../cli/src/plugins/config-source/mask-source.ts   |   105 +
 packages/cli/src/plugins/confirm-catalog.ts        |    34 +
 packages/cli/src/plugins/human-note.ts             |    11 +
 packages/cli/src/plugins/import-name.test.ts       |    32 +
 packages/cli/src/plugins/import-name.ts            |    81 +
 packages/cli/src/plugins/install-plugin.ts         |    42 +
 .../cli/src/plugins/kaneo-installation.test.ts     |    41 +
 packages/cli/src/plugins/kaneo-installation.ts     |    26 +
 packages/cli/src/plugins/kaneo-target.test.ts      |    48 +
 packages/cli/src/plugins/kaneo-target.ts           |    49 +
 packages/cli/src/plugins/load-failure.test.ts      |    35 +
 packages/cli/src/plugins/load-failure.ts           |    12 +
 packages/cli/src/plugins/lookup-catalog.test.ts    |    78 +
 packages/cli/src/plugins/lookup-catalog.ts         |    59 +
 packages/cli/src/plugins/npm-args.test.ts          |    70 +
 packages/cli/src/plugins/npm-args.ts               |    50 +
 packages/cli/src/plugins/package-name.test.ts      |    40 +
 packages/cli/src/plugins/package-name.ts           |    28 +
 packages/cli/src/plugins/parse-npm-view.test.ts    |    78 +
 packages/cli/src/plugins/parse-npm-view.ts         |    66 +
 packages/cli/src/plugins/pick-release.ts           |    31 +
 packages/cli/src/plugins/plugin-add-result.ts      |    16 +
 packages/cli/src/plugins/plugin-json.ts            |    23 +
 packages/cli/src/plugins/plugin-project.ts         |    32 +
 packages/cli/src/plugins/plugin-target.ts          |    26 +
 packages/cli/src/plugins/project-dir.test.ts       |    47 +
 packages/cli/src/plugins/project-dir.ts            |    19 +
 packages/cli/src/plugins/project-package.ts        |    52 +
 packages/cli/src/plugins/render-plugin-add.test.ts |    60 +
 packages/cli/src/plugins/render-plugin-add.ts      |    45 +
 .../cli/src/plugins/render-plugin-check.test.ts    |   111 +
 packages/cli/src/plugins/render-plugin-check.ts    |    81 +
 .../cli/src/plugins/render-plugin-list.test.ts     |    57 +
 packages/cli/src/plugins/render-plugin-list.ts     |    60 +
 .../cli/src/plugins/render-plugin-purge.test.ts    |    38 +
 packages/cli/src/plugins/render-plugin-purge.ts    |    28 +
 packages/cli/src/plugins/select-version.test.ts    |   100 +
 packages/cli/src/plugins/select-version.ts         |    74 +
 packages/cli/src/plugins/update-config-file.ts     |    45 +
 packages/cli/src/plugins/version-error.test.ts     |    39 +
 packages/cli/src/plugins/version-error.ts          |    28 +
 packages/cli/src/projects/project-view.ts          |     8 +-
 packages/cli/src/services/npm.ts                   |   118 +
 packages/cli/src/services/plugin-catalog.ts        |    28 +
 packages/cli/src/tasks/backlog.test.ts             |    36 +
 packages/cli/src/tasks/backlog.ts                  |    36 +
 packages/cli/src/tasks/create-status.test.ts       |    11 +-
 packages/cli/src/tasks/create-status.ts            |    10 +-
 packages/cli/src/tasks/load-board.ts               |    71 +-
 packages/cli/src/testing/plugin-layers.ts          |    56 +
 packages/cli/src/testing/plugin-project.ts         |    81 +
 packages/cli/vite.config.ts                        |     3 +
 packages/config/LICENSE                            |    21 +
 packages/config/README.md                          |    49 +
 packages/config/package.json                       |    42 +
 packages/config/src/index.ts                       |    14 +
 packages/config/tsconfig.json                      |    12 +
 packages/config/vite.config.ts                     |    18 +
 packages/editor/src/base-extensions.ts             |     2 +
 packages/editor/src/index.ts                       |     1 +
 packages/editor/src/inline-code-input-rule.test.ts |   149 +
 packages/editor/src/inline-code-input-rule.ts      |    59 +
 packages/libs/src/index.ts                         |     1 +
 packages/mcp/src/tools/register.test.ts            |    35 +-
 packages/mcp/src/tools/register.ts                 |    26 +-
 packages/permissions/package.json                  |     2 +-
 packages/plugin-loader/package.json                |    32 +
 .../src/config/find-config-path.test.ts            |    53 +
 .../plugin-loader/src/config/find-config-path.ts   |    49 +
 .../plugin-loader/src/config/load-config.test.ts   |   145 +
 packages/plugin-loader/src/config/load-config.ts   |   100 +
 .../src/config/load-declared-plugins.test.ts       |    64 +
 .../src/config/load-declared-plugins.ts            |    44 +
 packages/plugin-loader/src/index.ts                |    57 +
 .../plugin-loader/src/is-inside-directory.test.ts  |    16 +
 packages/plugin-loader/src/is-inside-directory.ts  |    11 +
 .../plugin-loader/src/kaneo-installation.test.ts   |    33 +
 packages/plugin-loader/src/kaneo-installation.ts   |    33 +
 packages/plugin-loader/src/kaneo-version.test.ts   |    63 +
 packages/plugin-loader/src/kaneo-version.ts        |    16 +
 packages/plugin-loader/src/load-error.ts           |    39 +
 .../src/loader/check-compatibility.test.ts         |    44 +
 .../src/loader/check-compatibility.ts              |    42 +
 .../plugin-loader/src/loader/check-plugins.test.ts |   155 +
 packages/plugin-loader/src/loader/check-plugins.ts |    66 +
 packages/plugin-loader/src/loader/format-issues.ts |    15 +
 .../plugin-loader/src/loader/guess-package-name.ts |    18 +
 packages/plugin-loader/src/loader/id-clash.ts      |    20 +
 .../plugin-loader/src/loader/import-server.test.ts |    38 +
 packages/plugin-loader/src/loader/import-server.ts |    32 +
 .../plugin-loader/src/loader/prepare-plugin.ts     |    55 +
 .../src/loader/resolve-entries.test.ts             |    84 +
 .../plugin-loader/src/loader/resolve-entries.ts    |   120 +
 .../plugin-loader/src/loader/resolve-package.ts    |    67 +
 packages/plugin-loader/src/loader/stage-error.ts   |     9 +
 .../plugin-loader/src/loader/stage-hint.test.ts    |    18 +
 packages/plugin-loader/src/loader/stage-hint.ts    |    26 +
 packages/plugin-loader/src/loader/stage-runner.ts  |    54 +
 .../src/loader/validate-options.test.ts            |    38 +
 .../plugin-loader/src/loader/validate-options.ts   |    29 +
 .../src/official/import-official-factory.ts        |    18 +
 .../src/official/load-official-descriptors.test.ts |    65 +
 .../src/official/load-official-descriptors.ts      |    45 +
 .../plugin-loader/src/official/official-plugins.ts |     8 +
 .../src/official/select-official-plugins.test.ts   |    23 +
 .../src/official/select-official-plugins.ts        |     8 +
 packages/plugin-loader/src/testing/fixtures.ts     |    90 +
 packages/plugin-loader/src/types.ts                |     6 +
 packages/plugin-loader/tsconfig.json               |    13 +
 packages/plugin-loader/vite.config.ts              |    42 +
 packages/plugin-loader/vitest.config.ts            |     8 +
 packages/plugin-sdk/LICENSE                        |    21 +
 packages/plugin-sdk/README.md                      |   113 +
 packages/plugin-sdk/bin/kaneo-plugin.js            |     2 +
 packages/plugin-sdk/package.json                   |    95 +
 packages/plugin-sdk/scripts/build-cli.mjs          |    41 +
 packages/plugin-sdk/scripts/build-lib.mjs          |    33 +
 packages/plugin-sdk/src/api-version.ts             |     1 +
 packages/plugin-sdk/src/cli/attempt.ts             |     8 +
 packages/plugin-sdk/src/cli/bin.ts                 |     4 +
 packages/plugin-sdk/src/cli/build-command.ts       |    25 +
 packages/plugin-sdk/src/cli/build-result.ts        |    30 +
 packages/plugin-sdk/src/cli/build.ts               |    54 +
 packages/plugin-sdk/src/cli/built-files.ts         |    14 +
 packages/plugin-sdk/src/cli/bundler-warnings.ts    |    17 +
 packages/plugin-sdk/src/cli/check-outputs.ts       |   115 +
 .../plugin-sdk/src/cli/css-class-selectors.test.ts |    41 +
 packages/plugin-sdk/src/cli/css-class-selectors.ts |    62 +
 packages/plugin-sdk/src/cli/css-collisions.test.ts |    67 +
 packages/plugin-sdk/src/cli/css-collisions.ts      |    31 +
 packages/plugin-sdk/src/cli/declaration-graph.ts   |    58 +
 packages/plugin-sdk/src/cli/declared-type.test.ts  |    25 +
 packages/plugin-sdk/src/cli/declared-type.ts       |    32 +
 packages/plugin-sdk/src/cli/emit-types.ts          |   136 +
 packages/plugin-sdk/src/cli/entries.ts             |    27 +
 packages/plugin-sdk/src/cli/environment.ts         |    24 +
 .../plugin-sdk/src/cli/errors/describe.test.ts     |    49 +
 packages/plugin-sdk/src/cli/errors/describe.ts     |    47 +
 .../src/cli/errors/error-message.test.ts           |    11 +
 .../plugin-sdk/src/cli/errors/error-message.ts     |     7 +
 packages/plugin-sdk/src/cli/errors/errors.ts       |    44 +
 .../plugin-sdk/src/cli/errors/is-build-error.ts    |    21 +
 .../plugin-sdk/src/cli/errors/to-build-error.ts    |     9 +
 packages/plugin-sdk/src/cli/export-targets.test.ts |    27 +
 packages/plugin-sdk/src/cli/export-targets.ts      |    31 +
 packages/plugin-sdk/src/cli/follow-watcher.test.ts |    61 +
 packages/plugin-sdk/src/cli/follow-watcher.ts      |    45 +
 packages/plugin-sdk/src/cli/formatter.ts           |    13 +
 packages/plugin-sdk/src/cli/global-flags.ts        |    21 +
 .../plugin-sdk/src/cli/inline-declaration.test.ts  |    36 +
 packages/plugin-sdk/src/cli/inline-declaration.ts  |    47 +
 packages/plugin-sdk/src/cli/jsx-options.ts         |    18 +
 packages/plugin-sdk/src/cli/list-files.ts          |    15 +
 packages/plugin-sdk/src/cli/load-vite.ts           |    53 +
 packages/plugin-sdk/src/cli/main.ts                |    16 +
 packages/plugin-sdk/src/cli/manifest.ts            |    72 +
 .../plugin-sdk/src/cli/module-specifiers.test.ts   |    43 +
 packages/plugin-sdk/src/cli/module-specifiers.ts   |    38 +
 packages/plugin-sdk/src/cli/node-config.ts         |    46 +
 .../plugin-sdk/src/cli/output/capturing-console.ts |    14 +
 .../plugin-sdk/src/cli/output/detect-color.test.ts |    16 +
 packages/plugin-sdk/src/cli/output/detect-color.ts |     9 +
 packages/plugin-sdk/src/cli/output/emit.ts         |    15 +
 .../plugin-sdk/src/cli/output/output-mode.test.ts  |    26 +
 packages/plugin-sdk/src/cli/output/output-mode.ts  |    16 +
 packages/plugin-sdk/src/cli/output/output.ts       |    50 +
 packages/plugin-sdk/src/cli/output/progress.ts     |    15 +
 .../plugin-sdk/src/cli/output/render-notice.ts     |     9 +
 .../src/cli/output/report-failure.test.ts          |   108 +
 .../plugin-sdk/src/cli/output/report-failure.ts    |    75 +
 packages/plugin-sdk/src/cli/output/theme.ts        |    23 +
 packages/plugin-sdk/src/cli/prepare-build.ts       |    18 +
 packages/plugin-sdk/src/cli/render-summary.test.ts |    40 +
 packages/plugin-sdk/src/cli/render-summary.ts      |    20 +
 packages/plugin-sdk/src/cli/root.ts                |    11 +
 packages/plugin-sdk/src/cli/run-cli.test.ts        |   174 +
 packages/plugin-sdk/src/cli/run-cli.ts             |    47 +
 packages/plugin-sdk/src/cli/run-tsc.ts             |    37 +
 packages/plugin-sdk/src/cli/tailwind-class.test.ts |    88 +
 packages/plugin-sdk/src/cli/tailwind-class.ts      |   218 +
 packages/plugin-sdk/src/cli/type-probe.ts          |    38 +
 packages/plugin-sdk/src/cli/types-config.ts        |    43 +
 packages/plugin-sdk/src/cli/watch-event.test.ts    |    35 +
 packages/plugin-sdk/src/cli/watch-event.ts         |    33 +
 packages/plugin-sdk/src/cli/watch.ts               |   115 +
 packages/plugin-sdk/src/cli/web-config.ts          |    38 +
 packages/plugin-sdk/src/define-plugin.ts           |    58 +
 packages/plugin-sdk/src/events/names.ts            |    15 +
 packages/plugin-sdk/src/events/types.ts            |    48 +
 packages/plugin-sdk/src/index.ts                   |    38 +
 .../src/package/parse-plugin-package.test.ts       |    70 +
 .../plugin-sdk/src/package/parse-plugin-package.ts |   108 +
 packages/plugin-sdk/src/package/plugin-id.ts       |    10 +
 packages/plugin-sdk/src/server/define-server.ts    |    41 +
 packages/plugin-sdk/src/server/index.ts            |     8 +
 packages/plugin-sdk/src/server/types.ts            |    89 +
 .../src/settings/check-setting-choices.ts          |    50 +
 .../plugin-sdk/src/settings/check-setting-field.ts |    69 +
 .../plugin-sdk/src/settings/check-setting-range.ts |    19 +
 .../src/settings/check-settings-schema.test.ts     |   236 +
 .../src/settings/check-settings-schema.ts          |     9 +
 packages/plugin-sdk/src/settings/is-record.ts      |     3 +
 .../plugin-sdk/src/settings/parse-settings.test.ts |   102 +
 packages/plugin-sdk/src/settings/parse-settings.ts |    52 +
 packages/plugin-sdk/src/settings/read-settings.ts  |    45 +
 packages/plugin-sdk/src/settings/types.ts          |   103 +
 packages/plugin-sdk/src/settings/validate-field.ts |    66 +
 packages/plugin-sdk/src/shared-modules.ts          |    13 +
 packages/plugin-sdk/src/standard-schema.ts         |    25 +
 packages/plugin-sdk/src/ui/index.ts                |    55 +
 packages/plugin-sdk/src/ui/types.ts                |    77 +
 .../plugin-sdk/src/ui/week-start-control.test.ts   |    16 +
 packages/plugin-sdk/src/web/define-web.ts          |    20 +
 packages/plugin-sdk/src/web/hooks.ts               |    75 +
 packages/plugin-sdk/src/web/host.ts                |    41 +
 packages/plugin-sdk/src/web/index.ts               |    21 +
 packages/plugin-sdk/src/web/is-plugin-api-error.ts |     8 +
 packages/plugin-sdk/src/web/project-view.test.ts   |    79 +
 packages/plugin-sdk/src/web/types.ts               |   172 +
 packages/plugin-sdk/theme.css                      |    54 +
 packages/plugin-sdk/tsconfig.build.json            |    14 +
 packages/plugin-sdk/tsconfig.json                  |    16 +
 packages/plugin-sdk/vite.config.ts                 |    38 +
 packages/plugin-sdk/vitest.config.ts               |     8 +
 patches/better-auth@1.7.27.patch                   |   114 +
 plugins/gantt/package.json                         |    50 +
 plugins/gantt/src/css.d.ts                         |     1 +
 plugins/gantt/src/index.ts                         |     3 +
 plugins/gantt/src/web.css                          |     4 +
 plugins/gantt/src/web.test.ts                      |    45 +
 plugins/gantt/src/web.tsx                          |    23 +
 plugins/gantt/src/web/bar-grid-columns.test.ts     |    48 +
 plugins/gantt/src/web/bar-grid-columns.ts          |    21 +
 plugins/gantt/src/web/bar-layout.test.ts           |    52 +
 plugins/gantt/src/web/bar-layout.ts                |    22 +
 plugins/gantt/src/web/cn.ts                        |     3 +
 plugins/gantt/src/web/drag-range.test.ts           |    54 +
 plugins/gantt/src/web/drag-range.ts                |    39 +
 plugins/gantt/src/web/gantt-chart.tsx              |   100 +
 plugins/gantt/src/web/gantt-day-header.tsx         |    77 +
 plugins/gantt/src/web/gantt-message.tsx            |    19 +
 plugins/gantt/src/web/gantt-period-nav.tsx         |    60 +
 plugins/gantt/src/web/gantt-task-bar.test.tsx      |    99 +
 plugins/gantt/src/web/gantt-task-bar.tsx           |   240 +
 plugins/gantt/src/web/gantt-task-row.tsx           |    69 +
 plugins/gantt/src/web/gantt-task-summary.tsx       |    63 +
 plugins/gantt/src/web/gantt-toolbar.test.tsx       |    72 +
 plugins/gantt/src/web/gantt-toolbar.tsx            |    65 +
 plugins/gantt/src/web/gantt-view.test.tsx          |   399 +
 plugins/gantt/src/web/gantt-view.tsx               |   139 +
 plugins/gantt/src/web/gantt-window.test.tsx        |   158 +
 plugins/gantt/src/web/is-scheduled.test.ts         |    48 +
 plugins/gantt/src/web/is-scheduled.ts              |     9 +
 plugins/gantt/src/web/schedule-tasks.test.ts       |    69 +
 plugins/gantt/src/web/schedule-tasks.ts            |    38 +
 plugins/gantt/src/web/scheduled-task.ts            |     6 +
 plugins/gantt/src/web/status-label.test.ts         |    23 +
 plugins/gantt/src/web/status-label.ts              |    24 +
 plugins/gantt/src/web/timeline.test.ts             |    82 +
 plugins/gantt/src/web/timeline.ts                  |    98 +
 plugins/gantt/src/web/translations/az-AZ.ts        |    28 +
 plugins/gantt/src/web/translations/de-DE.ts        |    28 +
 plugins/gantt/src/web/translations/el-GR.ts        |    28 +
 plugins/gantt/src/web/translations/en-US.ts        |    28 +
 plugins/gantt/src/web/translations/es-ES.ts        |    28 +
 plugins/gantt/src/web/translations/fr-FR.ts        |    28 +
 plugins/gantt/src/web/translations/hi-IN.ts        |    28 +
 plugins/gantt/src/web/translations/id-ID.ts        |    28 +
 plugins/gantt/src/web/translations/index.ts        |    46 +
 plugins/gantt/src/web/translations/it-IT.ts        |    28 +
 plugins/gantt/src/web/translations/ja-JP.ts        |    28 +
 plugins/gantt/src/web/translations/ko-KR.ts        |    28 +
 plugins/gantt/src/web/translations/mk-MK.ts        |    28 +
 plugins/gantt/src/web/translations/nl-NL.ts        |    28 +
 plugins/gantt/src/web/translations/pl-PL.ts        |    28 +
 plugins/gantt/src/web/translations/pt-BR.ts        |    28 +
 plugins/gantt/src/web/translations/ru-RU.ts        |    28 +
 plugins/gantt/src/web/translations/tr-TR.ts        |    28 +
 .../src/web/translations/translations.test.ts      |    97 +
 plugins/gantt/src/web/translations/uk-UA.ts        |    28 +
 plugins/gantt/src/web/translations/vi-VN.ts        |    28 +
 plugins/gantt/src/web/translations/zh-CN.ts        |    27 +
 plugins/gantt/src/web/translations/zh-TW.ts        |    28 +
 plugins/gantt/src/web/use-is-mobile.ts             |    19 +
 plugins/gantt/src/web/use-pixels-per-day.ts        |    27 +
 plugins/gantt/tsconfig.json                        |     9 +
 plugins/gantt/vite.config.ts                       |    40 +
 plugins/gantt/vitest.config.ts                     |     8 +
 pnpm-lock.yaml                                     |   533 +-
 pnpm-workspace.yaml                                |    10 +-
 scripts/catalog/check.mjs                          |    29 +
 scripts/catalog/command.mjs                        |    98 +
 scripts/catalog/errors.mjs                         |     5 +
 scripts/catalog/npm-checks.mjs                     |    79 +
 scripts/catalog/npm-checks.test.mjs                |   148 +
 scripts/catalog/npm-view.mjs                       |    36 +
 scripts/catalog/plugin-export.mjs                  |    18 +
 scripts/catalog/plugin-export.test.mjs             |    40 +
 scripts/catalog/report.mjs                         |    81 +
 scripts/catalog/report.test.mjs                    |    92 +
 scripts/catalog/run-check.mjs                      |    84 +
 scripts/catalog/run-check.test.mjs                 |   138 +
 scripts/catalog/semver-range.mjs                   |     7 +
 scripts/catalog/semver-range.test.mjs              |    58 +
 scripts/catalog/validate.mjs                       |   170 +
 scripts/catalog/validate.test.mjs                  |   148 +
 scripts/ci/browser.mjs                             |     6 +-
 scripts/release/apply-version.mjs                  |    15 +-
 scripts/security/android-signing-workflow.test.mjs |   184 +
 scripts/security/plugin-publish-workflow.test.mjs  |   101 +
 scripts/security/release-inputs.test.mjs           |    32 +-
 tests/api-integration/deferred-issue-edits.test.ts |    36 +-
 tests/api-integration/error-shape.test.ts          |    19 +-
 tests/api-integration/github-import-bounds.test.ts |   243 +-
 tests/api-integration/github-import-status.test.ts |    16 +-
 .../gitlab-completed-task-status.test.ts           |    14 +
 tests/api-integration/helpers/plugin-package.ts    |    49 +
 tests/api-integration/helpers/tangled.ts           |    39 +
 tests/api-integration/inbound-state-echo.test.ts   |    16 +-
 .../integration-pr-task-ownership.test.ts          |    16 +-
 .../integration-push-task-ownership.test.ts        |     8 +-
 .../invitation-legacy-owner-role.test.ts           |    56 +
 .../api-integration/invitation-visibility.test.ts  |    34 +
 .../api-integration/label-deletion-bounds.test.ts  |   442 +-
 .../label-deletion-reassignment.test.ts            |   636 +
 tests/api-integration/leader-lock.test.ts          |   114 +-
 .../legacy-credential-login-migration.test.ts      |   278 +
 .../api-integration/manual-external-links.test.ts  |    95 +-
 .../outbound-intent-correlation.test.ts            |     4 +
 tests/api-integration/plugin-host.test.ts          |   871 +
 tests/api-integration/plugin-purge.test.ts         |   206 +
 tests/api-integration/plugin-task-guard.test.ts    |    78 +
 .../plugin-workspace-update-race.test.ts           |   223 +
 tests/api-integration/project-move.test.ts         |    47 +
 .../pull-request-task-links.test.ts                |    36 +-
 .../request-lease-pool-capacity.test.ts            |    87 +
 .../api-integration/request-lease-shutdown.test.ts |    40 +
 tests/api-integration/request-lease.test.ts        |   249 +
 tests/api-integration/request-lock-pooling.test.ts |    60 +
 .../tangled-admission-small-pool.test.ts           |    63 +
 tests/api-integration/tangled-admission.test.ts    |   142 +
 .../tangled-connection-routes.test.ts              |   204 +
 .../api-integration/tangled-reconciliation.test.ts |   603 +
 tests/api-integration/tangled-webhooks.test.ts     |   822 +
 tests/api-integration/task-pagination.test.ts      |    27 +
 tests/api-integration/task-reorder.test.ts         |    39 +
 tests/api-integration/task.test.ts                 |   181 +
 .../telegram-token-rotation.test.ts                |    92 +
 tests/api-integration/websocket-security.test.ts   |     2 +-
 .../workflow-rule-dont-move.test.ts                |   752 +
 tests/api-integration/workspace-recipients.test.ts |    44 +
 tests/api/database/session-lock-budget.test.ts     |   128 -
 tests/api/external-link/schema.test.ts             |    19 +-
 tests/api/mcp-stateless.test.ts                    |    19 +-
 tests/api/mcp-tools.test.ts                        |    38 +-
 tests/api/plugin-host/deliver-event.test.ts        |   134 +
 tests/api/plugin-host/event-workspaces.test.ts     |    31 +
 tests/api/plugin-host/fixtures.ts                  |   113 +
 .../plugin-host/load-configured-plugins.test.ts    |   139 +
 tests/api/plugin-host/load-plugins.test.ts         |   361 +
 tests/api/plugin-host/map-internal-event.test.ts   |   256 +
 tests/api/plugin-host/official-gantt.test.ts       |    26 +
 tests/api/plugin-host/plugin-assets.test.ts        |   180 +
 tests/api/plugin-host/purge-refusal.test.ts        |    27 +
 tests/api/plugin-host/resolve-enabled.test.ts      |    93 +
 tests/api/plugin-host/to-plugin-summary.test.ts    |    85 +
 .../plugin-host/update-workspace-plugin.test.ts    |   124 +
 tests/api/plugins/gitea/rapid-text-sync.test.ts    |     6 +-
 .../plugins/sync/resolve-workflow-column.test.ts   |   126 +
 tests/api/plugins/telegram-server-url.test.ts      |   138 +
 .../tangled-integration/project-connection.test.ts |   281 +
 .../telegram-controller.test.ts                    |    77 +
 tests/api/utils/check-workspace-role-name.test.ts  |    57 +
 tests/api/ws/project-move.test.ts                  |     2 +-
 tests/api/ws/redis-link-refresh.test.ts            |    24 +
 tests/api/ws/workspace-plugin-updated.test.ts      |   105 +
 tests/e2e/pnpm-lock.yaml                           |     8 +-
 tests/e2e/tasks.spec.ts                            |     3 +-
 714 files changed, 48943 insertions(+), 14599 deletions(-)
```

## Files changed (excluding the feature docs directory)
- .github/workflows/android.yml
- .github/workflows/mellon.yml
- .github/workflows/release.yml
- .trufflehog-exclude
- CONTRIBUTING.md
- Dockerfile.kaneo
- ENVIRONMENT_SETUP.md
- README.md
- apps/docs/api-reference/endpoints/labels/deleteLabel.mdx
- apps/docs/cli/reference.mdx
- apps/docs/core/functional/calendar-and-gantt.mdx
- apps/docs/core/functional/configure-workflows.mdx
- apps/docs/core/installation/environment-variables.mdx
- apps/docs/core/integrations/github/configuration.mdx
- apps/docs/core/integrations/gitlab/setup.mdx
- apps/docs/core/integrations/index.mdx
- apps/docs/core/integrations/outgoing-webhooks.mdx
- apps/docs/core/integrations/tangled/setup.mdx
- apps/docs/core/integrations/telegram.mdx
- apps/docs/core/operations/troubleshooting.mdx
- apps/docs/core/plugins/index.mdx
- apps/docs/core/plugins/reference.mdx
- apps/docs/core/plugins/writing-plugins.mdx
- apps/docs/docs.json
- apps/docs/openapi.json
- apps/mobile/README.md
- apps/mobile/src/app/(app)/board/[projectId].tsx
- apps/mobile/src/features/board/model.test.ts
- apps/mobile/src/features/board/model.ts
- apps/mobile/src/features/board/task-card.tsx
- apps/mobile/src/features/task/link-url.test.ts
- apps/mobile/src/features/task/link-url.ts
- apps/mobile/src/features/task/sections.tsx
- apps/mobile/src/features/task/use-task.ts
- apps/mobile/src/lib/api/board.test.ts
- apps/mobile/src/lib/api/board.ts
- apps/mobile/src/lib/api/description.test.ts
- apps/mobile/src/lib/api/description.ts
- apps/site/app/llms.txt/route.ts
- apps/site/app/plugins/page.tsx
- apps/site/app/sitemap-pages.xml/route.ts
- apps/site/components/landing/footer.tsx
- apps/site/components/landing/install-command.tsx
- apps/site/components/landing/plugin-card.tsx
- apps/site/components/landing/plugin-catalog-empty.tsx
- apps/site/constants/sponsors.json
- apps/site/lib/plugins.ts
- apps/site/package.json
- catalog/README.md
- catalog/index.json
- catalog/schema.json
- compose.yml
- deploy/kaneo-cli.sh
- examples/instance/README.md
- examples/instance/kaneo.config.ts
- examples/instance/package.json
- examples/instance/tsconfig.json
- examples/plugins/task-progress/README.md
- examples/plugins/task-progress/package.json
- examples/plugins/task-progress/src/css.d.ts
- examples/plugins/task-progress/src/index.ts
- examples/plugins/task-progress/src/server.ts
- examples/plugins/task-progress/src/server/context.ts
- examples/plugins/task-progress/src/server/events.test.ts
- examples/plugins/task-progress/src/server/events.ts
- examples/plugins/task-progress/src/server/in-order.test.ts
- examples/plugins/task-progress/src/server/in-order.ts
- examples/plugins/task-progress/src/server/move-project-progress.ts
- examples/plugins/task-progress/src/server/progress-body.ts
- examples/plugins/task-progress/src/server/progress-key.ts
- examples/plugins/task-progress/src/server/routes.ts
- examples/plugins/task-progress/src/server/settings.ts
- examples/plugins/task-progress/src/web.css
- examples/plugins/task-progress/src/web.tsx
- examples/plugins/task-progress/src/web/average-progress.ts
- examples/plugins/task-progress/src/web/progress-bar.tsx
- examples/plugins/task-progress/src/web/progress-icon.tsx
- examples/plugins/task-progress/src/web/progress-panel.tsx
- examples/plugins/task-progress/src/web/progress-paths.ts
- examples/plugins/task-progress/src/web/progress-row.tsx
- examples/plugins/task-progress/src/web/progress-view.tsx
- examples/plugins/task-progress/src/web/query-keys.ts
- examples/plugins/task-progress/src/web/translations.ts
- examples/plugins/task-progress/src/web/use-project-progress.ts
- examples/plugins/task-progress/src/web/use-task-progress.ts
- examples/plugins/task-progress/tsconfig.json
- examples/plugins/task-progress/vite.config.ts
- package.json
- packages/cli/README.md
- packages/cli/package.json
- packages/cli/src/api/plugins.ts
- packages/cli/src/api/schemas.ts
- packages/cli/src/bulk/bulk-status.test.ts
- packages/cli/src/bulk/bulk-status.ts
- packages/cli/src/cli/root.ts
- packages/cli/src/commands/plugin/add.test.ts
- packages/cli/src/commands/plugin/add.ts
- packages/cli/src/commands/plugin/check.test.ts
- packages/cli/src/commands/plugin/check.ts
- packages/cli/src/commands/plugin/flags.ts
- packages/cli/src/commands/plugin/index.ts
- packages/cli/src/commands/plugin/list.test.ts
- packages/cli/src/commands/plugin/list.ts
- packages/cli/src/commands/plugin/purge.test.ts
- packages/cli/src/commands/plugin/purge.ts
- packages/cli/src/commands/task/bulk.ts
- packages/cli/src/commands/task/create.ts
- packages/cli/src/commands/task/list.ts
- packages/cli/src/commands/task/status.ts
- packages/cli/src/doctor/required-operations.ts
- packages/cli/src/plugins/catalog-status.test.ts
- packages/cli/src/plugins/catalog-status.ts
- packages/cli/src/plugins/catalog-warning.test.ts
- packages/cli/src/plugins/catalog-warning.ts
- packages/cli/src/plugins/check-project.ts
- packages/cli/src/plugins/check-report.ts
- packages/cli/src/plugins/cli-dir.ts
- packages/cli/src/plugins/config-package-version.test.ts
- packages/cli/src/plugins/config-package-version.ts
- packages/cli/src/plugins/config-path.test.ts
- packages/cli/src/plugins/config-path.ts
- packages/cli/src/plugins/config-source/add-plugin-to-config.test.ts
- packages/cli/src/plugins/config-source/add-plugin-to-config.ts
- packages/cli/src/plugins/config-source/append-item.ts
- packages/cli/src/plugins/config-source/brackets.ts
- packages/cli/src/plugins/config-source/config-template.ts
- packages/cli/src/plugins/config-source/edits.ts
- packages/cli/src/plugins/config-source/find-config-object.ts
- packages/cli/src/plugins/config-source/find-last-import.ts
- packages/cli/src/plugins/config-source/find-plugins-array.ts
- packages/cli/src/plugins/config-source/has-plugin-call.ts
- packages/cli/src/plugins/config-source/mask-source.ts
- packages/cli/src/plugins/confirm-catalog.ts
- packages/cli/src/plugins/human-note.ts
- packages/cli/src/plugins/import-name.test.ts
- packages/cli/src/plugins/import-name.ts
- packages/cli/src/plugins/install-plugin.ts
- packages/cli/src/plugins/kaneo-installation.test.ts
- packages/cli/src/plugins/kaneo-installation.ts
- packages/cli/src/plugins/kaneo-target.test.ts
- packages/cli/src/plugins/kaneo-target.ts
- packages/cli/src/plugins/load-failure.test.ts
- packages/cli/src/plugins/load-failure.ts
- packages/cli/src/plugins/lookup-catalog.test.ts
- packages/cli/src/plugins/lookup-catalog.ts
- packages/cli/src/plugins/npm-args.test.ts
- packages/cli/src/plugins/npm-args.ts
- packages/cli/src/plugins/package-name.test.ts
- packages/cli/src/plugins/package-name.ts
- packages/cli/src/plugins/parse-npm-view.test.ts
- packages/cli/src/plugins/parse-npm-view.ts
- packages/cli/src/plugins/pick-release.ts
- packages/cli/src/plugins/plugin-add-result.ts
- packages/cli/src/plugins/plugin-json.ts
- packages/cli/src/plugins/plugin-project.ts
- packages/cli/src/plugins/plugin-target.ts
- packages/cli/src/plugins/project-dir.test.ts
- packages/cli/src/plugins/project-dir.ts
- packages/cli/src/plugins/project-package.ts
- packages/cli/src/plugins/render-plugin-add.test.ts
- packages/cli/src/plugins/render-plugin-add.ts
- packages/cli/src/plugins/render-plugin-check.test.ts
- packages/cli/src/plugins/render-plugin-check.ts
- packages/cli/src/plugins/render-plugin-list.test.ts
- packages/cli/src/plugins/render-plugin-list.ts
- packages/cli/src/plugins/render-plugin-purge.test.ts
- packages/cli/src/plugins/render-plugin-purge.ts
- packages/cli/src/plugins/select-version.test.ts
- packages/cli/src/plugins/select-version.ts
- packages/cli/src/plugins/update-config-file.ts
- packages/cli/src/plugins/version-error.test.ts
- packages/cli/src/plugins/version-error.ts
- packages/cli/src/projects/project-view.ts
- packages/cli/src/services/npm.ts
- packages/cli/src/services/plugin-catalog.ts
- packages/cli/src/tasks/backlog.test.ts
- packages/cli/src/tasks/backlog.ts
- packages/cli/src/tasks/create-status.test.ts
- packages/cli/src/tasks/create-status.ts
- packages/cli/src/tasks/load-board.ts
- packages/cli/src/testing/plugin-layers.ts
- packages/cli/src/testing/plugin-project.ts
- packages/cli/vite.config.ts
- packages/config/LICENSE
- packages/config/README.md
- packages/config/package.json
- packages/config/src/index.ts
- packages/config/tsconfig.json
- packages/config/vite.config.ts
- packages/editor/src/base-extensions.ts
- packages/editor/src/index.ts
- packages/editor/src/inline-code-input-rule.test.ts
- packages/editor/src/inline-code-input-rule.ts
- packages/libs/src/index.ts
- packages/mcp/src/tools/register.test.ts
- packages/mcp/src/tools/register.ts
- packages/permissions/package.json
- packages/plugin-loader/package.json
- packages/plugin-loader/src/config/find-config-path.test.ts
- packages/plugin-loader/src/config/find-config-path.ts
- packages/plugin-loader/src/config/load-config.test.ts
- packages/plugin-loader/src/config/load-config.ts
- packages/plugin-loader/src/config/load-declared-plugins.test.ts
- packages/plugin-loader/src/config/load-declared-plugins.ts
- packages/plugin-loader/src/index.ts
- packages/plugin-loader/src/is-inside-directory.test.ts
- packages/plugin-loader/src/is-inside-directory.ts
- packages/plugin-loader/src/kaneo-installation.test.ts
- packages/plugin-loader/src/kaneo-installation.ts
- packages/plugin-loader/src/kaneo-version.test.ts
- packages/plugin-loader/src/kaneo-version.ts
- packages/plugin-loader/src/load-error.ts
- packages/plugin-loader/src/loader/check-compatibility.test.ts
- packages/plugin-loader/src/loader/check-compatibility.ts
- packages/plugin-loader/src/loader/check-plugins.test.ts
- packages/plugin-loader/src/loader/check-plugins.ts
- packages/plugin-loader/src/loader/format-issues.ts
- packages/plugin-loader/src/loader/guess-package-name.ts
- packages/plugin-loader/src/loader/id-clash.ts
- packages/plugin-loader/src/loader/import-server.test.ts
- packages/plugin-loader/src/loader/import-server.ts
- packages/plugin-loader/src/loader/prepare-plugin.ts
- packages/plugin-loader/src/loader/resolve-entries.test.ts
- packages/plugin-loader/src/loader/resolve-entries.ts
- packages/plugin-loader/src/loader/resolve-package.ts
- packages/plugin-loader/src/loader/stage-error.ts
- packages/plugin-loader/src/loader/stage-hint.test.ts
- packages/plugin-loader/src/loader/stage-hint.ts
- packages/plugin-loader/src/loader/stage-runner.ts
- packages/plugin-loader/src/loader/validate-options.test.ts
- packages/plugin-loader/src/loader/validate-options.ts
- packages/plugin-loader/src/official/import-official-factory.ts
- packages/plugin-loader/src/official/load-official-descriptors.test.ts
- packages/plugin-loader/src/official/load-official-descriptors.ts
- packages/plugin-loader/src/official/official-plugins.ts
- packages/plugin-loader/src/official/select-official-plugins.test.ts
- packages/plugin-loader/src/official/select-official-plugins.ts
- packages/plugin-loader/src/testing/fixtures.ts
- packages/plugin-loader/src/types.ts
- packages/plugin-loader/tsconfig.json
- packages/plugin-loader/vite.config.ts
- packages/plugin-loader/vitest.config.ts
- packages/plugin-sdk/LICENSE
- packages/plugin-sdk/README.md
- packages/plugin-sdk/bin/kaneo-plugin.js
- packages/plugin-sdk/package.json
- packages/plugin-sdk/scripts/build-cli.mjs
- packages/plugin-sdk/scripts/build-lib.mjs
- packages/plugin-sdk/src/api-version.ts
- packages/plugin-sdk/src/cli/attempt.ts
- packages/plugin-sdk/src/cli/bin.ts
- packages/plugin-sdk/src/cli/build-command.ts
- packages/plugin-sdk/src/cli/build-result.ts
- packages/plugin-sdk/src/cli/build.ts
- packages/plugin-sdk/src/cli/built-files.ts
- packages/plugin-sdk/src/cli/bundler-warnings.ts
- packages/plugin-sdk/src/cli/check-outputs.ts
- packages/plugin-sdk/src/cli/css-class-selectors.test.ts
- packages/plugin-sdk/src/cli/css-class-selectors.ts
- packages/plugin-sdk/src/cli/css-collisions.test.ts
- packages/plugin-sdk/src/cli/css-collisions.ts
- packages/plugin-sdk/src/cli/declaration-graph.ts
- packages/plugin-sdk/src/cli/declared-type.test.ts
- packages/plugin-sdk/src/cli/declared-type.ts
- packages/plugin-sdk/src/cli/emit-types.ts
- packages/plugin-sdk/src/cli/entries.ts
- packages/plugin-sdk/src/cli/environment.ts
- packages/plugin-sdk/src/cli/errors/describe.test.ts
- packages/plugin-sdk/src/cli/errors/describe.ts
- packages/plugin-sdk/src/cli/errors/error-message.test.ts
- packages/plugin-sdk/src/cli/errors/error-message.ts
- packages/plugin-sdk/src/cli/errors/errors.ts
- packages/plugin-sdk/src/cli/errors/is-build-error.ts
- packages/plugin-sdk/src/cli/errors/to-build-error.ts
- packages/plugin-sdk/src/cli/export-targets.test.ts
- packages/plugin-sdk/src/cli/export-targets.ts
- packages/plugin-sdk/src/cli/follow-watcher.test.ts
- packages/plugin-sdk/src/cli/follow-watcher.ts
- packages/plugin-sdk/src/cli/formatter.ts
- packages/plugin-sdk/src/cli/global-flags.ts
- packages/plugin-sdk/src/cli/inline-declaration.test.ts
- packages/plugin-sdk/src/cli/inline-declaration.ts
- packages/plugin-sdk/src/cli/jsx-options.ts
- packages/plugin-sdk/src/cli/list-files.ts
- packages/plugin-sdk/src/cli/load-vite.ts
- packages/plugin-sdk/src/cli/main.ts
- packages/plugin-sdk/src/cli/manifest.ts
- packages/plugin-sdk/src/cli/module-specifiers.test.ts
- packages/plugin-sdk/src/cli/module-specifiers.ts
- packages/plugin-sdk/src/cli/node-config.ts
- packages/plugin-sdk/src/cli/output/capturing-console.ts
- packages/plugin-sdk/src/cli/output/detect-color.test.ts
- packages/plugin-sdk/src/cli/output/detect-color.ts
- packages/plugin-sdk/src/cli/output/emit.ts
- packages/plugin-sdk/src/cli/output/output-mode.test.ts
- packages/plugin-sdk/src/cli/output/output-mode.ts
- packages/plugin-sdk/src/cli/output/output.ts
- packages/plugin-sdk/src/cli/output/progress.ts
- packages/plugin-sdk/src/cli/output/render-notice.ts
- packages/plugin-sdk/src/cli/output/report-failure.test.ts
- packages/plugin-sdk/src/cli/output/report-failure.ts
- packages/plugin-sdk/src/cli/output/theme.ts
- packages/plugin-sdk/src/cli/prepare-build.ts
- packages/plugin-sdk/src/cli/render-summary.test.ts
- packages/plugin-sdk/src/cli/render-summary.ts
- packages/plugin-sdk/src/cli/root.ts
- packages/plugin-sdk/src/cli/run-cli.test.ts
- packages/plugin-sdk/src/cli/run-cli.ts
- packages/plugin-sdk/src/cli/run-tsc.ts
- packages/plugin-sdk/src/cli/tailwind-class.test.ts
- packages/plugin-sdk/src/cli/tailwind-class.ts
- packages/plugin-sdk/src/cli/type-probe.ts
- packages/plugin-sdk/src/cli/types-config.ts
- packages/plugin-sdk/src/cli/watch-event.test.ts
- packages/plugin-sdk/src/cli/watch-event.ts
- packages/plugin-sdk/src/cli/watch.ts
- packages/plugin-sdk/src/cli/web-config.ts
- packages/plugin-sdk/src/define-plugin.ts
- packages/plugin-sdk/src/events/names.ts
- packages/plugin-sdk/src/events/types.ts
- packages/plugin-sdk/src/index.ts
- packages/plugin-sdk/src/package/parse-plugin-package.test.ts
- packages/plugin-sdk/src/package/parse-plugin-package.ts
- packages/plugin-sdk/src/package/plugin-id.ts
- packages/plugin-sdk/src/server/define-server.ts
- packages/plugin-sdk/src/server/index.ts
- packages/plugin-sdk/src/server/types.ts
- packages/plugin-sdk/src/settings/check-setting-choices.ts
- packages/plugin-sdk/src/settings/check-setting-field.ts
- packages/plugin-sdk/src/settings/check-setting-range.ts
- packages/plugin-sdk/src/settings/check-settings-schema.test.ts
- packages/plugin-sdk/src/settings/check-settings-schema.ts
- packages/plugin-sdk/src/settings/is-record.ts
- packages/plugin-sdk/src/settings/parse-settings.test.ts
- packages/plugin-sdk/src/settings/parse-settings.ts
- packages/plugin-sdk/src/settings/read-settings.ts
- packages/plugin-sdk/src/settings/types.ts
- packages/plugin-sdk/src/settings/validate-field.ts
- packages/plugin-sdk/src/shared-modules.ts
- packages/plugin-sdk/src/standard-schema.ts
- packages/plugin-sdk/src/ui/index.ts
- packages/plugin-sdk/src/ui/types.ts
- packages/plugin-sdk/src/ui/week-start-control.test.ts
- packages/plugin-sdk/src/web/define-web.ts
- packages/plugin-sdk/src/web/hooks.ts
- packages/plugin-sdk/src/web/host.ts
- packages/plugin-sdk/src/web/index.ts
- packages/plugin-sdk/src/web/is-plugin-api-error.ts
- packages/plugin-sdk/src/web/project-view.test.ts
- packages/plugin-sdk/src/web/types.ts
- packages/plugin-sdk/theme.css
- packages/plugin-sdk/tsconfig.build.json
- packages/plugin-sdk/tsconfig.json
- packages/plugin-sdk/vite.config.ts
- packages/plugin-sdk/vitest.config.ts
- patches/better-auth@1.7.27.patch
- plugins/gantt/package.json
- plugins/gantt/src/css.d.ts
- plugins/gantt/src/index.ts
- plugins/gantt/src/web.css
- plugins/gantt/src/web.test.ts
- plugins/gantt/src/web.tsx
- plugins/gantt/src/web/bar-grid-columns.test.ts
- plugins/gantt/src/web/bar-grid-columns.ts
- plugins/gantt/src/web/bar-layout.test.ts
- plugins/gantt/src/web/bar-layout.ts
- plugins/gantt/src/web/cn.ts
- plugins/gantt/src/web/drag-range.test.ts
- plugins/gantt/src/web/drag-range.ts
- plugins/gantt/src/web/gantt-chart.tsx
- plugins/gantt/src/web/gantt-day-header.tsx
- plugins/gantt/src/web/gantt-message.tsx
- plugins/gantt/src/web/gantt-period-nav.tsx
- plugins/gantt/src/web/gantt-task-bar.test.tsx
- plugins/gantt/src/web/gantt-task-bar.tsx
- plugins/gantt/src/web/gantt-task-row.tsx
- plugins/gantt/src/web/gantt-task-summary.tsx
- plugins/gantt/src/web/gantt-toolbar.test.tsx
- plugins/gantt/src/web/gantt-toolbar.tsx
- plugins/gantt/src/web/gantt-view.test.tsx
- plugins/gantt/src/web/gantt-view.tsx
- plugins/gantt/src/web/gantt-window.test.tsx
- plugins/gantt/src/web/is-scheduled.test.ts
- plugins/gantt/src/web/is-scheduled.ts
- plugins/gantt/src/web/schedule-tasks.test.ts
- plugins/gantt/src/web/schedule-tasks.ts
- plugins/gantt/src/web/scheduled-task.ts
- plugins/gantt/src/web/status-label.test.ts
- plugins/gantt/src/web/status-label.ts
- plugins/gantt/src/web/timeline.test.ts
- plugins/gantt/src/web/timeline.ts
- plugins/gantt/src/web/translations/az-AZ.ts
- plugins/gantt/src/web/translations/de-DE.ts
- plugins/gantt/src/web/translations/el-GR.ts
- plugins/gantt/src/web/translations/en-US.ts
- plugins/gantt/src/web/translations/es-ES.ts
- plugins/gantt/src/web/translations/fr-FR.ts
- plugins/gantt/src/web/translations/hi-IN.ts
- plugins/gantt/src/web/translations/id-ID.ts
- plugins/gantt/src/web/translations/index.ts
- plugins/gantt/src/web/translations/it-IT.ts
- plugins/gantt/src/web/translations/ja-JP.ts
- plugins/gantt/src/web/translations/ko-KR.ts
- plugins/gantt/src/web/translations/mk-MK.ts
- plugins/gantt/src/web/translations/nl-NL.ts
- plugins/gantt/src/web/translations/pl-PL.ts
- plugins/gantt/src/web/translations/pt-BR.ts
- plugins/gantt/src/web/translations/ru-RU.ts
- plugins/gantt/src/web/translations/tr-TR.ts
- plugins/gantt/src/web/translations/translations.test.ts
- plugins/gantt/src/web/translations/uk-UA.ts
- plugins/gantt/src/web/translations/vi-VN.ts
- plugins/gantt/src/web/translations/zh-CN.ts
- plugins/gantt/src/web/translations/zh-TW.ts
- plugins/gantt/src/web/use-is-mobile.ts
- plugins/gantt/src/web/use-pixels-per-day.ts
- plugins/gantt/tsconfig.json
- plugins/gantt/vite.config.ts
- plugins/gantt/vitest.config.ts
- pnpm-lock.yaml
- pnpm-workspace.yaml
- scripts/catalog/check.mjs
- scripts/catalog/command.mjs
- scripts/catalog/errors.mjs
- scripts/catalog/npm-checks.mjs
- scripts/catalog/npm-checks.test.mjs
- scripts/catalog/npm-view.mjs
- scripts/catalog/plugin-export.mjs
- scripts/catalog/plugin-export.test.mjs
- scripts/catalog/report.mjs
- scripts/catalog/report.test.mjs
- scripts/catalog/run-check.mjs
- scripts/catalog/run-check.test.mjs
- scripts/catalog/semver-range.mjs
- scripts/catalog/semver-range.test.mjs
- scripts/catalog/validate.mjs
- scripts/catalog/validate.test.mjs
- scripts/ci/browser.mjs
- scripts/release/apply-version.mjs
- scripts/security/android-signing-workflow.test.mjs
- scripts/security/plugin-publish-workflow.test.mjs
- scripts/security/release-inputs.test.mjs
- tests/api-integration/deferred-issue-edits.test.ts
- tests/api-integration/error-shape.test.ts
- tests/api-integration/github-import-bounds.test.ts
- tests/api-integration/github-import-status.test.ts
- tests/api-integration/gitlab-completed-task-status.test.ts
- tests/api-integration/helpers/plugin-package.ts
- tests/api-integration/helpers/tangled.ts
- tests/api-integration/inbound-state-echo.test.ts
- tests/api-integration/integration-pr-task-ownership.test.ts
- tests/api-integration/integration-push-task-ownership.test.ts
- tests/api-integration/invitation-legacy-owner-role.test.ts
- tests/api-integration/invitation-visibility.test.ts
- tests/api-integration/label-deletion-bounds.test.ts
- tests/api-integration/label-deletion-reassignment.test.ts
- tests/api-integration/leader-lock.test.ts
- tests/api-integration/legacy-credential-login-migration.test.ts
- tests/api-integration/manual-external-links.test.ts
- tests/api-integration/outbound-intent-correlation.test.ts
- tests/api-integration/plugin-host.test.ts
- tests/api-integration/plugin-purge.test.ts
- tests/api-integration/plugin-task-guard.test.ts
- tests/api-integration/plugin-workspace-update-race.test.ts
- tests/api-integration/project-move.test.ts
- tests/api-integration/pull-request-task-links.test.ts
- tests/api-integration/request-lease-pool-capacity.test.ts
- tests/api-integration/request-lease-shutdown.test.ts
- tests/api-integration/request-lease.test.ts
- tests/api-integration/request-lock-pooling.test.ts
- tests/api-integration/tangled-admission-small-pool.test.ts
- tests/api-integration/tangled-admission.test.ts
- tests/api-integration/tangled-connection-routes.test.ts
- tests/api-integration/tangled-reconciliation.test.ts
- tests/api-integration/tangled-webhooks.test.ts
- tests/api-integration/task-pagination.test.ts
- tests/api-integration/task-reorder.test.ts
- tests/api-integration/task.test.ts
- tests/api-integration/telegram-token-rotation.test.ts
- tests/api-integration/websocket-security.test.ts
- tests/api-integration/workflow-rule-dont-move.test.ts
- tests/api-integration/workspace-recipients.test.ts
- tests/api/database/session-lock-budget.test.ts
- tests/api/external-link/schema.test.ts
- tests/api/mcp-stateless.test.ts
- tests/api/mcp-tools.test.ts
- tests/api/plugin-host/deliver-event.test.ts
- tests/api/plugin-host/event-workspaces.test.ts
- tests/api/plugin-host/fixtures.ts
- tests/api/plugin-host/load-configured-plugins.test.ts
- tests/api/plugin-host/load-plugins.test.ts
- tests/api/plugin-host/map-internal-event.test.ts
- tests/api/plugin-host/official-gantt.test.ts
- tests/api/plugin-host/plugin-assets.test.ts
- tests/api/plugin-host/purge-refusal.test.ts
- tests/api/plugin-host/resolve-enabled.test.ts
- tests/api/plugin-host/to-plugin-summary.test.ts
- tests/api/plugin-host/update-workspace-plugin.test.ts
- tests/api/plugins/gitea/rapid-text-sync.test.ts
- tests/api/plugins/sync/resolve-workflow-column.test.ts
- tests/api/plugins/telegram-server-url.test.ts
- tests/api/tangled-integration/project-connection.test.ts
- tests/api/telegram-integration/telegram-controller.test.ts
- tests/api/utils/check-workspace-role-name.test.ts
- tests/api/ws/project-move.test.ts
- tests/api/ws/redis-link-refresh.test.ts
- tests/api/ws/workspace-plugin-updated.test.ts
- tests/e2e/pnpm-lock.yaml
- tests/e2e/tasks.spec.ts

## Out of expected scope
- patches/better-auth@1.7.27.patch

## Files already dirty before the phase (baseline, not counted in the phase)
- apps/api/package.json
- apps/api/src/activity/controllers/create-comment.ts
- apps/api/src/activity/index.ts
- apps/api/src/api-environment.ts
- apps/api/src/auth.ts
- apps/api/src/authenticated-routes.ts
- apps/api/src/comment/index.ts
- apps/api/src/database/session-lock-budget.ts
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

## Baseline files modified further during the phase (user must decide)
(none)
