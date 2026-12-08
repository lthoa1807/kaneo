# Code Review: P1 - Replay upstream archive PR with local resolutions

Round 1 review for the gate `P1.review.1`. Method: Open Code Review 1.14.9 in
**delegation mode** (`ocr delegate preview` + `ocr delegate rule`; no LLM endpoint is
configured, which is the repository rule) plus a full **ponytail review** of the diff and
the code it touches. Raw OCR findings: `review/p01-ocr.json`.

Load assumed: the default self-hosted deployment, one API process (Redis optional), a few
dozen concurrent users/tabs; archive/unarchive are rare, user-triggered actions.

## Verdicts on the OCR findings

| ID | Severity | Verdict | Origin | Notes |
|---|---|---|---|---|
| M1 | Medium | Confirmed | Introduced | Old-build instance in a rolling deploy drops the new message from Redis; tabs stay stale until reload. Accepted: single-instance is the default and the event is only a refresh hint. |
| M2 | Medium | Confirmed | Introduced | Each archive recomputes access for every connected user (fresh `authorizationBatch`, cache bypass). Accepted: rare action, bounded by connections. |
| L1 | Low | Intended | Deliberate scope | 8 keys are English fallback in 18 locales (upstream `es-ES` commit skipped); `vi-VN` translated by hand. |
| L2 | Low | Confirmed | Introduced (test gap) | No instance-admin, non-member recipient case. Wiring exists; gap only. |
| L3 | Low | Confirmed | Environment | Web/API typecheck and build deferred to Fork CI. |
| L4 | Low | Confirmed | Deliberate scope | Mobile ignores `WORKSPACE_PROJECTS_CHANGED`; mobile list refreshes on next fetch. P1 scope excludes `apps/mobile`. |

## Correctness

- Both routes publish after the controller succeeds: `PUT /project/{id}/archive` and
  `/unarchive` call `publishEvent("project.archive_changed", { projectId, workspaceId })`
  (`apps/api/src/project/index.ts:571-591`). `workspaceId` comes from
  `workspaceAccess.fromProject()`, i.e. the project's own workspace.
- `deliverToLocalConnections` intercepts the new type before the project-connection path and
  delegates to `refreshWorkspaceProjects` (`ws/index.ts:849-856`), so project sockets never
  receive a message they do not understand.
- `refreshWorkspaceProjects` re-validates with `PROJECT_LIST_READ_PERMISSIONS`
  (`{ project: ["read"] }`), which matches the `GET /project` middleware
  (`project/index.ts:104`), then requires workspace membership, non-restricted project
  access, role permission and API-key ownership before sending (`ws/index.ts:826-834`).
- Client invalidation keys are correct prefixes of the real queries:
  `use-get-projects` uses `["projects", workspaceId]` / `[..., "including-archived"]` and
  `use-get-assigned-tasks` uses `["assigned-tasks", workspaceId, { countOnly }]`.
  `useUserWebSocket` is mounted in `_layout/_authenticated.tsx`, so every signed-in tab
  receives the event.
- `useArchiveProject` destructures `workspaceId` from the response; `projectSchema` includes
  it and `toPublicProject` only strips background storage fields, so the invalidation is
  never `["assigned-tasks", undefined]`.
- The archive row is gated by `canArchive = canUpdateProjects()` (`updateProjects → project:update`),
  which matches the route middleware; Delete stays gated by `deleteProjects`.

## Security

Payload is `{ type, workspaceId }` only - no project data - and recipients are filtered by
project read permission plus project access before any send. The integration test proves a
restricted member and a workspace outsider receive nothing while a member and a
project-reader role do. No new input crosses a trust boundary.

## Tests

Recorded from the P1 run (not re-run after the session restart; no code changed since):

- Web focused run: 9 files / 57 tests pass (danger zone 5, archive hook, user-socket lifecycle).
- `src/hooks/mutations/project`: 4 files / 12 tests pass.
- API integration `project-archive.test.ts`: 1/1 on local `kaneo-dev-pg`; covers archive and
  restore, authorized vs restricted vs outsider recipients, and assigned-task totals.
- `pnpm i18n:check`: all locales in sync.
- Not run locally: web/API typecheck, build, openapi:check - Fork CI is the gate.

## Leanness

- `handleArchive` repeats the delete try/catch/toast shape; the 15 lines are clearer than a
  shared helper with two different toasts.
- `refreshWorkspaceProjects` reuses the access cache instead of its own queries; the send
  loop duplicates a few lines of the project path but keeps user and project sockets separate.
- No dead exports or unused props; the only unconditional markup is the archive
  `ConfirmDialog`, which is unreachable when `canArchive` is false.
- Web restore and mobile live refresh stay out of scope per the approved plan.

## Conclusion

No blocking findings. Two accepted medium risks (rolling-deploy schema, access recompute
cost), two low follow-ups (instance-admin test, mobile handler), and the CI-only
typecheck/build gate. Requirement coverage matches the P1 acceptance criteria.
