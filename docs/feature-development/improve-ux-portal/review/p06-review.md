# Phase Review: P6 - Read-only staff scope (UX-02)

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate rule` emitted the TS/TSX group; `*.test.ts` files are filtered by the
tool and were read by hand. Machine-readable findings: `review/p06-ocr.json`.

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P6-F1 | Low | `shared/intake-actor.ts` | A reader pays one extra workspace-role lookup per request | accepted - indexed PK lookup on the read path only; caching would add state for nothing |
| P6-F2 | Low | `shared/intake-actor.ts` | A missing workspace id would classify a guest as `read` instead of failing closed | accepted - every intake route runs the workspace-access middleware first, which rejects a non-member; a guard would be unreachable |
| P6-F3 | Low | `intake/index.ts` | Route descriptions still mention only manage holders | open - out of the P6 file scope and would dirty `openapi.json`; needs a scope decision |
| P6-F4 | Medium | `staff-intake-page.tsx` | The read-only note showed for staff while the capability query was still loading | resolved - gated on `!isCheckingPermissions && !canUpdateIntake()`; loading case tested |

## Checklist notes

- **Correctness:** the classifier checks `manage`, then the reserved `guest` role, then
  falls back to `read`. That order matters: a guest holds `read`, so the permission set
  alone cannot tell a guest from a staff reader. `resolveIntakeActor` keeps the guest
  ownership rule with a 404 (never 403), and readers take the staff path.
- **Security:** no new surface. Writes stay behind `intakeRequest:update`/`manage` and
  the entitlement middleware; the viewer tests assert 403 on transition and assignment.
  Guests still receive no `assignee`, no task internals, and no internal activity types.
- **Performance:** the list keeps one paginated query plus one count query; readers add
  a single role lookup. No change to joins or projections.
- **Maintainability:** one exported classifier replaces three inline permission checks,
  so list, detail, activity and transition cannot drift apart. The web note is one
  conditional paragraph reading a static i18n key.
- **Tests:** 89 API integration tests across the intake suites (5 new viewer cases) and
  110 component tests (2 new note cases). No skipped cases.
- **Requirement compliance:** AC-05/06/07/08 met. FR-02's "read scope becomes
  project-wide" is the list/detail path change; guests stay ownership-scoped.

## Open items

- **Route description drift (P6-F3).** `intake/index.ts` and `apps/docs/openapi.json`
  are outside the P6 scope; the copy should mention readers in a later change.
- **P5-F5** stays open by the user's decision (workspace member removal does not clear
  `assignee_id`).
