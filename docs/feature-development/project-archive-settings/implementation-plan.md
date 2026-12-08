# Implementation Plan: project-archive-settings
Version: 1 | Status: DRAFT

## Technical solution overview

Issue #30 asks for an Archive action in Project Settings → Danger zone. Upstream PR
`usekaneo/kaneo#2162` (draft, CONFLICTING against upstream `main`) already implements it,
including tests. Its 4 commits were checked against this fork's `main` (`b97e46b86`) in a
scratch worktree on 2026-12-09:

| Upstream commit | Content | Result on our main |
|---|---|---|
| `31f6b381b` | archive UI + fetcher + mutation + tests + i18n en-US | applies; conflicts only in 20 locale files (take ours) |
| `7b6c2c30c` | Spanish translations only | skipped; `i18n:check:fix` backfills English into es-ES |
| `3e842baf8` | publish `project.archive_changed` + WS fan-out + web subscription + API integration test | applies; 2 conflicts in `ws/broadcast-adapter.ts` / `ws/redis-broadcast-adapter.ts` because our fork moved the message type into `ws/project-message-schema.ts` → take ours, add `workspaceId` + `WORKSPACE_PROJECTS_CHANGED` to the shared schema |
| `c95f9dc3e` | only notify project-only readers (`PROJECT_LIST_READ_PERMISSIONS`) | applies cleanly once the schema is fixed |

So the change is a **replay of reviewed upstream code**, not new hand-written code. After the
3 mechanical resolutions the scratch tree passed the archive + websocket unit tests
(9 files / 57 tests) and scoped lint. No database migration: `projectTable.archivedAt`
already exists and the routes are already shipped.

The issue's "first pass may skip WS" note is a fallback only: dropping commits 3-4 leaves the
project list refreshing only in the tab that archived. Replaying all 4 costs no extra work,
ships the upstream tests, and the API integration shard proves the permission path.

## Phase list
| Phase | Name | Depends on | Result |
|---|---|---|---|
| P1 | Replay upstream archive PR with local resolutions | - | Archive action in Project Settings; live project-list refresh on archive/unarchive across tabs |

---

## P1 - Replay upstream archive PR with local resolutions

### Objective

Users with `project:update` can archive a project from Project Settings → Danger zone, see a
confirmation dialog, land back on the workspace home with the project list refreshed, and have
other open tabs/clients refresh the list via WebSocket. Users without `project:delete` no longer
see Delete.

### Scope
(globs used for `wf phase-add --scope`)

`apps/web/src/components/settings/project-general/**`, `apps/web/src/fetchers/project/**`,
`apps/web/src/hooks/mutations/project/**`, `apps/web/src/hooks/use-user-websocket.ts`,
`apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx`, `apps/api/src/project/index.ts`,
`apps/api/src/ws/**`, `tests/api-integration/project-archive.test.ts`, `i18n/**`

### Dependencies

None. `upstream` remote is fetch-only and already configured.

### Tasks
- [ ] `git fetch upstream refs/pull/2162/head:refs/tmp/pr2162`; branch `feat/project-archive-settings` from `main`.
- [ ] Cherry-pick `31f6b381b`; resolve all `i18n/*.json` conflicts with `--ours` (our locales win; the 8 new `settings:projectGeneral.*` keys arrive in `en-US.json`).
- [ ] Skip `7b6c2c30c` (it only changes 8 strings in `i18n/es-ES.json`).
- [ ] Cherry-pick `3e842baf8`; resolve `apps/api/src/ws/broadcast-adapter.ts` and `apps/api/src/ws/redis-broadcast-adapter.ts` with `--ours`, then add `workspaceId: v.optional(v.string())` to `projectMessageFields` and `"WORKSPACE_PROJECTS_CHANGED"` to the `projectMessageSchema` type picklist.
- [ ] Cherry-pick `c95f9dc3e` (clean).
- [ ] `pnpm i18n:check:fix` to add the 8 keys to the other 20 locales (English fallback), then replace `i18n/vi-VN.json` values with Vietnamese wording; `pnpm i18n:check` must print "All locale files are in sync".
- [ ] Run the focused web tests (see below); run `tests/api-integration/project-archive.test.ts` locally if `kaneo-dev-pg` is up, otherwise leave it to CI.

### Expected Files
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

### Acceptance Criteria
(from issue #30)
- [ ] User with `project:update` sees "Archive project" in Project Settings → Danger zone.
- [ ] Confirmation dialog; after confirm the project is archived, the user goes back to workspace home, and the project list refreshes.
- [ ] Users without delete permission do not see Delete; users without update permission do not see Archive.
- [ ] Archived project can still be restored via API/mobile (web restore stays out of scope).
- [ ] Typecheck, lint and unit tests pass; a new image can be built and smoke-tested.

### Test Requirements
- Upstream tests replayed with the code: `project-danger-zone.test.tsx` (5 tests), `use-archive-project.test.tsx`, `use-user-websocket-lifecycle.test.tsx`.
  Verified on the scratch replay: `pnpm --filter @kaneo/web exec vp test run --config vitest.config.ts src/components/settings/project-general src/hooks/mutations/project/use-archive-project.test.tsx src/hooks/use-user-websocket-lifecycle.test.tsx` → 9 files / 57 tests pass.
- `tests/api-integration/project-archive.test.ts`: archive + restore emit `WORKSPACE_PROJECTS_CHANGED` to authorized tabs only.
- Fork CI (GitHub runners) is the gate for web/API typecheck, build, `i18n:check`, `openapi:check`, web unit tests and 4 API integration shards — local WSL cannot run the big typecheck.

### Risk Assessment
- WS fan-out touches the broadcast permission path (`currentBroadcastAccess` gains `permissionsRequired`); a mistake would leak project-list changes to users without `project:read`. Mitigated by the upstream integration test and by taking ours for the two adapters.
- Locale files are large and conflict-prone; resolving with `--ours` plus `i18n:check:fix` keeps our translations untouched.
- `es-ES` gets English wording for the 8 new keys (upstream Spanish commit skipped) unless translated by hand.
- Not verified locally: API typecheck and API integration tests (WSL memory + Postgres); CI covers them.

### Rollback / Migration
No migration. Revert the commit; archiving itself is reversible (`PUT /project/{id}/unarchive`), tasks are kept.

---

## Change history
| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-09 | Initial plan after checking upstream PR usability | - |
