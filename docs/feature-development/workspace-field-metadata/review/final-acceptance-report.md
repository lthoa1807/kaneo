# Final Acceptance Report: workspace-field-metadata

Date: 2026-12-14 | Branch: `feat/workspace-field-metadata` | PR: #41 (draft)

## Phase summary

| Phase | Status | Commit |
|---|---|---|
| P1 Description end to end | APPROVED | `2b51a41f22e72a8f900373f6d5cea8e506d302b0` |
| P2 Agent metadata: readOnly + revision | APPROVED | `d68dd72dd37d1894bcc50e60c2d0c030713f7eb0` |
| P2 follow-up (CI fix, user-approved) | committed | `c56577e89` |

## Overall testing

| Type | Result | Notes |
|---|---|---|
| Integration | pass | Fork CI run `49171596887`, API integration shards 1-4 (Postgres 18, migrations applied). `tests/api-integration/project-field-definitions.test.ts` 8/8 locally as well. |
| Regression (unit) | pass | Fork CI: `pnpm --filter @kaneo/web test`, `vp test run src/project-field` (36 tests) locally, `definition-rules.test.ts` + `revision.test.ts`. |
| End-to-end | not run manually | The change is workspace settings + read API; no browser flow requested. CI covers build + web unit tests; API behavior covered by integration tests. |
| Contract / lint | pass | Fork CI ran `pnpm lint`, `pnpm i18n:check`, `pnpm openapi:check`, `pnpm typecheck`, `pnpm build` in the `Lint, typecheck, build` job. |
| Security | no change | Authorization untouched: list still requires `workspace:read`; `readOnly` is client-facing metadata only, not enforcement. |

## Acceptance Criteria

| ID | Result | Evidence |
|---|---|---|
| AC-01 | pass | `apps/api/drizzle/0080_naive_lockheed.sql`: `ALTER TABLE "workspace_custom_field_definition" ADD COLUMN "description" text;` — additive, nullable, no backfill. Snapshot/journal regenerated; integration shards migrated a populated test DB. |
| AC-02 | pass | Integration test "normalizes and preserves optional descriptions": create with `"  hello  "` returns `"hello"`. |
| AC-03 | pass | Same test: PATCH sets, `null`/`""` clear to `null`, 501 chars → 400; PATCH without `description` preserves it. |
| AC-04 | pass | "marks formula fields as read only" (`true` only for formula), list keeps the bare-array body with `description` + `readOnly` per item. |
| AC-05 | pass | "caches the list by workspace revision": `ETag: "<workspaceId>:<maxUpdatedAtMs>-<count>"`, empty workspace `<workspaceId>:0-0`. |
| AC-06 | pass | Same test: repeat GET with `?revision=` and with `If-None-Match` → 304 + empty body + same ETag; query wins over header; mismatch/malformed → 200; create/update/delete change the revision. |
| AC-07 | pass | CI step `pnpm openapi:check` green; `apps/docs/openapi.json` diff adds `description`, `readOnly`, the `revision` query param, the `ETag` header and the `304` response. |
| AC-08 | pass | CI green on `pnpm --filter @kaneo/web test` and `pnpm i18n:check`; settings dialog has description textarea (helper, `maxLength=500`), row shows description or localized empty state; keys in all 22 locales. |
| AC-09 | pass | Fork CI `49171596887` success (Lint, typecheck, build + API integration 1-4). API `tsc --noEmit` clean locally; web typecheck is gated by CI per repo memory rules. |
| AC-10 | pass | No deployment-specific field names, options or conditions in the diff. |
| AC-11 | pass | `git diff --name-only origin/main...HEAD` touches no task-level custom field file, and `custom_field_definition` is unchanged; only the workspace definition table gains `description`. |

## Documentation

- Migration `0080_naive_lockheed.sql` + drizzle snapshot/journal committed.
- `apps/docs/openapi.json` regenerated from the routes (revision param, ETag header, 304).
- i18n: `descriptionLabel`, `descriptionPlaceholder`, `descriptionHint`, `descriptionEmpty` present in `en-US` and propagated to all locales.
- No README or configuration change needed: no new env var, no deploy step; the column is nullable so existing installs need no backfill.

## Git history

| Commit | Content |
|---|---|
| `2b51a41f2` | `feat(workspace-field-metadata): p1 description end to end` |
| `d68dd72dd` | `feat(workspace-field-metadata): p2 read only and revision` |
| `c56577e89` | `fix(workspace-field-metadata): pass empty list query` |

Files outside the phase scope: one, reported and approved by the user —
`apps/web/src/fetchers/project-field/get-project-fields.ts` (P2 follow-up). Adding the
`revision` query param made the typed client require a `query` key, so the existing list
fetcher no longer typechecked; the fix passes `query: {}`. It is a one-line compile fix,
not a behaviour change, and it was the only web typecheck error in run `49170145964`.

## Outstanding issues and risks

- Revision granularity is 1 ms (`<maxUpdatedAtMs>-<count>`): two writes inside the same millisecond with an unchanged count cannot be distinguished. Accepted in the spec (BR-06).
- Bulk setup changes the revision on every create, so an agent caching during initial setup will refetch. Accepted (BR-13).
- The web client does not consume the revision yet; the ETag is for agents. No UI regression, only unused capability.
- PR #41 is still a draft and unmerged; opening/merging is the user's decision.

## Recommendation

Ready for acceptance (G4). All acceptance criteria have evidence from green Fork CI run
`49171596887` or files in this diff.
