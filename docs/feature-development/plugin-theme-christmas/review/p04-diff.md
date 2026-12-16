# P4 - Effects on every signed-in surface: Git change report

Base SHA: 004d95e170563844019c898d77a284b5718d35d2

## git status
```
 M apps/web/src/components/settings/settings-header.tsx
 M apps/web/src/components/settings/settings-shell.tsx
 M apps/web/src/routes/_layout.tsx
 M docs/feature-development/plugin-theme-christmas/approvals.md
 M docs/feature-development/plugin-theme-christmas/feature-progress.md
 M docs/feature-development/plugin-theme-christmas/state.json
?? apps/web/src/components/effects/
?? docs/feature-development/plugin-theme-christmas/execution/p04.md
?? docs/feature-development/plugin-theme-christmas/review/p04-diff.md
?? docs/feature-development/plugin-theme-christmas/review/p04-ocr.json
```

## git diff --stat 004d95e170563844019c898d77a284b5718d35d2
```
 .../src/components/settings/settings-header.tsx    |   5 +-
 .../web/src/components/settings/settings-shell.tsx |   7 +-
 apps/web/src/routes/_layout.tsx                    |   2 +
 .../plugin-theme-christmas/approvals.md            |  22 ++
 .../plugin-theme-christmas/feature-progress.md     |  10 +-
 .../plugin-theme-christmas/state.json              | 267 +++++++++++----------
 6 files changed, 179 insertions(+), 134 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/settings/settings-header.tsx
- apps/web/src/components/settings/settings-shell.tsx
- apps/web/src/routes/_layout.tsx
- apps/web/src/components/effects/effects-attribute.test.tsx
- apps/web/src/components/effects/effects-attribute.tsx

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
