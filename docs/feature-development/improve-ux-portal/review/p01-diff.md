# P1 - Copy, states and one current step: Git change report

Base SHA: 76ddb778ff50c78f38bf73c0aa9613202bfc54cc

## git status
```
 M apps/web/src/components/intake/guest-portal-page.test.tsx
 M apps/web/src/components/intake/guest-portal-page.tsx
 M apps/web/src/components/intake/guest-request-detail.test.tsx
 M apps/web/src/components/intake/guest-request-detail.tsx
 M apps/web/src/components/intake/intake-request-detail.tsx
 M apps/web/src/components/intake/intake-request-form-modal.tsx
 M apps/web/src/components/intake/intake-stepper.test.tsx
 M apps/web/src/components/intake/intake-stepper.tsx
 M apps/web/src/components/intake/staff-request-detail.tsx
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
?? apps/web/src/components/intake/intake-request-form-modal.test.tsx
?? docs/feature-development/improve-ux-portal/
```

## git diff --stat 76ddb778ff50c78f38bf73c0aa9613202bfc54cc
```
 .../components/intake/guest-portal-page.test.tsx   | 48 ++++++++++++++-
 .../src/components/intake/guest-portal-page.tsx    | 27 +++++++-
 .../intake/guest-request-detail.test.tsx           | 71 +++++++++++++++++++++-
 .../src/components/intake/guest-request-detail.tsx | 63 ++++++++++++++++---
 .../components/intake/intake-request-detail.tsx    |  5 +-
 .../intake/intake-request-form-modal.tsx           | 55 +++++++++++++++--
 .../src/components/intake/intake-stepper.test.tsx  | 16 +++--
 apps/web/src/components/intake/intake-stepper.tsx  |  4 +-
 .../src/components/intake/staff-request-detail.tsx |  2 +-
 i18n/az-AZ.json                                    | 13 +++-
 i18n/de-DE.json                                    | 13 +++-
 i18n/el-GR.json                                    | 13 +++-
 i18n/en-US.json                                    | 31 ++++++----
 i18n/es-ES.json                                    | 13 +++-
 i18n/fr-FR.json                                    | 13 +++-
 i18n/hi-IN.json                                    | 13 +++-
 i18n/id-ID.json                                    | 13 +++-
 i18n/it-IT.json                                    | 13 +++-
 i18n/ja-JP.json                                    | 13 +++-
 i18n/ko-KR.json                                    | 13 +++-
 i18n/mk-MK.json                                    | 13 +++-
 i18n/nl-NL.json                                    | 13 +++-
 i18n/pl-PL.json                                    | 13 +++-
 i18n/pt-BR.json                                    | 13 +++-
 i18n/ru-RU.json                                    | 13 +++-
 i18n/tr-TR.json                                    | 13 +++-
 i18n/uk-UA.json                                    | 13 +++-
 i18n/vi-VN.json                                    | 13 +++-
 i18n/zh-CN.json                                    | 13 +++-
 i18n/zh-TW.json                                    | 13 +++-
 30 files changed, 479 insertions(+), 103 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/intake/guest-portal-page.test.tsx
- apps/web/src/components/intake/guest-portal-page.tsx
- apps/web/src/components/intake/guest-request-detail.test.tsx
- apps/web/src/components/intake/guest-request-detail.tsx
- apps/web/src/components/intake/intake-request-detail.tsx
- apps/web/src/components/intake/intake-request-form-modal.tsx
- apps/web/src/components/intake/intake-stepper.test.tsx
- apps/web/src/components/intake/intake-stepper.tsx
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
- apps/web/src/components/intake/intake-request-form-modal.test.tsx

## Out of expected scope
- i18n/az-AZ.json
- i18n/de-DE.json
- i18n/el-GR.json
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
