# P2 - Packages, plugins, infra, mobile, tests: Git change report

Base SHA: 743634ad64cce24edae17328f864c9a41f298350

## git status
```
M  .dockerignore
M  .github/contribution-policy.json
M  .github/workflows/android.yml
M  .github/workflows/browserstack.yml
M  .github/workflows/build-images.yml
M  .github/workflows/ci.yml
M  .github/workflows/code-review.yml
M  .github/workflows/contribution-eligibility.yml
M  .github/workflows/dependency-graph.yml
M  .github/workflows/deploy-site.yml
M  .github/workflows/helm-chart.yml
M  .github/workflows/helm-validate.yml
M  .github/workflows/issue-priority.yml
M  .github/workflows/mellon.yml
M  .github/workflows/nightly.yml
M  .github/workflows/pr-size-labeler.yml
M  .github/workflows/pr-title.yml
M  .github/workflows/publish-cli.yml
M  .github/workflows/publish-mcp.yml
M  .github/workflows/publish-planka-import.yml
M  .github/workflows/release.yml
M  .github/workflows/slop-labeler.yml
M  .github/workflows/ui-review-run.yml
M  .github/workflows/ui-review.yml
M  .github/workflows/update-contributors.yml
M  .gitignore
M  CONTRIBUTING.md
M  ENVIRONMENT_SETUP.md
M  apps/api/package.json
M  apps/docs/core/installation/environment-variables.mdx
M  apps/docs/core/integrations/github/configuration.mdx
M  apps/docs/core/integrations/github/setup.mdx
M  apps/docs/core/integrations/github/troubleshooting.mdx
M  apps/docs/core/operations/troubleshooting.mdx
M  apps/mobile/README.md
M  apps/mobile/app.json
M  apps/mobile/src/app/(app)/index.tsx
M  apps/mobile/src/app/(app)/task/[taskId].tsx
M  apps/mobile/src/app/(app)/task/new.tsx
M  apps/mobile/src/app/(app)/workspace/[workspaceId]/labels.tsx
M  apps/mobile/src/app/sign-in.tsx
A  apps/mobile/src/components/image-viewport.test.ts
A  apps/mobile/src/components/image-viewport.ts
A  apps/mobile/src/components/markdown-image.tsx
M  apps/mobile/src/components/markdown.tsx
M  apps/mobile/src/features/task/properties.tsx
A  apps/mobile/src/features/task/rich-editor/description-link.test.ts
A  apps/mobile/src/features/task/rich-editor/description-link.ts
M  apps/mobile/src/features/task/rich-editor/dom-node-views.ts
A  apps/mobile/src/features/task/rich-editor/editor-image-requests.test.ts
A  apps/mobile/src/features/task/rich-editor/editor-image-requests.ts
A  apps/mobile/src/features/task/rich-editor/editor-images.test.ts
A  apps/mobile/src/features/task/rich-editor/editor-images.ts
A  apps/mobile/src/features/task/rich-editor/editor-instance.test.ts
A  apps/mobile/src/features/task/rich-editor/editor-instance.ts
M  apps/mobile/src/features/task/rich-editor/inline-description.tsx
A  apps/mobile/src/features/task/rich-editor/link-actions-sheet.tsx
M  apps/mobile/src/features/task/rich-editor/rich-editor-dom.tsx
M  apps/mobile/src/features/task/rich-editor/use-rich-description.ts
M  apps/mobile/src/features/task/sections.tsx
A  apps/mobile/src/features/task/task-status.test.ts
A  apps/mobile/src/features/task/task-status.ts
A  apps/mobile/src/features/task/toggle-subtask-completion.test.ts
A  apps/mobile/src/features/task/toggle-subtask-completion.ts
M  apps/mobile/src/features/task/use-task.ts
M  apps/mobile/src/lib/api/client.ts
M  apps/mobile/src/lib/api/endpoints.ts
M  apps/mobile/src/lib/api/types.ts
A  apps/mobile/src/lib/api/update-start-date.test.ts
A  apps/mobile/src/lib/image-content-type.test.ts
A  apps/mobile/src/lib/image-content-type.ts
A  apps/mobile/src/lib/image-owner.ts
A  apps/mobile/src/lib/instance-asset.ts
M  apps/mobile/src/lib/legacy-html.test.ts
M  apps/mobile/src/lib/legacy-html.ts
A  apps/mobile/src/lib/load-asset-image.test.ts
A  apps/mobile/src/lib/load-asset-image.ts
M  apps/mobile/src/lib/realtime-connection.ts
A  apps/mobile/src/lib/secure-server-url.test.ts
A  apps/mobile/src/lib/secure-server-url.ts
M  apps/mobile/src/lib/session.ts
A  apps/mobile/src/lib/task-image-cache.test.ts
A  apps/mobile/src/lib/task-image-cache.ts
A  apps/mobile/src/lib/upload.test.ts
M  apps/mobile/src/lib/upload.ts
A  apps/mobile/src/lib/use-image-owner.ts
M  apps/web/package.json
M  charts/kaneo/README.md
M  charts/kaneo/templates/deployment.yaml
M  charts/kaneo/values.yaml
M  deploy/kaneo-entrypoint.sh
 M docs/feature-development/sync-upstream-2026-12/approvals.md
 M docs/feature-development/sync-upstream-2026-12/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12/state.json
M  package.json
M  packages/cli/README.md
M  packages/cli/package.json
A  packages/cli/src/commands/link.test.ts
M  packages/cli/src/commands/link.ts
M  packages/cli/src/commands/unlink.ts
M  packages/cli/src/config/repo-config.ts
A  packages/cli/src/dev/dev-environment.test.ts
A  packages/cli/src/dev/dev-environment.ts
A  packages/cli/src/dev/run.ts
M  packages/cli/src/main.ts
M  packages/cli/src/notifications/normalize-notification.test.ts
M  packages/cli/src/notifications/normalize-notification.ts
M  packages/cli/src/output/report-failure.ts
M  packages/cli/src/services/cli-environment.ts
M  packages/cli/src/services/session.ts
M  packages/editor/src/base-extensions.test.ts
A  packages/editor/src/kaneo-mention.test.ts
M  packages/editor/src/kaneo-mention.ts
M  packages/email/src/components/footer-links.ts
M  packages/email/src/components/request-details.tsx
M  packages/email/src/components/security-reasons.ts
M  packages/email/src/templates/account-password.tsx
M  packages/email/src/templates/email-verification.tsx
M  packages/email/src/templates/magic-link.test.ts
M  packages/email/src/templates/magic-link.tsx
M  packages/email/src/templates/notification.tsx
M  packages/email/src/templates/otp.test.ts
M  packages/email/src/templates/otp.tsx
M  packages/email/src/templates/password-reset.tsx
M  packages/email/src/templates/resolve-locale.ts
M  packages/permissions/package.json
M  packages/planka-import/src/args.test.ts
M  packages/planka-import/src/args.ts
M  packages/planka-import/src/index.ts
M  packages/planka-import/src/kaneo.test.ts
M  packages/planka-import/src/kaneo.ts
A  packages/planka-import/src/limit-kind.ts
R  patches/better-auth@1.7.27.patch -> patches/better-auth@1.7.29.patch
A  plugins/gantt/src/web/translations/da-DK.ts
M  plugins/gantt/src/web/translations/es-ES.ts
M  plugins/gantt/src/web/translations/index.ts
M  pnpm-lock.yaml
M  pnpm-workspace.yaml
M  renovate.json
M  scripts/ci/README.md
M  scripts/contribution-eligibility/check.mjs
M  scripts/contribution-eligibility/check.test.mjs
M  scripts/contribution-eligibility/draft-comment.mjs
M  scripts/contribution-eligibility/github.mjs
M  scripts/contribution-eligibility/policy.mjs
M  scripts/contribution-eligibility/policy.test.mjs
M  scripts/i18n/report.mjs
A  scripts/i18n/report.test.mjs
M  scripts/security/check-helm-secrets.rb
A  scripts/security/entrypoint-shutdown.test.mjs
?? docs/feature-development/sync-upstream-2026-12/execution/p02.md
?? docs/feature-development/sync-upstream-2026-12/review/p02-review.md
```

