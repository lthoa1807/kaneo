# P1 - SDK effects contribution and runtime selection: Git change report

Base SHA: 3eccbccd4209bf89ecf7cda06b0bb758ecc32beb

## git status
```
 M apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts
 M apps/web/src/lib/plugins/runtime/normalize-web-definition.ts
 M apps/web/src/lib/plugins/runtime/select-contributions.test.ts
 M apps/web/src/lib/plugins/runtime/select-contributions.ts
 M packages/plugin-sdk/src/web/types.ts
?? docs/feature-development/plugin-theme-christmas/
```

## git diff --stat 3eccbccd4209bf89ecf7cda06b0bb758ecc32beb
```
 .../runtime/normalize-web-definition.test.ts       | 92 ++++++++++++++++++++++
 .../plugins/runtime/normalize-web-definition.ts    | 56 +++++++++++--
 .../plugins/runtime/select-contributions.test.ts   | 82 +++++++++++++++++++
 .../lib/plugins/runtime/select-contributions.ts    | 33 ++++++++
 packages/plugin-sdk/src/web/types.ts               | 24 ++++++
 5 files changed, 282 insertions(+), 5 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/lib/plugins/runtime/normalize-web-definition.test.ts
- apps/web/src/lib/plugins/runtime/normalize-web-definition.ts
- apps/web/src/lib/plugins/runtime/select-contributions.test.ts
- apps/web/src/lib/plugins/runtime/select-contributions.ts
- packages/plugin-sdk/src/web/types.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
