# P4 Review - Web surface

Independent read-only reviewer for feature `sync-upstream-2026-12-25`, base
`af25aefa55e0d919958128068c00bd17e3715d12` (P3 commit), scope `apps/web/**`.
Only the two review artifacts were written; no source file was edited, staged,
committed or auto-fixed. Baseline dirty worktree files under
`docs/feature-development/sync-upstream-2026-12-25/` (`approvals.md`,
`feature-progress.md`, `state.json`, untracked `execution/p04-*.md`) were ignored.

## Tool availability

- `karpathy-guidelines` lens applied via `/home/hoalt/.opencode/skills/tactus/rules/karpathy-usage.md`.
- Ponytail `/ponytail-review uncommitted` slash command is not available in this
  harness; the ponytail review rules were applied manually to the P4 diff.
- Direct OCR review:
  `ocr review --format json --output docs/feature-development/sync-upstream-2026-12-25/review/p04-ocr.json`
  failed with `resolve LLM endpoint: no valid LLM endpoint configured` (no
  `OCR_LLM_*`/`ANTHROPIC_*`/`~/.opencodereview/config.json`). OCR also warned
  git 2.34.1 is older than the required 2.41.0. No LLM keys were probed.
- Delegation mode used per repo AGENTS:
  - `ocr delegate preview --format json --exclude 'docs/feature-development,AGENTS.md,REPO_MAP.md'`
    -> 215 files (144 reviewable, 71 excluded).
  - `ocr delegate rule --format json <210 P4 paths>` -> 2 rule groups
    (default checklist for `apps/web/nginx.main.conf`, default checklist for
    all TS/TSX/JS files).
  Findings/status are recorded in `review/p04-ocr.json`.

## Verification of the final tree

- Upstream coverage (`227bb5a7e..upstream/main`, 211 changed `apps/web` paths:
  172 modified, 37 added, 2 deleted):
  - 210 paths are present with content byte-identical to `upstream/main`.
  - The only missing path is `apps/web/package.json`, already equal to
    `upstream/main` since P2 (`better-auth` 1.7.30 etc.); no web dependency drift.
  - No local-only path outside the upstream set.
- Both sides modified since merge-base `227bb5a7e`: exactly 6 paths
  (`package.json` + 5 semantic merges). No fork change was overwritten.
- Semantic merges verified against upstream and fork base:
  - `apps/web/src/hooks/use-user-websocket.ts`: keeps fork
    `projectFieldKeys` invalidations for `PROJECT_FIELD_DEFINITIONS_CHANGED` /
    `PROJECT_FIELD_VALUES_CHANGED` and `WORKSPACE_PROJECTS_CHANGED`, adds
    upstream `refreshParentIndicators(queryClient, workspaceId)` in
    `PROJECT_ACCESS_CHANGED` (local vs upstream diff is only the fork additions).
  - `apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx`: keeps fork
    `WORKSPACE_PROJECTS_CHANGED` and `resetQueries` tests, adds upstream
    `refresh-parent-indicators` mock, new `PROJECT_FIELD*` invalidation test and
    `refreshParentIndicators(client, "workspace")` assertion.
  - `apps/web/src/hooks/use-custom-field-filters.test.tsx`: upstream version
    (`gcTime: Infinity`, cleanup, rapid-edits test, new hook signature) plus the
    fork RTL cleanup comment retained above `afterEach`. Hook
    `useSetCustomFieldValue(taskId, projectId)` matches the test calls.
  - `apps/web/src/components/custom-fields/text-field-editor.tsx`: keeps fork
    `EditableFieldDefinition` and adds upstream `isComposing(event.nativeEvent)`
    guard; `@/lib/is-composing` exists.
  - `apps/web/src/fetchers/workspace-user/get-project-members.ts`: keeps fork
    `assignable: "true"` query and adds upstream `requireRecordList(...)`; API
    `getWorkspaceMembers` returns rows with string `id` (and filters guests for
    `assignable=true`), so validation matches the response.
- Fork-owned UI preserved:
  - No files under `apps/web/src/components/{intake,dashboard,project-fields}`
    or palette files (`store/color-palette.ts`, preferences palette, account
    palette swatch, `lib/color`) changed vs base.
  - `components/custom-fields/**` changes are only the 4 upstream paths with the
    one intentional merge above.
  - Only two deletions, both upstream deletions
    (`backlog-list-view/get-backlog-destination.ts` and
    `shared/modals/initial-task-column.ts`); imports now resolve to
    `@/lib/initial-task-column` whose `getInitialTaskColumn` is present.
- `routeTree.gen.ts` unchanged (`git diff` empty), no route files added/removed
  by upstream (only route component/test edits), no conflict markers anywhere
  under `apps/web`.
- Subtask/comment realtime path: upstream `parentIndicatorOnly` handling in
  `project-message-handler.ts` plus `refreshParentIndicators` is present; the
  upstream `use-project-websocket-cache` / relations / `use-get-tasks` tests pass
  (see below). Note: upstream itself calls `refreshParentIndicators` from
  `PROJECT_ACCESS_CHANGED` only; subtask/comment events update parent indicators
  through `parentIndicatorOnly` reads.

## Reviewer runs (scoped, read-only)

