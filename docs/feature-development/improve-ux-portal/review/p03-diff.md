# P3 - Staff context and lifecycle actions: Git change report

Base SHA: 1b01855cf9dc4a842c7e636731f1dfd9acd792b2

## git status
```
 M apps/api/src/intake/controllers/list-intake-activity.ts
 M apps/web/src/components/intake/guest-request-detail.test.tsx
 M apps/web/src/components/intake/guest-request-detail.tsx
 M apps/web/src/components/intake/intake-activity-list.test.tsx
 M apps/web/src/components/intake/intake-activity-list.tsx
 M apps/web/src/components/intake/intake-request-detail.tsx
 M apps/web/src/components/intake/intake-status.test.ts
 M apps/web/src/components/intake/intake-status.ts
 M apps/web/src/components/intake/staff-request-detail.test.tsx
 M apps/web/src/components/intake/staff-request-detail.tsx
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
?? apps/web/src/components/intake/intake-actions.test.ts
?? apps/web/src/components/intake/intake-actions.ts
?? docs/feature-development/improve-ux-portal/execution/p03.md
?? docs/feature-development/improve-ux-portal/review/p03-browser.md
?? docs/feature-development/improve-ux-portal/review/p03-ocr.json
?? docs/feature-development/improve-ux-portal/review/p03-review.md
```

## git diff --stat 1b01855cf9dc4a842c7e636731f1dfd9acd792b2
```
 .../src/intake/controllers/list-intake-activity.ts | 12 +++-
 .../intake/guest-request-detail.test.tsx           |  7 +++
 .../src/components/intake/guest-request-detail.tsx |  9 +--
 .../intake/intake-activity-list.test.tsx           | 48 ++++++++++++++-
 .../src/components/intake/intake-activity-list.tsx | 29 ++++-----
 .../components/intake/intake-request-detail.tsx    | 21 ++++++-
 .../src/components/intake/intake-status.test.ts    | 44 --------------
 apps/web/src/components/intake/intake-status.ts    | 33 ----------
 .../intake/staff-request-detail.test.tsx           | 49 +++++++++++++++
 .../src/components/intake/staff-request-detail.tsx | 70 ++++++++++++++++++----
 .../improve-ux-portal/approvals.md                 |  2 +-
 .../improve-ux-portal/feature-progress.md          | 10 ++--
 .../improve-ux-portal/state.json                   | 10 ++--
 i18n/az-AZ.json                                    |  6 +-
 i18n/de-DE.json                                    |  6 +-
 i18n/el-GR.json                                    |  6 +-
 i18n/en-US.json                                    |  6 +-
 i18n/es-ES.json                                    |  6 +-
 i18n/fr-FR.json                                    |  6 +-
 i18n/hi-IN.json                                    |  6 +-
 i18n/id-ID.json                                    |  6 +-
 i18n/it-IT.json                                    |  6 +-
 i18n/ja-JP.json                                    |  6 +-
 i18n/ko-KR.json                                    |  6 +-
 i18n/mk-MK.json                                    |  6 +-
 i18n/nl-NL.json                                    |  6 +-
 i18n/pl-PL.json                                    |  6 +-
 i18n/pt-BR.json                                    |  6 +-
 i18n/ru-RU.json                                    |  6 +-
 i18n/tr-TR.json                                    |  6 +-
 i18n/uk-UA.json                                    |  6 +-
 i18n/vi-VN.json                                    |  6 +-
 i18n/zh-CN.json                                    |  6 +-
 i18n/zh-TW.json                                    |  6 +-
 34 files changed, 324 insertions(+), 146 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/intake/controllers/list-intake-activity.ts
- apps/web/src/components/intake/guest-request-detail.test.tsx
- apps/web/src/components/intake/guest-request-detail.tsx
- apps/web/src/components/intake/intake-activity-list.test.tsx
- apps/web/src/components/intake/intake-activity-list.tsx
- apps/web/src/components/intake/intake-request-detail.tsx
- apps/web/src/components/intake/intake-status.test.ts
- apps/web/src/components/intake/intake-status.ts
- apps/web/src/components/intake/staff-request-detail.test.tsx
- apps/web/src/components/intake/staff-request-detail.tsx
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
- apps/web/src/components/intake/intake-actions.test.ts
- apps/web/src/components/intake/intake-actions.ts

## Out of expected scope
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
