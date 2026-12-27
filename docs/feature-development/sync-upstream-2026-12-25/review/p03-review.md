# P3 Review - API surface + tests + OpenAPI

Independent read-only reviewer, base `813e36a40206b42e75c561b33903045d4aff909b`,
final working tree after the user's scope clarification on simplified intake
(intake must not support subtasks/retry IDs). Only review artifacts were
written; no source files were edited, staged or committed.

- Ponytail `/ponytail-review uncommitted` slash command is not available in this
  harness; the `ponytail-review` skill was loaded and the diff was reviewed
  manually (correctness, security, performance, maintainability, tests, lean).
- OCR delegation was run without probing LLM keys:
  `ocr delegate preview --format json --exclude 'docs/feature-development,AGENTS.md,REPO_MAP.md'`
  -> 72 files (44 reviewable, 28 excluded), and
  `ocr delegate rule --format json apps/api tests apps/docs/openapi.json`
  -> 2 rule groups (default checklist for `apps/api` + `tests`, JSON-key check
  for `openapi.json`). Findings are recorded in `review/p03-ocr.json`.

## Final-tree verification

- Upstream P3-scope coverage (`227bb5a7e..upstream/main`, 66 paths under
  `apps/api`, `tests`, `apps/docs/openapi.json`): all paths are present and
  byte-identical to `upstream/main` except the intentional fork files:
  - `apps/api/package.json`: only fork `@kaneo/christmas: workspace:*` (the
    better-auth 1.7.30 bump is already at base; no missing upstream dependency
    change);
  - `apps/api/src/task/controllers/create-task.ts`: keeps fork
    `intakeRequestId` + `withinTransaction` hook on top of upstream
    `parentTaskId`/`creationId`/relation/409 logic;
  - `apps/api/src/task/controllers/get-tasks.ts`, `apps/api/src/task/response.ts`:
    keep fork `intakeEnabled` alongside upstream `subtaskParents`;
  - `apps/api/src/task/schema.ts`: fork extracts `createTaskFields` shared with
    intake (upstream fields unchanged);
  - `apps/api/src/ws/index.ts`, `apps/api/src/ws/project-message-schema.ts`:
    upstream subtask/relation privacy + `parentIndicatorOnly` merged with fork
    batch authorization, `workspaceId`, `WORKSPACE_PROJECTS_CHANGED`,
    `project-field.*` and `project.archive_changed`;
  - `tests/api-integration/helpers/database.ts`: upstream DELETE + LOCK reset
    (with `session_replication_role = replica`) wrapped in fork
    `retryOnDeadlock`, `drainEventWork` retained;
  - `apps/docs/openapi.json`: regenerated with fork routes/schemas.
- Fork integration per clarified scope: `intake/controllers/attach-intake-task.ts`
  and `tests/api-integration/intake-tasks.test.ts` are back to base (no diff).
  `apps/api/src/intake/schema.ts` defines
  `attachIntakeTaskBody = z.object(createTaskFields)` and
  `apps/api/src/intake/index.ts` uses it, so intake attach does not accept
  `parentTaskId`/`creationId`; `intake/index.ts` has no extra permission check.
- Semantic checks:
  - `create-task.ts` inserts the task (including `intakeRequestId`), assets,
    custom fields, exactly one `created` activity via one `createActivities`
    call, optional subtask relation, then `withinTransaction` (intake
    `task_linked` activity) inside the same transaction; all rollback together.
  - `ws/index.ts` keeps `PROJECT_READ_PERMISSIONS` /
    `PROJECT_LIST_READ_PERMISSIONS` batch authorization and fork broadcasts;
    upstream relation privacy/child indicator additions are coherent.
  - `database.ts` locks all tables with quoted identifiers inside a
    transaction and retries deadlocks; reset works in local integration tests.
- OpenAPI: `pnpm --filter @kaneo/api exec tsx scripts/export-openapi.ts /tmp/...`
  output is byte-identical (`cmp`) to `apps/docs/openapi.json`; diff vs HEAD
  contains only upstream task/subtask schema/description changes (no intake
  path changes). The `pnpm openapi:check` wrapper itself was not run locally
  because of the known tsc 7 EBUSY trap; direct generation proves the file is
  current.
- Markers: `grep -rn '<<<<<<<\|>>>>>>>' apps/api tests` -> 0 matches.
- Drizzle: `git diff --name-only HEAD -- apps/api/drizzle` and
  `git diff --name-only 227bb5a7e..upstream/main -- apps/api/drizzle` -> empty.
- No files deleted under `apps/api`, `tests`, `apps/docs/openapi.json`; no
  fork-owned path deleted.
- Reviewer runs on final tree:
  - `DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kaneo_test pnpm exec vp test run --config vitest.integration.config.ts ../../tests/api-integration/intake-tasks.test.ts ../../tests/api-integration/task-create-subtask.test.ts`
    -> 2 files / 15 tests pass (round 2).
  - `pnpm exec vp check apps/api/src/intake/index.ts apps/api/src/intake/schema.ts apps/api/src/task/schema.ts apps/api/src/task/controllers/create-task.ts`
    -> formatted, no lint warnings; round 2 `vp check apps/api/src/intake/index.ts tests/api-integration/intake-tasks.test.ts` -> pass.
  - OpenAPI round 2: regenerated with `tsx scripts/export-openapi.ts` -> byte-identical (`cmp`) to `apps/docs/openapi.json`;
    stale "same body as task creation" text absent from both.
  - Implementer evidence not re-run by reviewer: full API unit suite
    (267 files / 2177 tests), `pnpm install --frozen-lockfile`, full 4-shard
    integration (CI per FR-13/AC-08).

