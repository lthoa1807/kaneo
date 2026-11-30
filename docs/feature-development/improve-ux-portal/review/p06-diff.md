# P6 - Read-only staff scope: Git change report

Base SHA: eedf6c31f05ad5413d13f0c24f357d9c0d7f1dc7

## git status
```
 M apps/api/src/intake/controllers/get-intake-request.ts
 M apps/api/src/intake/controllers/list-intake-activity.ts
 M apps/api/src/intake/controllers/list-intake-requests.ts
 M apps/api/src/intake/controllers/transition-intake-request.ts
 M apps/api/src/intake/shared/intake-actor.ts
 M apps/web/src/components/intake/staff-intake-page.test.tsx
 M apps/web/src/components/intake/staff-intake-page.tsx
 M docs/feature-development/improve-ux-portal/approvals.md
 M docs/feature-development/improve-ux-portal/feature-progress.md
 M docs/feature-development/improve-ux-portal/state.json
 M i18n/az-AZ.json
 M i18n/de-DE.json
 M i18n/el-GR.json
 M i18n/en-US.json
 M i18n/es-ES.json
 M i18n/fr-FR.json
 M i18n/hi-IN.json
 M i18n/id-ID.json
 M i18n/it-IT.json
 M i18n/ja-JP.json
 M i18n/ko-KR.json
 M i18n/mk-MK.json
 M i18n/nl-NL.json
 M i18n/pl-PL.json
 M i18n/pt-BR.json
 M i18n/ru-RU.json
 M i18n/tr-TR.json
 M i18n/uk-UA.json
 M i18n/vi-VN.json
 M i18n/zh-CN.json
 M i18n/zh-TW.json
?? docs/feature-development/improve-ux-portal/execution/p06.md
?? docs/feature-development/improve-ux-portal/review/p06-diff.md
?? docs/feature-development/improve-ux-portal/review/p06-ocr.json
?? docs/feature-development/improve-ux-portal/review/p06-review.md
?? tests/api-integration/intake-viewer-scope.test.ts
```

## git diff --stat eedf6c31f05ad5413d13f0c24f357d9c0d7f1dc7
```
 .../src/intake/controllers/get-intake-request.ts   |   6 +-
 .../src/intake/controllers/list-intake-activity.ts |   9 +-
 .../src/intake/controllers/list-intake-requests.ts |  11 +-
 .../controllers/transition-intake-request.ts       |   9 +-
 apps/api/src/intake/shared/intake-actor.ts         |  46 ++-
 .../components/intake/staff-intake-page.test.tsx   |  32 ++
 .../src/components/intake/staff-intake-page.tsx    |  11 +
 .../improve-ux-portal/approvals.md                 |  12 +-
 .../improve-ux-portal/feature-progress.md          |  10 +-
 .../improve-ux-portal/state.json                   | 337 +++++++++++----------
 i18n/az-AZ.json                                    |   3 +-
 i18n/de-DE.json                                    |   3 +-
 i18n/el-GR.json                                    |   3 +-
 i18n/en-US.json                                    |   3 +-
 i18n/es-ES.json                                    |   3 +-
 i18n/fr-FR.json                                    |   3 +-
 i18n/hi-IN.json                                    |   3 +-
 i18n/id-ID.json                                    |   3 +-
 i18n/it-IT.json                                    |   3 +-
 i18n/ja-JP.json                                    |   3 +-
 i18n/ko-KR.json                                    |   3 +-
 i18n/mk-MK.json                                    |   3 +-
 i18n/nl-NL.json                                    |   3 +-
 i18n/pl-PL.json                                    |   3 +-
 i18n/pt-BR.json                                    |   3 +-
 i18n/ru-RU.json                                    |   3 +-
 i18n/tr-TR.json                                    |   3 +-
 i18n/uk-UA.json                                    |   3 +-
 i18n/vi-VN.json                                    |   3 +-
 i18n/zh-CN.json                                    |   3 +-
 i18n/zh-TW.json                                    |   3 +-
 31 files changed, 327 insertions(+), 219 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/intake/controllers/get-intake-request.ts
- apps/api/src/intake/controllers/list-intake-activity.ts
- apps/api/src/intake/controllers/list-intake-requests.ts
- apps/api/src/intake/controllers/transition-intake-request.ts
- apps/api/src/intake/shared/intake-actor.ts
- apps/web/src/components/intake/staff-intake-page.test.tsx
- apps/web/src/components/intake/staff-intake-page.tsx
- i18n/az-AZ.json
- i18n/de-DE.json
- i18n/el-GR.json
- i18n/en-US.json
- i18n/es-ES.json
- i18n/fr-FR.json
- i18n/hi-IN.json
- i18n/id-ID.json
- i18n/it-IT.json
- i18n/ja-JP.json
- i18n/ko-KR.json
- i18n/mk-MK.json
- i18n/nl-NL.json
- i18n/pl-PL.json
- i18n/pt-BR.json
- i18n/ru-RU.json
- i18n/tr-TR.json
- i18n/uk-UA.json
- i18n/vi-VN.json
- i18n/zh-CN.json
- i18n/zh-TW.json
- tests/api-integration/intake-viewer-scope.test.ts

## Out of expected scope
- apps/api/src/intake/controllers/list-intake-activity.ts
- apps/api/src/intake/controllers/transition-intake-request.ts
- i18n/az-AZ.json
- i18n/de-DE.json
- i18n/el-GR.json
- i18n/en-US.json
- i18n/es-ES.json
- i18n/fr-FR.json
- i18n/hi-IN.json
- i18n/id-ID.json
- i18n/it-IT.json
- i18n/ja-JP.json
- i18n/ko-KR.json
- i18n/mk-MK.json
- i18n/nl-NL.json
- i18n/pl-PL.json
- i18n/pt-BR.json
- i18n/ru-RU.json
- i18n/tr-TR.json
- i18n/uk-UA.json
- i18n/vi-VN.json
- i18n/zh-CN.json
- i18n/zh-TW.json

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
