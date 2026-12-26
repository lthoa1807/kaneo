# P2 Review - Packages, plugins, scripts, mobile, docs, site + lockfile

Reviewer subagent (read-only), base `9764848be0cc67edc4f0f299f92e1262f35cce83`,
scope P2 paths. Ponytail slash command `/ponytail-review uncommitted` is not
available in this harness; the `ponytail-review` skill was loaded and the diff
reviewed manually. OCR delegation was run (no LLM keys probed):
`ocr delegate preview --format json --exclude 'docs/feature-development,AGENTS.md,REPO_MAP.md'`,
then `ocr delegate rule --format json <P2 changed/untracked paths>`; rules were
applied by the host agent and recorded in `review/p02-ocr.json`.

## Round 2 (independent reviewer, fresh context)

Only the P02-1 fix changed since round 1: `packages/mcp/src/tools/pagination.test.ts`
was added. `scripts/security/plugin-publish-workflow.test.mjs` is restored to
base per BR-04 (no diff, `node --test` 3 pass).

Round 2 verification:

- `packages/mcp/src/tools/pagination.test.ts` reviewed: covers page < totalPages
  (promoted `totalPages`/`hasMorePages`/`nextPage`, preserved `pagination` and
  `data`, top-level key order), last page (`hasMorePages: false`,
  `nextPage: null`), and missing/invalid pagination returning the payload
  unchanged (array, missing key, `null`, non-positive/zero `page`/`totalPages`,
  string `page`).
- `cd packages/mcp && pnpm exec vp test run` -> 10 files / 64 tests passed.
- `pnpm exec vp check packages/mcp/src/tools/pagination.test.ts packages/mcp/src/tools/pagination.ts`
  -> formatted, no warnings/lint errors.
- `ocr delegate preview --format json` -> 60 files (37 reviewable, 23 excluded);
  `ocr delegate rule --format json` -> default system checklist; no new
  Critical/High issue surfaced by the new test.
- No other source diff appeared after round 1; `packages/mcp/dist` is still the
  ignored stale build output (Low P02-3 remains, local artifact only).

## Verification run by reviewer (round 1)

- Upstream coverage check (227bb5a7e..f1dd9c3cd, 53 P2-scope paths): all 53
  applied and byte-identical to `upstream/main` except:
  - `apps/api/package.json`: intentional fork `@kaneo/christmas: workspace:*`.
  - `pnpm-lock.yaml`: intentional fork `plugins/christmas` importer and link.
  - `scripts/ci/pr-change-classification.{mjs,test.mjs}`: deleted per upstream.
- Lockfile package-key comparison: no unexpected additions vs upstream; only
  the `plugins/christmas` workspace entry differs; `patches/better-auth@1.7.30.patch`
  exists and `pnpm-workspace.yaml` matches upstream exactly.
- `node --test scripts/ci/{ci-gate,require-ci,runtime-neutral-changes}.test.mjs scripts/release/release-targets.test.mjs scripts/security/release-source.test.mjs`
  -> 25 pass / 0 fail.
- `pnpm --filter @kaneo/mcp test` -> 61 pass (9 files) in round 1; now 64 pass
  (10 files) after P02-1 fix.
- Fork-owned paths `plugins/christmas/**`, `scripts/stack/**`,
  `docs/feature-development/**` are untouched; effects files in
  `packages/plugin-loader`, `packages/plugin-sdk`, `packages/permissions` are
  untouched and preserved.
- `scripts/security/plugin-publish-workflow.test.mjs` was restored to base per
  BR-04; verified 3 pass in round 2.

## Checklist

