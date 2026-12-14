# Final Acceptance Report: field-display-label

Prepared 2026-12-14. Base `main` @ `b363478`, branch `feat/field-display-label`, PR #42.

## Phase summary

| Phase | Status | Commit |
|---|---|---|
| P1 Label column, API contract and settings UI | APPROVED | `4f412fe5193d0773af00de287d19227fd941a1a3` |
| P2 Display name in task/table readers and CSV | APPROVED | `a710da3021465068c98a9715230d5b8acc3ceccf` |

Supporting commits: `88b90c6b3` (authorization block), `db4414b44` and `29c22f968` (formatting of `wf`-generated `state.json`).

## Overall testing

| Type | Result | Notes |
|---|---|---|
| Integration | Pass | Fork CI run [49222244096](https://github.com/lthoa1807/kaneo/actions/runs/49222244096), API integration shards 1-4 (Postgres), includes create/PATCH label, usage `dependentFormulas[].label` and the CSV export route |
| Regression | Pass | Same run: web unit tests, `typecheck`, `build`, `lint`, `i18n:check`, `openapi:check` |
| End-to-End | Not run | No browser flow was automated for this feature; the dialog auto-fill, table header, cell and settings row behaviour are covered by component tests |
| Security | Pass (review) | Label is only rendered as text (React escapes), CSV header keeps `guardCell`/`csvCell` so a formula-looking label is prefixed with `'`, input is trimmed and capped at 80 chars, PATCH cannot clear by omission |

Local focused runs during the phases: API `definition-rules` + `csv` 18 tests, web settings dialog/form/key 11 tests, web project-table + project-general + project-fields 64 tests, `vp check` clean on every changed file.

## Acceptance Criteria

| ID | Result | Evidence |
|---|---|---|
| AC-01 | Pass | `apps/api/drizzle/0081_slippery_gravity.sql` adds one nullable `label` column; snapshot/journal regenerated; integration tests run against a freshly migrated database |
| AC-02 | Pass | `definition-rules.ts` normalizes (trim, empty → `null`, cap 80 → 400) and `update` keeps the stored label when `label` is absent; unit + integration tests cover create, update, clear and over-cap |
| AC-03 | Pass | Fork CI `Lint, typecheck, build` job runs `openapi:check`; `apps/docs/openapi.json` regenerated with `label` on the definition, both request bodies and the usage dependent-formula schema |
| AC-04 | Pass | `project-field-dialog.test.tsx`: typing `Số hợp đồng` fills `SO_HOP_DONG`, a manual key edit wins, create requires the display name, edit keeps `CONTRACT_NUMBER`; `field-key.test.ts` covers the derivation rules |
| AC-05 | Pass | `project-field-row.tsx` shows `fieldDisplayName(field)` as title and the key as secondary mono text only when a label exists |
| AC-06 | Pass | Settings screen, projects table header/menu/filter/sort/chip/cell `aria`, project settings values and the delete dialog all render `label ?? name`; the label-less case is asserted in `project-fields-table.test.tsx` and `project-field-cell.test.tsx` |
| AC-07 | Pass | Fork CI `i18n:check` passes; no new hardcoded string (display names come from data, new keys exist in `en-US` and all 20 locales) |
| AC-08 | Pass | Focused tests listed above, plus the CI web unit tests |
| AC-09 | Pass | `csv.test.ts`: label header, duplicate label → `label (name)`, label-less → `name`, spreadsheet-formula label still guarded |
| AC-10 | Pass | `GET /api/project-field/{id}/usage` returns `label` (asserted in `project-field-definitions.test.ts:680`); `project-field-delete-dialog.tsx` renders `fieldDisplayName(formula)` in the dependent list |
| AC-11 | Pass | No file under `apps/web/src/components/task/**` or the task-level `custom_field_definition` path was modified |

## Documentation

- `apps/docs/openapi.json` regenerated and committed (public API contract).
- Migration `0081` is additive and nullable; existing installations need no backfill and keep showing keys until a manager sets a label.
- No README or guide change was planned; the settings dialog is the place where the label is explained.

## Git history

- Each phase has one feature commit; the two `chore(feature-state)` commits only reformat `wf`-managed `state.json`/`feature-progress.md` (2-space vs tab) so the feature commit stays free of that churn.
- Files outside the phase scope that ride along, all one-line fixtures needed to keep the build green after the response type changed:
  - `tests/api-integration/project-field-definitions.test.ts` (`label: null` in a `toEqual`, edited by the owner) — inside the P1 commit.
  - `apps/api/src/project-field/controllers/export-project-field-table.test.ts`, `apps/api/src/project-field/csv.test.ts`, `apps/web/src/components/project-table/project-fields-table.test.tsx`, `project-table-preferences.test.ts`, `project-table-search.test.ts`, `apps/web/src/components/settings/project-general/project-field-value-row.test.tsx`, `project-field-values-section.test.tsx`, `hooks/.../use-set-project-field-value.test.tsx` — `label: null` / `label` fixtures, spread across P1 and P2.

## Outstanding issues and risks

- The label is not unique. Two fields may share one, so the settings list can show the same title twice; only the CSV disambiguates (`label (name)`). The spec allows this.
- Mobile and MCP keep showing `name` (out of scope); the task-level custom fields have no label at all (also out of scope).
- `typecheck`, `build` and the integration suite are verified only through CI on this machine (WSL `tsc` fails with `execve EBUSY`).
- No automated end-to-end run; a quick manual check in the dev app of creating a field with a display name would close that gap if wanted.

## Recommendation

Ready for acceptance. Both phases are committed, Fork CI is green, and every acceptance criterion has evidence.