## Checklist

| Check | Result |
|---|---|
| Correctness | Pass: semantic merges correct; one activity `created`; transaction rollback; intake simple; relation/creationId conflict behavior matches upstream. |
| Security | Pass: fork WebSocket batch auth preserved; upstream relation privacy added; no SQL injection (quoted table identifiers); no secrets/tokens touched; no permission regression. |
| Performance | Pass: `subtaskParents` batched query; reset DELETE faster than TRUNCATE with retry; no new N+1 found in P3 diff. |
| Maintainability | Pass: P03-1 resolved (intake route description updated, OpenAPI regenerated). Schema split is small and commented. |
| Duplication | Pass: `createTaskFields` shared instead of duplicating body fields. |
| Architecture compliance | Pass: thin routes, controllers own behavior; Zod/OpenAPI updated; no drizzle changes; no fork-owned deletion. |
| Test coverage | Pass: P03-2 resolved (intake attach ignores task-only subtask/retry fields test added); upstream tests cover subtask/date/import/ws/broadcast/sharding logic. |
| TDD compliance | Pass per report: prior combined RED then user scope change removed it; upstream behavior comes with upstream tests; local GREEN evidence present. |
| Requirement compliance | AC-04 pass; AC-05 satisfied for ordinary task/subtask/intake separately per clarified scope; AC-10 openapi current (CI wrapper caveat); AC-11 drizzle unchanged; AC-03 fork paths intact. AC-08/AC-12 CI shards pending. |
| Karpathy - surgical | Pass: only scope paths + 3 minimal fork integration files; no drive-by refactors; intake kept simple per user. |
| Karpathy - simplicity | Pass: no speculative abstractions/options; `attachIntakeTaskBody` is one line. |
| Karpathy - assumptions | Pass: user clarification recorded in `execution/p03.md`; implementation matches it. |
| Karpathy - verifiability | Pass: automated tests cover upstream behavior and intake link; Low gaps listed below. |
| Karpathy - test-first | Pass: P03-2 resolved with regression case in existing intake test. |

## Findings

### Critical / High / Medium

None.

### Low

- **P03-1 (resolved in round 2) - Intake attach OpenAPI description no longer matches its body schema**
  - File: `apps/api/src/intake/index.ts:265,275`; `apps/api/src/intake/schema.ts:8-9`.
  - Principle/check: AGENTS public-contract accuracy; Karpathy assumptions/surgical.
  - Problem: description said "same body as task creation", while attach uses
    `attachIntakeTaskBody = z.object(createTaskFields)` omitting
    `parentTaskId`/`creationId` (task creation accepts them). Zod strips
    unknown keys, so clients following the description could send
    subtask/retry fields and silently get an ordinary intake-linked task.
  - Resolution: description now reads "Create the task that fulfils an intake
    request and link it to the request. Only while the request is approved, in
    progress, or needs revision."; `apps/docs/openapi.json` regenerated and
    byte-identical to `tsx scripts/export-openapi.ts` output; stale text absent.
- **P03-2 (resolved in round 2) - No test pinned intake's exclusion of subtask/retry fields**
  - File: `apps/api/src/intake/schema.ts:8-9`; `tests/api-integration/intake-tasks.test.ts`.
  - Principle/check: test coverage / verifiability for the deliberate fork
    schema boundary after upstream widened `createTaskBody`.
  - Problem: existing intake tests only sent base fields; reusing
    `createTaskBody` later would re-enable subtasks on intake with no failing
    test.
  - Resolution: added "ignores task-only subtask fields when attaching"
    (`attach` helper accepts extra fields; posts `parentTaskId` + `creationId`;
    asserts 200, `body.id !== creationId`, `taskRelationTable` empty). Reviewer
    reran both integration files -> 2 files / 15 tests pass; scoped `vp check`
    pass.

## Out of scope / environment caveats (not P3 findings)

- Local `pnpm --filter @kaneo/api test` and `pnpm openapi:check:fix` wrappers
  fail with `execve ... EBUSY` in tsc 7 during workspace prebuild (known WSL
  machine trap); CI is the gate for those wrappers. OpenAPI content was
  independently verified via `tsx scripts/export-openapi.ts`.
- Full 4-shard integration (AC-08/AC-12) was not run locally per FR-13; leave
  to Fork CI.
- `docs/feature-development/sync-upstream-2026-12-25/state.json` is a phase
  artifact shown by OCR preview; not a P3 source finding.
- `apps/api/package.json` is in the upstream P3 path list but unchanged from
  base (P2 already carried better-auth 1.7.30); its only fork addition is
  `@kaneo/christmas`.

## Conclusion (round 2)

No Critical, High or Medium findings, and both Low findings (P03-1 stale intake
attach OpenAPI description, P03-2 missing intake boundary test) are resolved and
verified. From the reviewer side P3 is ready for user review, with CI shards
still required for AC-08/AC-12.
