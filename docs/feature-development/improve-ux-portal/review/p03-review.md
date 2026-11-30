# Phase Review: P3 - Staff context and lifecycle actions

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate preview` listed 21 reviewable files (16 of them the generated `i18n/*.json`);
`ocr delegate rule` emitted the default checklist plus the TS/TSX group for the five
source files (`*.test.ts` files are filtered by the tool and were read by hand).
Machine-readable findings: `review/p03-ocr.json` (3 resolved, 4 open).

The first pass found one nested ternary in the activity actor (`guest ? … : team ? … : …`)
and an inaccurate prop comment; both were fixed before the gate.

Round 2 (ponytail review + delegated OCR checklist over the same diff, asked for in the
gate annotation) is in `review/p03-findings-round2.md`: 10 findings, none a live defect;
the three worth acting on are R2-1 (requester fallback order), R2-2 (`requesterId` null
guard) and R2-4 (unreachable `confirmed` branch). No code was changed while the gate is
open.

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P3-F1 | Medium | `staff-request-detail.tsx` | The requester name comes from the workspace member list (`useGetActiveWorkspaceUsers`), an extra payload on every detail view, and a deleted user leaves the row out | resolved — accepted for P3; the hook is already cached for list rows, and P4 should add `createdByName` to the detail/list response (the queue needs the requester anyway) |
| P3-F2 | Medium | `list-intake-activity.ts` | The dedupe is on the read path, so the database keeps both rows a confirm writes; a future consumer that reads the table directly would see the pair | resolved — deliberate: the write controller is outside P3 scope and this endpoint is the only reader of `intake_activity` (checked). AC-18 is about what the trail shows |
| P3-F3 | Low | `intake-activity-list.tsx` | `intake:staff.guest` ("Guest") is a badge label reused as a mid-sentence actor | resolved — the same word reads correctly in both places ("Guest sent feedback: …") and the branch is commented |
| P3-F4 | Low | `staff-request-detail.tsx` | `FINISHED_TASK_STATUSES` repeats the `done`/`archived` rule `get-intake-request.ts` counts with; the two can drift | open — accepted, the comment names the source; P4 can move the rule to one shared helper when the queue renders counts |
| P3-F5 | Low | `intake-request-detail.tsx` | `requester` and `showProgress` grow the shared guest/staff detail prop surface | open — accepted: both express staff-only behaviour (guests never see a requester and keep the header bar) and the guest component passes neither |
| P3-F6 | Low | staff activity copy | Staff delivery rows read "Team delivered this request **for your review**", guest-facing wording | open — needs two copy variants; no AC asks for it, recorded for a copy pass |
| P3-F7 | Low | new tests | Assertions lean on i18n keys and on the mocked member/column hooks | open — accepted; the browser pass is the visual proof |

## Checklist notes

- **Correctness:** `actionsFor` is one table, so the two actor classes cannot drift from
  each other; the API stays the guard, and `no button can 409 by itself` is asserted for all
  16 status/actor pairs. The confirm dedupe relies on the transition controller writing both
  rows in one transaction (verified in the dev database).
- **Security:** no data or permission change. The requester name is member-list data the
  staff role can already read; guests receive neither the prop nor the API field, so the
  guest response is unchanged (asserted).
- **Performance:** no new request for guests; staff add one cached member query and one
  cached columns query. The activity list adds a linear filter, the per-task badge a linear
  `find` over a handful of columns.
- **Maintainability:** the phase removes 33 lines of a second transition mirror and adds a
  23-line table plus its test; the client-side confirm hack is gone.
- **Test coverage:** 95 tests (22 new) cover the mirror, the labels, the requester row, the
  waiting notice and the linked-task state. The viewer notice is covered by a test because
  the dev data has no viewer account.
