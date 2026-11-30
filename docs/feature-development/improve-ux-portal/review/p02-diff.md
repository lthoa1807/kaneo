# P2 - Mobile and keyboard reachability: Git change report

Base SHA: d734ca187d2ddd1800d2441a7d3c7e193cd6343c

## git status
```
 M apps/web/src/components/intake/guest-portal-page.test.tsx
 M apps/web/src/components/intake/guest-request-detail.test.tsx
 M apps/web/src/components/intake/guest-request-list.tsx
 M apps/web/src/components/intake/intake-request-detail.tsx
 M apps/web/src/components/intake/intake-request-form-modal.test.tsx
 M apps/web/src/components/intake/intake-request-form-modal.tsx
 M apps/web/src/components/intake/intake-request-list.tsx
 M apps/web/src/components/ui/dialog.tsx
 M docs/feature-development/improve-ux-portal/approvals.md
 M docs/feature-development/improve-ux-portal/feature-progress.md
 M docs/feature-development/improve-ux-portal/state.json
?? apps/web/src/components/intake/guest-request-list.test.tsx
?? apps/web/src/components/intake/intake-request-list.test.tsx
?? docs/feature-development/improve-ux-portal/execution/p02.md
?? docs/feature-development/improve-ux-portal/review/p02-ocr.json
?? docs/feature-development/improve-ux-portal/review/p02-review.md
```

## git diff --stat d734ca187d2ddd1800d2441a7d3c7e193cd6343c
```
 .../components/intake/guest-portal-page.test.tsx   |   2 +-
 .../intake/guest-request-detail.test.tsx           |   8 +
 .../src/components/intake/guest-request-list.tsx   |  29 +-
 .../components/intake/intake-request-detail.tsx    |  17 +-
 .../intake/intake-request-form-modal.test.tsx      |  20 ++
 .../intake/intake-request-form-modal.tsx           |   7 +-
 .../src/components/intake/intake-request-list.tsx  |  69 +++--
 apps/web/src/components/ui/dialog.tsx              |   6 +-
 .../improve-ux-portal/approvals.md                 |  12 +
 .../improve-ux-portal/feature-progress.md          |  10 +-
 .../improve-ux-portal/state.json                   | 335 +++++++++++----------
 11 files changed, 302 insertions(+), 213 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/intake/guest-portal-page.test.tsx
- apps/web/src/components/intake/guest-request-detail.test.tsx
- apps/web/src/components/intake/guest-request-list.tsx
- apps/web/src/components/intake/intake-request-detail.tsx
- apps/web/src/components/intake/intake-request-form-modal.test.tsx
- apps/web/src/components/intake/intake-request-form-modal.tsx
- apps/web/src/components/intake/intake-request-list.tsx
- apps/web/src/components/ui/dialog.tsx
- apps/web/src/components/intake/guest-request-list.test.tsx
- apps/web/src/components/intake/intake-request-list.test.tsx

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)

## Round 2 delta (after the ponytail + OCR review)

Applied after this snapshot; the code below is the current state:

- `guest-request-list.tsx:62` and `intake-request-list.tsx:37`: rows gained `relative`, so the
  `touch-hitbox` 44 px tap area anchors to its own row instead of a distant ancestor.
- `intake-request-form-modal.tsx:86`: the `<form>` gained `flex min-h-0 flex-col overflow-hidden`,
  so the dialog panel has a bounded height to scroll in and Send/Cancel cannot be drawn past the
  popup's capped height.

Both covered by new assertions in `guest-request-list.test.tsx`, `intake-request-list.test.tsx`
and `intake-request-form-modal.test.tsx`; suite 73/73.
