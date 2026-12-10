# P1 Code Review (OCR delegate mode — full procedure)

Diff: `projects.tsx` (+31/-1), `projects.test.tsx` (+124/-4). Procedure: `ocr delegate preview` → `ocr delegate rule` (7 rule groups resolved) → full-file reads (`projects.tsx`, `projects.test.tsx`, `sortable-project-row.tsx`, `use-get-projects.ts`, `project-fields-table-row.tsx`) → tests. Native OCR mode not used; no third-party provider contacted. Reviewer is also the author — self-review bias acknowledged.

## Blocker / High

None.

## Medium

**M1 — (found in round 1, fixed) duplicated "Include archived" control on Fields view.**
The header toggle initially rendered for both views while the Fields table toolbar already binds the same URL param. Fix: `view === "overview"` guard on the header label. Tests rerun green. No further action.

## Proven (test or read code)

- `projects.tsx:96` — `includeArchived: Boolean(search.includeArchived)`; `validateSearch` already normalizes `"true"` → `true`, so the state is URL-persisted and shareable.
- `projects.tsx:229-239` — toggle guarded to Overview; Fields view keeps its single toolbar checkbox; no state duplication.
- Reorder guard `projects.tsx:428` — sound end-to-end: `SortableProjectRow` maps `canReorder` to `useSortable({ disabled: !canReorder })` and drops drag listeners (sortable-project-row.tsx:17, 39). Covered by two tests asserting `canReorder` true/false.
- Badge `projects.tsx:433-437` — mirrors `project-fields-table-row.tsx:88`; archived rows carry `statistics` (same list endpoint the Fields table renders today), so rows are not silently dropped by the `!project.statistics` guard.
- Sidebar isolation: toggle writes a distinct query key (`["projects", workspaceId, "including-archived"]`); the sidebar's `["projects", workspaceId]` cache is untouched.
- i18n: zero new keys; `node scripts/i18n/check.mjs` green (all locales in sync).
- Hygiene: no `any`, no `==`, no innerHTML/eval, no hardcoded URLs; hooks called unconditionally at top level.

## What I ran / what I skipped

- Ran: focused route test file (10/10), `vp check` on both touched files (clean), `i18n:check`, `ocr delegate preview/rule`.
- Skipped: local `tsc --noEmit -p tsconfig.app.json` for `apps/web` — documented ~4.6 GB RSS trap on this 9.7 GB WSL box (repo AGENTS.md); the typecheck gate runs in Fork CI, which was green for the PR #34 base and will gate this branch on push.

## Conclusion

No outstanding findings. Ready for the user's round-1 review decision (phase is `REVIEW_REQUIRED`).
