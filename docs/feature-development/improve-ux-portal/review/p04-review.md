# Phase Review: P4 - Heading, finished filter, staff queue

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate preview` listed the intake API, the intake web components, the fetcher
and query hook, the 22 locale files and the API integration test; `ocr delegate rule`
emitted the default checklist plus the TS/TSX group. `*.test.ts(x)` files are filtered
by the tool and were read by hand. Machine-readable findings:
`review/p04-ocr.json` (5 resolved/accepted, 2 open, 1 nit). Browser evidence:
`review/p04-browser.md`.

The first pass found one live issue before the gate: the search term went into the
`ILIKE` pattern raw, so a lone `%` returned every request. It now uses the existing
`escapeLikePattern` (`apps/api/src/search/like-pattern.ts`), the helper global search
and the admin workspace list already use, and the integration test asserts `q=%25`
returns no rows. The `%` was not a security hole (the value is parameterised), only a
correctness one.

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P4-F1 | Medium | `list-intake-requests.ts` | Search term interpolated into `ILIKE`, so `%`/`_` widened the match | resolved - `escapeLikePattern`, asserted by the integration test |
| P4-F2 | Low | `list-intake-requests.ts` | New INNER JOIN on the creator could drop rows if the user were optional | resolved - the column is `notNull` + `onDelete: restrict`; one comment states it |
| P4-F3 | Low | `list-intake-requests.ts` | `q` narrows items/`total` but not the group counts | accepted - the summary is the scope overview and the selected filter; a search must not make the percentages jump (documented in the schema description) |
| P4-F4 | Low | `staff-queue-toolbar.tsx` | No explicit clear button; the shared `Input` hides the webkit cancel control | accepted - matches the prototype's bare input; `Escape` still clears `type=search`. Use the shared `SearchField` when the toolbar grows |
| P4-F5 | Low | `get-intake-request.ts` | Detail adds one lookup for the creator's name instead of joining | accepted - one indexed lookup on a single-request screen, same style as the project lookup |
| P4-F6 | Low | `staff-request-detail.tsx` | `FINISHED_TASK_STATUSES` still repeats the done/archived rule (P3 R2-9) | open - not on a P4 path; the queue prints the API's counts. Extract when a web surface computes the rule itself |
| P4-F7 | Low | `intake-status.ts` | `isTerminalStatus` still has no caller (P3 R2-5) | open - pre-existing; finished is an API concept (`group=finished`). Delete in the next status-vocabulary cleanup |
| P4-F8 | Nit | `intake-summary.tsx` | The finished row ignores its percentage cell | accepted - one row component, same accessible name; the percent cell is absent by design |

## Checklist notes

- **Correctness:** `finished` is added in one place per layer: `INTAKE_GROUP_VALUES`,
  `groupStatuses` (`confirmed` + `rejected`), the conditional count, and the web mirror.
  The list and the counts share `scopeWhere`, so they cannot drift. The group filter
  resets to page 1, and a project change clears the same way. The finished row prints
  `Completed`/`Declined` through the existing status badge, so no open-group label can
  appear on a finished row.
- **Security:** no permission change. Guest scope still filters on `createdById = caller`
  and the new `q`/`finished` parameters only narrow that scope. `createdByName` is the
  creator's own display name, which the guest already has for the request; the guest
  response keeps no other member data. The search value is parameterised and bounded
  (200 characters), and LIKE metacharacters are escaped.
- **Performance:** one list query + one aggregate over the same scope, unchanged; the
  join is on the primary key. Search has no index for `ILIKE`, but a project queue is
  tens of rows; pagination stays 20. Nothing is fetched per row (the requester comes
  from the join, not the member list).
- **Maintainability:** the two group mirrors (API/web) are tested against each other by
  the same `finished` membership test. The toolbar is its own component; the queue page
  is state (search debounce, group, project, page) + the shared row component. The
  keys `intake:staff.truncated` and `intake:staff.group.closed` are deleted from all 22
  locales instead of left as dead copy.
- **Test coverage:** 13 web files / 97 tests (7 new in `staff-intake-page.test.tsx`,
  including the debounce, group reset, no-match, pagination and project narrowing) and
  13 API integration tests (finished counts in guest and manager scope, `group=finished`
  ordering, title/requester/email search, literal `%`, narrowed `total`). Browser pass
  covers the visual states; the 100-row case is a geometry check, not a fixture.

## Scope deviations

- Tags: the user dropped the tag column/search in chat ("Bỏ Tags khỏi P4"), so the queue
  is Request · Project · Updated · Status; assignee arrives in P5.
- `i18n/*.json`: the plan gives P4 `i18n/en-US.json` only. The user approved adding the
  21 generated locales ("Thêm 21 file locale vào P4") so `i18n:check` stays green; each
  new key carries the English copy until a translation pass.
- `tests/api-integration/intake-list-and-detail.test.ts`: not in the declared scope, but
  P4's Test Requirements demand the API integration test for `group=finished` and the
  finished count; treated as plan-authorized.
- `openapi:check:fix` exits with `tsc execve EBUSY` on this WSL box. The committed
  `apps/docs/openapi.json` was regenerated by running `scripts/export-openapi.ts` with
  `tsx` directly (package `dist/` exists for the workspace imports). The diff contains
  only intake entries (44 changed lines). Fork CI re-runs the real check.
