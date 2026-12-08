# P5 - Semantic, OpenAPI, final gates: Git change report

Base SHA: bfb9768c45c7d94c0a057184b32b8a639d091005

## git status
```
 M apps/api/src/integrations/event-schemas.ts
M  apps/api/src/integrations/schema.ts
MM apps/api/src/project/controllers/move-project.ts
MM apps/api/src/task/controllers/create-task.ts
 M apps/api/src/telegram-integration/schema.ts
 M apps/docs/openapi.json
 M apps/web/src/components/common/project-layout.test.tsx
MM apps/web/src/components/common/project-layout.tsx
 M apps/web/src/components/nav-main.tsx
M  apps/web/src/components/project/views/project-scope-link.tsx
 M apps/web/src/components/project/views/project-scope-toggle.tsx
MM apps/web/src/components/project/views/project-views.ts
 M apps/web/src/hooks/use-user-websocket.ts
 M apps/web/src/routeTree.gen.ts
MM apps/web/src/store/user-preferences.ts
 M docs/feature-development/sync-upstream-2026-11/approvals.md
A  docs/feature-development/sync-upstream-2026-11/execution/p05.md
 M docs/feature-development/sync-upstream-2026-11/feature-progress.md
 M docs/feature-development/sync-upstream-2026-11/state.json
```

## git diff --stat bfb9768c45c7d94c0a057184b32b8a639d091005
```
 apps/api/src/integrations/event-schemas.ts         |     5 +
 apps/api/src/integrations/schema.ts                |    24 -
 apps/api/src/project/controllers/move-project.ts   |    35 +-
 apps/api/src/task/controllers/create-task.ts       |    16 +-
 apps/api/src/telegram-integration/schema.ts        |     2 +-
 apps/docs/openapi.json                             | 15707 ++++++++++++-------
 .../src/components/common/project-layout.test.tsx  |     8 +
 apps/web/src/components/common/project-layout.tsx  |    54 +-
 apps/web/src/components/nav-main.tsx               |    13 +
 .../project/views/project-scope-link.tsx           |     8 +-
 .../project/views/project-scope-toggle.tsx         |    16 +-
 .../src/components/project/views/project-views.ts  |    52 +-
 apps/web/src/hooks/use-user-websocket.ts           |    13 +
 apps/web/src/routeTree.gen.ts                      |   196 +
 apps/web/src/store/user-preferences.ts             |    17 +-
 .../sync-upstream-2026-11/approvals.md             |     4 +
 .../sync-upstream-2026-11/execution/p05.md         |    62 +
 .../sync-upstream-2026-11/feature-progress.md      |    10 +-
 .../sync-upstream-2026-11/state.json               |    10 +-
 19 files changed, 10305 insertions(+), 5947 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/integrations/event-schemas.ts
- apps/api/src/integrations/schema.ts
- apps/api/src/project/controllers/move-project.ts
- apps/api/src/task/controllers/create-task.ts
- apps/api/src/telegram-integration/schema.ts
- apps/docs/openapi.json
- apps/web/src/components/common/project-layout.test.tsx
- apps/web/src/components/common/project-layout.tsx
- apps/web/src/components/nav-main.tsx
- apps/web/src/components/project/views/project-scope-link.tsx
- apps/web/src/components/project/views/project-scope-toggle.tsx
- apps/web/src/components/project/views/project-views.ts
- apps/web/src/hooks/use-user-websocket.ts
- apps/web/src/routeTree.gen.ts
- apps/web/src/store/user-preferences.ts

## Out of expected scope
- apps/web/src/components/common/project-layout.test.tsx

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
