# P2 independent code review

Mode: Open Code Review delegation. The rule set came from `ocr delegate rule
--format json` (TypeScript/React group), the findings are in `p02-ocr.json`.

Files covered: every file changed by P2 (12 files, the two test files included).

## Findings

| # | Severity | File / line | Finding | Status |
|---|---|---|---|---|
| 1 | Low | `project-table-toolbar.tsx:47` | The filter chip text used the display name but its remove button still announced the machine key (`Remove filter CONTRACT_NUMBER`), so a screen reader read two different names for one filter. | Resolved: the name-only `fieldName` helper became `fieldLabel`, which renders `fieldDisplayName(field)` and falls back to the id. |

No Critical, High or Medium findings.

## Checklist result

- Typos, dead code, comments, `var`/`==`/`any`, nested ternaries: clean.
- React: the formula editor still declares `selectField` as a render helper (not a component) and the new `current` lookup stays inside it; hooks, effects and state placement untouched.
- Security: CSV headers still pass `guardCell` and `csvCell`, label text included; no `innerHTML`, `eval` or secret in the diff.
- Correctness: label is display-only. Column order, widths, visibility, filters, sorts and preferences stay keyed by `field.id`; the API, MCP and table query still read `name`. Two fields with the same label export as `label (name)`, a `label = null` field still exports and renders its key.

## Verification after the fix

- `pnpm --filter @kaneo/web exec vp test run ... src/components/project-table src/components/settings/project-general src/components/settings/project-fields` — 15 files, 64 passed.
- `pnpm --filter @kaneo/api exec vp test run ... csv.test.ts definition-rules.test.ts` — 18 passed.
- `pnpm exec vp check` on the changed files — format and lint clean.

Verdict: ready for the owner's diff review.
