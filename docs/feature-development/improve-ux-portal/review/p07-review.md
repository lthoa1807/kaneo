# Phase Review: P7 - Route guard and shell accessibility

Self-review against the delegated OCR checklist while the phase was `IN_PROGRESS`.
`ocr delegate rule` emitted the TS/TSX group; `*.test.tsx` is filtered by the
tool and was read by hand. Machine-readable findings: `review/p07-ocr.json`.

## Findings

| ID | Severity | Where | Finding | Status |
|---|---|---|---|---|
| P7-F1 | Low | `guest-route-guard.tsx` | A failed membership query leaves the guarded route blank | accepted - fail closed; nothing leaks and the next navigation retries |
| P7-F2 | Low | `request-unavailable.tsx` | The staff return action reuses "Intake requests" as its label | accepted - one-action screen, destination label, avoids 22 locale files for a synonym |
| P7-F3 | Low | `project-scope-link.tsx` | Active and inactive tabs now share a text colour | accepted - the old inactive token measured 4.47:1 dark; the chip and aria-current still mark the active tab |

## Checklist notes

- **Correctness:** the guard decides on membership `kind`, which is the only
  signal that separates a guest from a staff reader (both hold
  `intakeRequest:read`). It waits for that answer, then redirects with
  `replace: true` so Back does not bounce the guest into the guarded route again.
  `/members` passes its param, settings falls back to the active workspace, then
  to `session.activeOrganizationId`; without any of the three it renders nothing
  rather than the staff screen.
- **Security:** the guard is navigation-only. Authorization stays in the API
  (`requireWorkspacePermission`, project access), so a bypassed guard leaks
  nothing. `RequestUnavailable` renders no request data, so a foreign URL
  resolves to copy only.
- **Accessibility:** `h1` is a real heading; the return action is the only
  control in the screen body. The sidebar footer is a landmark, and the theme
  switch owns its accessible name. All five audited screens (staff list, staff
  detail, guest list, guest detail, new-request dialog) returned 0 axe
  `region`/`color-contrast` violations in light and dark.
- **Contrast:** the header tabs were the one failing node. The measured
  rendered colours (canvas conversion, because axe cannot read `oklch()`) are
  now 13.88–15.96:1 in both themes; pre-change inactive dark was 4.47:1.
- **i18n:** five new keys, all locales synced, no hardcoded copy left in the
  changed components.
- **Tests:** 5 guard cases; 133 component tests across intake, project views and
  settings routes. One combined run flaked on `roles.test.tsx`; it passes alone
  and in the repeat.

## Open items

- **i18n scope.** The user must add `i18n/**` to the P7 scope before commit.
- **axe and oklch.** axe reports 0 nodes for `color-contrast` because of the
  `oklch()` tokens; the manual numbers above are the proof until axe can
  evaluate them.
- **P5-F5** and **P6-F3** remain open outside every phase scope.
