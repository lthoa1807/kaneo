# Backlog for next round: sync-upstream-2026-12-25

Prepared on 2026-12-27 | Source: `review/final-acceptance-report.md`

## Pending findings
- [ ] **P04-1 (Low)** — React `act(...)` stderr warning in upstream rapid-edits test `apps/web/src/hooks/use-custom-field-filters.test.tsx:205-233`; test passes. Next action: optional cleanup via `IS_REACT_ACT_ENVIRONMENT` / waitFor wrapping.
- [ ] **P02-2 (Low)** — Upstream `scripts/release/*` maintenance-release scripts are unused by fork workflows per BR-04. Next action: remove/adapt if fork ever adopts maintenance release branches, otherwise keep documented.
- [ ] **P02-3 (Low)** — Local ignored `packages/mcp/dist` is stale (missing new `pagination.js`). Next action: rebuild before running local `start`/dist-based checks.
- [ ] **Pre-existing CLI test failure** — `pnpm --filter @kaneo/cli test` has 2 failures in `packages/cli/src/commands/plugin/check.test.ts` because fork adds built-in `christmas` but upstream test expects only `gantt`; file unchanged in sync. Next action: update test fixtures to include fork's built-in plugin (separate change request).

## Known limitations and risks
- **AC-11 command wording** — Spec literal `git diff 227bb5a7e..HEAD -- apps/api/drizzle` is non-empty because fork baseline `main` already carries migrations `0082–0085`; no sync migration was added (`main..HEAD` and upstream diff are empty). Impact: final report explains intent; revisit if audit needs a corrected AC command. Revisit when: before next sync's spec.
- **Fork CI scope** — `fork-ci.yml` runs `check` + 4 integration shards only; no docker/images/smoke job. Impact: deploy/image regressions are not covered by PR gate; verify after merge. Revisit when: image workflow changes or after merge.
- **Actions fork disablement** — GitHub previously disabled workflows at fork level (`422 Actions has been disabled...` despite `enabled=true`); owner re-enabled via Actions UI. Impact: CI can silently stop triggering. Revisit when: PR has no checks / dispatch returns 422.
- **PR #48 body stale** — GitHub PR body is still the P1-only summary. Impact: reviewers lack full sync context. Revisit when: before marking PR ready/merge.
- **UAT after merge** — BR-09 defers real E2E to user after merge; no E2E screenshots in final report. Impact: UI flows not proven end-to-end before merge. Revisit when: immediately after merge.
- **3 upstream paths kept at fork base** — `.github/workflows/release.yml`, `.github/workflows/helm-chart.yml`, `scripts/security/plugin-publish-workflow.test.mjs` kept fork policy per BR-04. Impact: fork won't get upstream maintenance-release workflow behavior. Revisit when: fork decides to adopt maintenance releases.

## Developer suggestions for the next round
- Update `packages/cli/src/commands/plugin/check.test.ts` expectations for fork built-in `christmas` so `pnpm --filter @kaneo/cli test` is green — why: removes pre-existing red test noise; first step: inspect expected plugin list and add fork entry.
- Paste `/tmp/opencode/sync-upstream-2026-12-25-pr.md` into PR #48 body — why: current body only reflects P1; first step: copy via GitHub UI and keep PR draft until G4 + post-merge checks.
- After merge, verify merge commit second parent `f1dd9c3cd` and run UAT checklist — why: satisfies AC-01 and BR-09; first step: `git log --format=%P -1 <merge-sha>` + run UAT flow.

## Start-of-round notes
- Branch/PR base: `sync/upstream-2026-12-25` → `main`; PR #48 draft; latest Fork CI run `52048092418` @ `891297a97` (plus PR run `52047526336`).
- Commands to rerun: `gh run list --workflow=fork-ci.yml --branch sync/upstream-2026-12-25 --limit 1`; `pnpm --filter @kaneo/plugin-sdk test`; `pnpm --filter @kaneo/christmas test`.
- Docs to update after merge: final acceptance post-merge verification note / UAT evidence; check `git log --format=%P -1` for lineage.