| Check | Result |
|---|---|
| Scope (AC-02) | Pass: 53 upstream P2 paths applied; only intended fork diffs in `apps/api/package.json` and `pnpm-lock.yaml`. |
| Fork files (AC-03) | Pass: no fork-owned files deleted or modified. |
| Dependencies (AC-07) | Pass per diff and `pnpm-lock.yaml` inspection; report records `pnpm install --frozen-lockfile` exit 0 (not rerun here). Overrides/versions match upstream merge only. |
| Correctness | Pass in reviewed code: CLI field/import fixes, mobile sheet/date/task-status fixes, scripts/ci/release/security changes match upstream and existing tests pass. |
| Security | Pass: release-source verification kept; no new secrets; docs warn about log secrets; web-access-log test is wired into CI `release-controls` with `docker pull nginx:1.30.6-alpine`. |
| Performance | No P2-caused issue found. |
| Maintainability | Generally good; upstream files kept in sync. See Low P02-2/P02-3. |
| Duplication | No new duplication introduced by P2 beyond upstream merge. |
| Architecture compliance | Pass: scripts stay in scripts/, mobile helpers pure, MCP helper isolated. |
| Surgical (Karpathy) | Pass: every change maps to the upstream merge range; test added only for P02-1. |
| Simplicity (Karpathy) | Pass: `withTaskPagination` is small; upstream maintenance release scripts are merged per AC-02 but unused by fork workflows (Low). |
| Assumptions | Pass: fork christmas dependency and fork lockfile entries preserved; fork release policy not widened. |
| Verifiability / Test coverage | Pass (round 2): `withTaskPagination` branches covered by `pagination.test.ts`; other P2 changes have upstream/new tests. |
| TDD compliance | Pass: P2 is a merge/sync phase with RED/GREEN evidence; P02-1 regression test added and passing. |

## Findings

### High

- **P02-1 (resolved in round 2) - New MCP pagination helper has no automated test**
  - File: `packages/mcp/src/tools/pagination.ts:8-23` (wired at
    `packages/mcp/src/tools/register.ts:251-255`)
  - Resolution: `packages/mcp/src/tools/pagination.test.ts` covers next-page
    (`page < totalPages`), last page (`hasMorePages: false`, `nextPage: null`),
    and missing/invalid pagination returning the payload unchanged.
    `cd packages/mcp && pnpm exec vp test run` -> 10 files / 64 tests pass;
    scoped `vp check` passes.

### Low

- **P02-2 (no action; accepted by merge scope) - Maintenance-release scripts
  merged but unreachable from fork workflows**
  - Files: `scripts/release/publish-maintenance.mjs`, `scripts/release/release-branch.mjs`,
    `scripts/release/release-targets.mjs`, maintenance branches in
    `scripts/security/verify-release-source.mjs:34-62`,
    `scripts/ci/require-ci.mjs` and `scripts/ci/upgrade.sh:7-18`.
  - Principle/check: Karpathy simplicity/surgical; BR-04.
  - Problem: these upstream files/Rules support `maintenance/*` releases, which
    the fork explicitly does not adopt. They are merged because AC-02 covers the
    upstream paths, and fork workflows do not invoke the maintenance path; fork
    release still enforces dispatch from `main`. No runtime impact on fork.
  - Fix: none for P2 (keep upstream files for AC-02). Revisit if unused scripts
    become confusing.

- **P02-3 (unresolved, local/ignored artifact) - Stale `packages/mcp/dist`**
  - Files: `packages/mcp/dist/tools/register.js` (missing
    `packages/mcp/dist/tools/pagination.js`).
  - Principle/check: maintainability / report's own cleanup of stale ignored
    CLI `.js` artifacts.
  - Problem: ignored build output predates P2, so running local `pnpm --filter
    @kaneo/mcp start` (bin uses `dist`) shows the old `list_tasks` description
    and lacks pagination until a rebuild. Tests use `src` and pass. Verified
    still present in round 2.
  - Fix: `pnpm --filter @kaneo/mcp build` locally or ignore; not a source issue.

- **P02-4 (no action) - Dependency/lockfile merge matches upstream**
  - Verified: versions/overrides match upstream merge and lockfile keeps only
    intended fork `plugins/christmas` entry; better-auth patch target exists.

## Out of scope / pre-existing (not P2 findings)

- `packages/cli/src/commands/plugin/check.test.ts` 2 failures (fork christmas
  built-in vs upstream expectation); file unchanged from base.
- `pnpm --filter @kaneo/mobile typecheck` local `EBUSY` (known `tsc` 7 trap).
- `scripts/security/web-access-log.test.mjs` needs local `nginx:1.30.6-alpine`;
  CI `release-controls` pulls it.
- `jq` not in local test PATH for `scripts/security/workflows.test.mjs`.
- `docs/feature-development/**` changes in the working tree are phase artifacts.

## Conclusion (round 2)

No Critical findings and no open High/Medium findings. P02-1 is resolved and its
regression test passes (10 files / 64 tests). Remaining Low P02-2 is an accepted
merge artifact; Low P02-3 is a local ignored-build cleanup. Phase P2 is ready
for user review from the reviewer's side.