## git diff --stat 743634ad64cce24edae17328f864c9a41f298350
```
 .dockerignore                                      |   1 +
 .github/contribution-policy.json                   |   6 +-
 .github/workflows/android.yml                      |  10 +-
 .github/workflows/browserstack.yml                 |   6 +-
 .github/workflows/build-images.yml                 |   6 +-
 .github/workflows/ci.yml                           |  94 ++++----
 .github/workflows/code-review.yml                  |   8 +-
 .github/workflows/contribution-eligibility.yml     |   6 +-
 .github/workflows/dependency-graph.yml             |   8 +-
 .github/workflows/deploy-site.yml                  |   6 +-
 .github/workflows/helm-chart.yml                   |   6 +-
 .github/workflows/helm-validate.yml                |   4 +-
 .github/workflows/issue-priority.yml               |   6 +-
 .github/workflows/mellon.yml                       |   2 +-
 .github/workflows/nightly.yml                      |   8 +-
 .github/workflows/pr-size-labeler.yml              |   4 +-
 .github/workflows/pr-title.yml                     |   6 +-
 .github/workflows/publish-cli.yml                  |   8 +-
 .github/workflows/publish-mcp.yml                  |   8 +-
 .github/workflows/publish-planka-import.yml        |   4 +-
 .github/workflows/release.yml                      |  28 +--
 .github/workflows/slop-labeler.yml                 |   6 +-
 .github/workflows/ui-review-run.yml                |  21 +-
 .github/workflows/ui-review.yml                    |   6 +-
 .github/workflows/update-contributors.yml          |   2 +-
 .gitignore                                         |   3 +
 CONTRIBUTING.md                                    |  84 +++++--
 ENVIRONMENT_SETUP.md                               |   2 +
 apps/api/package.json                              |   9 +-
 .../core/installation/environment-variables.mdx    |   4 +-
 .../core/integrations/github/configuration.mdx     |   2 +-
 apps/docs/core/integrations/github/setup.mdx       |   4 +-
 .../core/integrations/github/troubleshooting.mdx   |   4 +
 apps/docs/core/operations/troubleshooting.mdx      |  69 ++++++
 apps/mobile/README.md                              |   2 +-
 apps/mobile/app.json                               |   4 +-
 apps/mobile/src/app/(app)/index.tsx                |  13 +-
 apps/mobile/src/app/(app)/task/[taskId].tsx        |  60 ++++-
 apps/mobile/src/app/(app)/task/new.tsx             | 129 +++++-----
 .../app/(app)/workspace/[workspaceId]/labels.tsx   |  22 +-
 apps/mobile/src/app/sign-in.tsx                    |   5 +
 apps/mobile/src/components/image-viewport.test.ts  |  48 ++++
 apps/mobile/src/components/image-viewport.ts       |  94 ++++++++
 apps/mobile/src/components/markdown-image.tsx      | 103 ++++++++
 apps/mobile/src/components/markdown.tsx            |  16 +-
 apps/mobile/src/features/task/properties.tsx       |  36 ++-
 .../task/rich-editor/description-link.test.ts      |  28 +++
 .../features/task/rich-editor/description-link.ts  |  11 +
 .../features/task/rich-editor/dom-node-views.ts    |  23 +-
 .../task/rich-editor/editor-image-requests.test.ts |  73 ++++++
 .../task/rich-editor/editor-image-requests.ts      |  29 +++
 .../task/rich-editor/editor-images.test.ts         | 198 ++++++++++++++++
 .../src/features/task/rich-editor/editor-images.ts | 106 +++++++++
 .../task/rich-editor/editor-instance.test.ts       |  44 ++++
 .../features/task/rich-editor/editor-instance.ts   |  45 ++++
 .../task/rich-editor/inline-description.tsx        |  53 ++++-
 .../task/rich-editor/link-actions-sheet.tsx        |  67 ++++++
 .../features/task/rich-editor/rich-editor-dom.tsx  |  62 ++++-
 .../task/rich-editor/use-rich-description.ts       |  52 ++--
 apps/mobile/src/features/task/sections.tsx         |  26 +-
 apps/mobile/src/features/task/task-status.test.ts  |  76 ++++++
 apps/mobile/src/features/task/task-status.ts       |  22 ++
 .../task/toggle-subtask-completion.test.ts         |  73 ++++++
 .../src/features/task/toggle-subtask-completion.ts |  27 +++
 apps/mobile/src/features/task/use-task.ts          |   4 +-
 apps/mobile/src/lib/api/client.ts                  |   4 +
 apps/mobile/src/lib/api/endpoints.ts               |  20 +-
 apps/mobile/src/lib/api/types.ts                   |  12 -
 apps/mobile/src/lib/api/update-start-date.test.ts  | 106 +++++++++
 apps/mobile/src/lib/image-content-type.test.ts     |  88 +++++++
 apps/mobile/src/lib/image-content-type.ts          |  56 +++++
 apps/mobile/src/lib/image-owner.ts                 |  18 ++
 apps/mobile/src/lib/instance-asset.ts              |  29 +++
 apps/mobile/src/lib/legacy-html.test.ts            |   7 +
 apps/mobile/src/lib/legacy-html.ts                 |  10 +-
 apps/mobile/src/lib/load-asset-image.test.ts       | 144 ++++++++++++
 apps/mobile/src/lib/load-asset-image.ts            |  48 ++++
 apps/mobile/src/lib/realtime-connection.ts         |   1 +
 apps/mobile/src/lib/secure-server-url.test.ts      |  14 ++
 apps/mobile/src/lib/secure-server-url.ts           |   4 +
 apps/mobile/src/lib/session.ts                     |   6 +
 apps/mobile/src/lib/task-image-cache.test.ts       | 136 +++++++++++
 apps/mobile/src/lib/task-image-cache.ts            | 114 +++++++++
 apps/mobile/src/lib/upload.test.ts                 | 172 ++++++++++++++
 apps/mobile/src/lib/upload.ts                      |  21 +-
 apps/mobile/src/lib/use-image-owner.ts             |  13 +
 apps/web/package.json                              |   6 +-
 charts/kaneo/README.md                             |   3 +
 charts/kaneo/templates/deployment.yaml             |   9 +-
 charts/kaneo/values.yaml                           |   3 +
 deploy/kaneo-entrypoint.sh                         |  33 ++-
 .../sync-upstream-2026-12/approvals.md             |   4 +
 .../sync-upstream-2026-12/feature-progress.md      |  10 +-
 .../sync-upstream-2026-12/state.json               |  10 +-
 package.json                                       |   7 +-
 packages/cli/README.md                             |   8 +
 packages/cli/package.json                          |   5 +-
 packages/cli/src/commands/link.test.ts             | 107 +++++++++
 packages/cli/src/commands/link.ts                  |   2 +-
 packages/cli/src/commands/unlink.ts                |   2 +-
 packages/cli/src/config/repo-config.ts             |  35 +--
 packages/cli/src/dev/dev-environment.test.ts       | 245 +++++++++++++++++++
 packages/cli/src/dev/dev-environment.ts            |  89 +++++++
 packages/cli/src/dev/run.ts                        |  11 +
 packages/cli/src/main.ts                           |  11 +-
 .../notifications/normalize-notification.test.ts   |  22 +-
 .../src/notifications/normalize-notification.ts    |  13 +-
 packages/cli/src/output/report-failure.ts          |  12 +-
 packages/cli/src/services/cli-environment.ts       |   2 +
 packages/cli/src/services/session.ts               |  10 +-
 packages/editor/src/base-extensions.test.ts        |  16 ++
 packages/editor/src/kaneo-mention.test.ts          |  86 +++++++
 packages/editor/src/kaneo-mention.ts               |   8 +-
 packages/email/src/components/footer-links.ts      |   1 +
 packages/email/src/components/request-details.tsx  |   8 +
 packages/email/src/components/security-reasons.ts  |   8 +
 packages/email/src/templates/account-password.tsx  |  22 ++
 .../email/src/templates/email-verification.tsx     |  11 +
 packages/email/src/templates/magic-link.test.ts    |  25 ++
 packages/email/src/templates/magic-link.tsx        |  12 +
 packages/email/src/templates/notification.tsx      |  14 ++
 packages/email/src/templates/otp.test.ts           |   1 +
 packages/email/src/templates/otp.tsx               |  13 +
 packages/email/src/templates/password-reset.tsx    |  15 ++
 packages/email/src/templates/resolve-locale.ts     |   5 +-
 packages/permissions/package.json                  |   2 +-
 packages/planka-import/src/args.test.ts            |  50 +++-
 packages/planka-import/src/args.ts                 |  49 ++--
 packages/planka-import/src/index.ts                |  10 +-
 packages/planka-import/src/kaneo.test.ts           | 261 ++++++++++++++++++++-
 packages/planka-import/src/kaneo.ts                |  47 ++--
 packages/planka-import/src/limit-kind.ts           |  53 +++++
 ...-auth@1.7.27.patch => better-auth@1.7.29.patch} |   0
 plugins/gantt/src/web/translations/da-DK.ts        |  28 +++
 plugins/gantt/src/web/translations/es-ES.ts        |  10 +-
 plugins/gantt/src/web/translations/index.ts        |   2 +
 pnpm-lock.yaml                                     | 154 +++++++-----
 pnpm-workspace.yaml                                |   6 +-
 renovate.json                                      |   1 +
 scripts/ci/README.md                               |   8 +-
 scripts/contribution-eligibility/check.mjs         |  37 ++-
 scripts/contribution-eligibility/check.test.mjs    |  93 +++++++-
 scripts/contribution-eligibility/draft-comment.mjs |   2 +
 scripts/contribution-eligibility/github.mjs        |  53 +++++
 scripts/contribution-eligibility/policy.mjs        |  19 +-
 scripts/contribution-eligibility/policy.test.mjs   |  14 +-
 scripts/i18n/report.mjs                            |  43 +---
 scripts/i18n/report.test.mjs                       | 135 +++++++++++
 scripts/security/check-helm-secrets.rb             |  23 ++
 scripts/security/entrypoint-shutdown.test.mjs      | 143 +++++++++++
 150 files changed, 4575 insertions(+), 597 deletions(-)
```

