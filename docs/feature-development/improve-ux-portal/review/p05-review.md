# Phase Review: P5 - Assignee (UX-13)

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate preview` listed the intake API, the new migration and snapshot, the intake
web components, the fetcher and mutation, the 22 locale files and the API integration
test; `ocr delegate rule` emitted the default checklist plus the TS/TSX and JSON groups.
`*.test.ts(x)` files are filtered by the tool and were read by hand. Machine-readable
findings: `review/p05-ocr.json` (8 resolved/accepted, 1 open).

## Findings (round 1)

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P5-F1 | Medium | `assign-intake-request.ts` | Update and activity insert were not atomic | resolved - one transaction (`FOR UPDATE` lock in round 2) |
| P5-F2 | Low | `assign-intake-request.ts` | Concurrent assignment could record a stale `from` | resolved - activity uses the locked row |
| P5-F3 | Low | `assign-intake-request.ts` | Shared assignable helper also admits instance admins the picker cannot list | accepted - consistent with task assignment |
| P5-F4 | Low | `assign-intake-request.ts` | No `intake_request.updated` publish on assignment | accepted - no web subscriber exists for intake events |
| P5-F5 | Low | member removal | Scenario 12 expects removal from the workspace to clear the assignee; the FK only fires on user deletion | open - cleanup lives in `handle-member-removed`, outside P5 scope |
| P5-F6 | Nit | `assign-intake-request.ts` | Project-name lookup also runs on the no-op path | accepted - one indexed lookup, one return shape |

## Round 2 (user-requested changes)

The user requested changes on the delegate-mode review (`P5.review.1.changes`), scoped to
P5. Four findings were fixed:

| ID | Severity | Finding | Fix |
|---|---|---|---|
| P5-F7 | Medium | The picker pushed the current holder into the TanStack Query cached members array | Copies the list (`[...members]`) before adding the holder; no cache mutation during render |
| P5-F8 | Medium | A member's clear checked the holder before the write; a manager's reassignment in the gap could be cleared by the member | The row is locked and re-read with `SELECT … FOR UPDATE`; the member rule, update and activity all use the locked `assigneeId` |
| P5-F9 | Low | Member self-clear and unchanged-holder branches were untested | Two integration tests: member clears self (200, null, one activity with both names) and owner re-assigns the holder (200, still one entry) |
| P5-F10 | Nice to have | Guest detail ran a discarded assignee lookup | Lookup moved below the `!isManager` return |

Re-tested after the rework: `intake-assignee` + `intake-list-and-detail` 25/25 API
integration tests, `src/components/intake` 108/108 component tests, `vp check` clean.
The remaining open item is P5-F5 (needs a decision outside the P5 file scope).

## Checklist notes

- **Correctness:** `triaged` is checked inside the locked transaction. The member rule is
  `target === self` or `target === null && current holder === self`; owners/admins are
  detected through `splitRoles`, so multi-role memberships work. A no-op assignment
  returns the locked row without writing a second activity entry. `assertAssignableUser`
  still rejects guests and users without project access.
- **Security:** the route inherits `workspaceAccess.fromIntakeRequest` +
  `intakeRequest: manage` and `requireEntitlement`, so guests and viewers never reach the
  controller. Every response strips `assigneeId`; guests receive no `assignee` field at
  all, and the guest activity endpoint excludes `assignee_changed`.
- **Performance:** one paginated query + one aggregate for the queue; the assignee is a
  single left join on the primary key. The detail pays the extra user lookup only for
  manage holders. The picker reuses the existing project-members query.
- **Maintainability:** one controller, one fetcher, one mutation hook following the
  transition path's shapes. The row lock adds one statement to an already small
  transaction; it replaces the previous optimistic-status guard rather than stacking on
  top of it.
- **Tests:** owner assign, member self-assign, member self-clear, member-other 403,
  clearing someone else 403, viewer 403, non-`triaged` 409, owner clear, unchanged holder
  (no second entry), guest/outsider target 403, activity row with both names, guest
  payloads without `assignee`/`assigneeId`, staff list/detail with the assignee, status
  untouched. Web: role filtering, payloads, clearing, disabled unassign for a foreign
  holder, 403 vs generic error copy, pending state, activity copy, queue column, detail
  visibility.
- **Requirement compliance:** AC-41/42/43/44/45/46 met; AC-47 regenerated and left to
  Fork CI for `openapi:check` (local `tsc` hits `execve EBUSY` on this box). Scenario 12
  remains the one open gap (P5-F5).