- `cd apps/web && pnpm exec vp test run --config vitest.config.ts src/hooks/use-user-websocket-lifecycle.test.tsx src/hooks/use-custom-field-filters.test.tsx src/lib/refresh-parent-indicators.test.ts src/fetchers/list-responses.test.ts`
  -> 4 files / 82 tests pass (stderr: one React `act(...)` warning from the new
  upstream rapid-edits test, see P04-1).
- `cd apps/web && pnpm exec vp test run --config vitest.config.ts src/hooks/use-project-websocket-cache.test.tsx src/hooks/use-project-websocket-relations.test.tsx src/hooks/queries/task/use-get-tasks.test.tsx`
  -> 3 files / 75 tests pass (existing `useRouter` warnings only).
- `xargs -d '\n' -a /tmp/opencode/p4-paths.txt pnpm exec vp check`
  -> 207 files formatted, no lint warnings.
- Implementer's RED evidence (`refreshParentIndicators` 0 calls before merge)
  is present in `execution/p04.md`; reviewer did not re-run the pre-merge RED.

## Checklist

| Check | Result |
|---|---|
| Correctness | Pass: all 210 upstream paths applied faithfully; 5 semantic merges keep both sides; deletions replaced by the new lib; route tree and get-project-members response validation consistent. |
| Security | Pass: upstream nginx log scrubbing strips query tokens and Referer; requireRecordList hardens list responses; no secrets/permissions changed in web; no XSS/new HTML injection seen in diff. |
| Performance | Pass: upstream react-compiler worker pool and vmForks test pool are adopted; parent-indicator refresh batches and avoids full board reloads; no new N+1 introduced by P4 merges. |
| Maintainability | Pass (one Low): merges are minimal and match surrounding style; P04-1 is a stderr act warning from an adopted upstream test. |
| Duplication | Pass: no duplicate helpers; `requireRecordList` reused; deleted files replaced by the shared `lib/initial-task-column.ts`. |
| Architecture compliance | Pass: all changes within `apps/web/**`; typed fetchers/hooks/query invalidation follow existing patterns; routeTree untouched as generator output. |
| Test coverage | Pass: upstream tests included for new/changed behavior; fork behavior pinned in lifecycle and custom-field filter tests; 157 tests pass locally across the 7 scoped files. |
| TDD compliance | Pass: lifecycle test failed on baseline (RED, 1 fail / 29 pass) before the `refreshParentIndicators` merge and passes after (GREEN); remaining web changes carry upstream tests and are validated by scoped runs. |
| Requirement compliance | AC-03 pass (no fork-owned file deleted/overwritten; fork dirs/palette intact); AC-06 pass (`PROJECT_FIELD*` invalidates `projectFieldKeys`; `PROJECT_ACCESS_CHANGED` calls `refreshParentIndicators`; subtask parent indicator tests pass); AC-10 pass for P4 (`routeTree.gen.ts` unchanged, no markers); AC-13 remains a CI job check for mobile (untouched by P4). |
| Karpathy - surgical | Pass: every changed hunk traces to upstream sync or one of the 5 documented merges; no drive-by refactor/format/revert of fork code; only upstream deletions. |
| Karpathy - simplicity | Pass: merges add no abstraction, options or speculative code; changes are the minimum to retain both sides. |
| Karpathy - assumptions | Pass: no silent interpretation; `execution/p04.md` records all 5 merge decisions and matches the diff. |
| Karpathy - verifiability | Pass with Low note: AC-03/AC-06/AC-10 have automated or tree-level proof; AC-13 explicitly left to CI; P04-1 is noise only. |
| Karpathy - test-first | Pass: RED->GREEN evidence for the semantic websocket merge; upstream test suite carried for other web behavior. |

## Findings

### Critical / High / Medium

None.

### Low

- **P04-1 (open, non-blocking) - New upstream rapid-edits test logs React `act(...)` warning**
  - File: `apps/web/src/hooks/use-custom-field-filters.test.tsx:205-233`.
  - Principle/check: maintainability / test hygiene.
  - Problem: running the test prints
    `The current testing environment is not configured to support act(...)` to
    stderr. The test passes (20/20 in the file, 82/82 in the scoped run); it is
    upstream-origin and does not fail CI or change runtime behavior.
  - Resolution requested: none required for phase acceptance; optionally set
    `IS_REACT_ACT_ENVIRONMENT` in `apps/web/src/test/setup.ts` later if warning
    noise becomes a problem.

## Out of scope / baseline notes

- `docs/feature-development/sync-upstream-2026-12-25/{approvals.md,feature-progress.md,state.json,execution/p04-brief.md,execution/p04.md}`
  are workflow bookkeeping dirt; ignored as baseline.
- Full `apps/web` test suite, web typecheck and production build were not run
  locally per FR-13 (heavy, WSL resource limits); leave to Fork CI (`check` job).
- OCR direct review unavailable (no LLM endpoint configured) and git 2.34.1 is
  below OCR's 2.41 minimum; delegation mode was used instead.

## Conclusion

No Critical, High or Medium findings. The only finding is the optional Low
P04-1 (stderr act warning in an adopted upstream test). P4 is ready for the
user's review, with full web suite/typecheck/build still required from Fork CI.