## Files changed (excluding the feature docs directory)
- .dockerignore
- .github/contribution-policy.json
- .github/workflows/android.yml
- .github/workflows/browserstack.yml
- .github/workflows/build-images.yml
- .github/workflows/ci.yml
- .github/workflows/code-review.yml
- .github/workflows/contribution-eligibility.yml
- .github/workflows/dependency-graph.yml
- .github/workflows/deploy-site.yml
- .github/workflows/helm-chart.yml
- .github/workflows/helm-validate.yml
- .github/workflows/issue-priority.yml
- .github/workflows/mellon.yml
- .github/workflows/nightly.yml
- .github/workflows/pr-size-labeler.yml
- .github/workflows/pr-title.yml
- .github/workflows/publish-cli.yml
- .github/workflows/publish-mcp.yml
- .github/workflows/publish-planka-import.yml
- .github/workflows/release.yml
- .github/workflows/slop-labeler.yml
- .github/workflows/ui-review-run.yml
- .github/workflows/ui-review.yml
- .github/workflows/update-contributors.yml
- .gitignore
- CONTRIBUTING.md
- ENVIRONMENT_SETUP.md
- apps/api/package.json
- apps/docs/core/installation/environment-variables.mdx
- apps/docs/core/integrations/github/configuration.mdx
- apps/docs/core/integrations/github/setup.mdx
- apps/docs/core/integrations/github/troubleshooting.mdx
- apps/docs/core/operations/troubleshooting.mdx
- apps/mobile/README.md
- apps/mobile/app.json
- apps/mobile/src/app/(app)/index.tsx
- apps/mobile/src/app/(app)/task/[taskId].tsx
- apps/mobile/src/app/(app)/task/new.tsx
- apps/mobile/src/app/(app)/workspace/[workspaceId]/labels.tsx
- apps/mobile/src/app/sign-in.tsx
- apps/mobile/src/components/image-viewport.test.ts
- apps/mobile/src/components/image-viewport.ts
- apps/mobile/src/components/markdown-image.tsx
- apps/mobile/src/components/markdown.tsx
- apps/mobile/src/features/task/properties.tsx
- apps/mobile/src/features/task/rich-editor/description-link.test.ts
- apps/mobile/src/features/task/rich-editor/description-link.ts
- apps/mobile/src/features/task/rich-editor/dom-node-views.ts
- apps/mobile/src/features/task/rich-editor/editor-image-requests.test.ts
- apps/mobile/src/features/task/rich-editor/editor-image-requests.ts
- apps/mobile/src/features/task/rich-editor/editor-images.test.ts
- apps/mobile/src/features/task/rich-editor/editor-images.ts
- apps/mobile/src/features/task/rich-editor/editor-instance.test.ts
- apps/mobile/src/features/task/rich-editor/editor-instance.ts
- apps/mobile/src/features/task/rich-editor/inline-description.tsx
- apps/mobile/src/features/task/rich-editor/link-actions-sheet.tsx
- apps/mobile/src/features/task/rich-editor/rich-editor-dom.tsx
- apps/mobile/src/features/task/rich-editor/use-rich-description.ts
- apps/mobile/src/features/task/sections.tsx
- apps/mobile/src/features/task/task-status.test.ts
- apps/mobile/src/features/task/task-status.ts
- apps/mobile/src/features/task/toggle-subtask-completion.test.ts
- apps/mobile/src/features/task/toggle-subtask-completion.ts
- apps/mobile/src/features/task/use-task.ts
- apps/mobile/src/lib/api/client.ts
- apps/mobile/src/lib/api/endpoints.ts
- apps/mobile/src/lib/api/types.ts
- apps/mobile/src/lib/api/update-start-date.test.ts
- apps/mobile/src/lib/image-content-type.test.ts
- apps/mobile/src/lib/image-content-type.ts
- apps/mobile/src/lib/image-owner.ts
- apps/mobile/src/lib/instance-asset.ts
- apps/mobile/src/lib/legacy-html.test.ts
- apps/mobile/src/lib/legacy-html.ts
- apps/mobile/src/lib/load-asset-image.test.ts
- apps/mobile/src/lib/load-asset-image.ts
- apps/mobile/src/lib/realtime-connection.ts
- apps/mobile/src/lib/secure-server-url.test.ts
- apps/mobile/src/lib/secure-server-url.ts
- apps/mobile/src/lib/session.ts
- apps/mobile/src/lib/task-image-cache.test.ts
- apps/mobile/src/lib/task-image-cache.ts
- apps/mobile/src/lib/upload.test.ts
- apps/mobile/src/lib/upload.ts
- apps/mobile/src/lib/use-image-owner.ts
- apps/web/package.json
- charts/kaneo/README.md
- charts/kaneo/templates/deployment.yaml
- charts/kaneo/values.yaml
- deploy/kaneo-entrypoint.sh
- package.json
- packages/cli/README.md
- packages/cli/package.json
- packages/cli/src/commands/link.test.ts
- packages/cli/src/commands/link.ts
- packages/cli/src/commands/unlink.ts
- packages/cli/src/config/repo-config.ts
- packages/cli/src/dev/dev-environment.test.ts
- packages/cli/src/dev/dev-environment.ts
- packages/cli/src/dev/run.ts
- packages/cli/src/main.ts
- packages/cli/src/notifications/normalize-notification.test.ts
- packages/cli/src/notifications/normalize-notification.ts
- packages/cli/src/output/report-failure.ts
- packages/cli/src/services/cli-environment.ts
- packages/cli/src/services/session.ts
- packages/editor/src/base-extensions.test.ts
- packages/editor/src/kaneo-mention.test.ts
- packages/editor/src/kaneo-mention.ts
- packages/email/src/components/footer-links.ts
- packages/email/src/components/request-details.tsx
- packages/email/src/components/security-reasons.ts
- packages/email/src/templates/account-password.tsx
- packages/email/src/templates/email-verification.tsx
- packages/email/src/templates/magic-link.test.ts
- packages/email/src/templates/magic-link.tsx
- packages/email/src/templates/notification.tsx
- packages/email/src/templates/otp.test.ts
- packages/email/src/templates/otp.tsx
- packages/email/src/templates/password-reset.tsx
- packages/email/src/templates/resolve-locale.ts
- packages/permissions/package.json
- packages/planka-import/src/args.test.ts
- packages/planka-import/src/args.ts
- packages/planka-import/src/index.ts
- packages/planka-import/src/kaneo.test.ts
- packages/planka-import/src/kaneo.ts
- packages/planka-import/src/limit-kind.ts
- patches/better-auth@1.7.29.patch
- plugins/gantt/src/web/translations/da-DK.ts
- plugins/gantt/src/web/translations/es-ES.ts
- plugins/gantt/src/web/translations/index.ts
- pnpm-lock.yaml
- pnpm-workspace.yaml
- renovate.json
- scripts/ci/README.md
- scripts/contribution-eligibility/check.mjs
- scripts/contribution-eligibility/check.test.mjs
- scripts/contribution-eligibility/draft-comment.mjs
- scripts/contribution-eligibility/github.mjs
- scripts/contribution-eligibility/policy.mjs
- scripts/contribution-eligibility/policy.test.mjs
- scripts/i18n/report.mjs
- scripts/i18n/report.test.mjs
- scripts/security/check-helm-secrets.rb
- scripts/security/entrypoint-shutdown.test.mjs

## Out of expected scope
- deploy/kaneo-entrypoint.sh
- patches/better-auth@1.7.29.patch

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
