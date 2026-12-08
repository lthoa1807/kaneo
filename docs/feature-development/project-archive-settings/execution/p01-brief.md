# P1 brief - Replay upstream archive PR with local resolutions

## Objective

Users with `project:update` can archive a project from Project Settings → Danger zone, see a
confirmation dialog, land back on the workspace home with the project list refreshed, and have
other open tabs/clients refresh the list via WebSocket. Users without `project:delete` no longer
see Delete.

## Tasks

- [ ] `git fetch upstream refs/pull/2162/head:refs/tmp/pr2162`; branch `feat/project-archive-settings` from `main`.
- [ ] Cherry-pick `31f6b381b`; resolve all `i18n/*.json` conflicts with `--ours` (our locales win; the 8 new `settings:projectGeneral.*` keys arrive in `en-US.json`).
- [ ] Skip `7b6c2c30c` (it only changes 8 strings in `i18n/es-ES.json`).
- [ ] Cherry-pick `3e842baf8`; resolve `apps/api/src/ws/broadcast-adapter.ts` and `apps/api/src/ws/redis-broadcast-adapter.ts` with `--ours`, then add `workspaceId: v.optional(v.string())` to `projectMessageFields` and `"WORKSPACE_PROJECTS_CHANGED"` to the `projectMessageSchema` type picklist.
- [ ] Cherry-pick `c95f9dc3e` (clean).
- [ ] `pnpm i18n:check:fix` to add the 8 keys to the other 20 locales (English fallback), then replace `i18n/vi-VN.json` values with Vietnamese wording; `pnpm i18n:check` must print "All locale files are in sync".
- [ ] Run the focused web tests (see below); run `tests/api-integration/project-archive.test.ts` locally if `kaneo-dev-pg` is up, otherwise leave it to CI.

## Expected Files

- `apps/web/src/fetchers/project/archive-project.ts` (new)
- `apps/web/src/hooks/mutations/project/use-archive-project.ts` (new)
- `apps/web/src/hooks/mutations/project/use-archive-project.test.tsx` (new)
- `apps/web/src/components/settings/project-general/project-danger-zone.tsx`
- `apps/web/src/components/settings/project-general/project-danger-zone.test.tsx`
- `apps/web/src/components/settings/project-general/project-general-page.tsx`
- `apps/web/src/hooks/use-user-websocket.ts`
- `apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx`
- `apps/api/src/project/index.ts`
- `apps/api/src/ws/index.ts`, `project-message-schema.ts`, `project-read-permissions.ts`, `project-read-access.ts`
- `tests/api-integration/project-archive.test.ts` (new)
- `i18n/en-US.json`, `i18n/vi-VN.json` + English fallback in the other 19 locale files

## Acceptance Criteria

- [ ] User with `project:update` sees "Archive project" in Project Settings → Danger zone.
- [ ] Confirmation dialog; after confirm the project is archived, the user goes back to workspace home, and the project list refreshes.
- [ ] Users without delete permission do not see Delete; users without update permission do not see Archive.
- [ ] Archived project can still be restored via API/mobile (web restore stays out of scope).
- [ ] Typecheck, lint and unit tests pass; a new image can be built and smoke-tested.

## Test Requirements

- Upstream tests replayed with the code: `project-danger-zone.test.tsx` (5 tests), `use-archive-project.test.tsx`, `use-user-websocket-lifecycle.test.tsx`.
  `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/components/settings/project-general src/hooks/mutations/project/use-archive-project.test.tsx src/hooks/use-user-websocket-lifecycle.test.tsx` → 9 files / 57 tests pass.
- `tests/api-integration/project-archive.test.ts`: archive + restore emit `WORKSPACE_PROJECTS_CHANGED` to authorized tabs only.
- Fork CI (GitHub runners) is the gate for web/API typecheck, build, `i18n:check`, `openapi:check`, web unit tests and 4 API integration shards — local WSL cannot run the big typecheck.
