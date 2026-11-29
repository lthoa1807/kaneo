# P4 - Heading, finished filter, staff queue: Git change report

Base SHA: b9147224ae4ee5a0c1ea729ef1ad64eee13ae4ee

## git status
```
 M apps/api/src/intake/controllers/get-intake-request.ts
 M apps/api/src/intake/controllers/list-intake-requests.ts
 M apps/api/src/intake/index.ts
 M apps/api/src/intake/intake-groups.ts
 M apps/api/src/intake/response.ts
 M apps/api/src/intake/schema.ts
 M apps/docs/openapi.json
 M apps/web/src/components/intake/guest-portal-page.test.tsx
 M apps/web/src/components/intake/guest-portal-page.tsx
 M apps/web/src/components/intake/guest-request-detail.test.tsx
 M apps/web/src/components/intake/guest-request-list.test.tsx
 M apps/web/src/components/intake/intake-groups.test.ts
 M apps/web/src/components/intake/intake-groups.ts
 M apps/web/src/components/intake/intake-request-list.test.tsx
 M apps/web/src/components/intake/intake-request-list.tsx
 M apps/web/src/components/intake/intake-summary.tsx
 M apps/web/src/components/intake/staff-intake-page.tsx
 M apps/web/src/components/intake/staff-request-detail.test.tsx
 M apps/web/src/components/intake/staff-request-detail.tsx
 M apps/web/src/fetchers/intake/list-intake-requests.ts
 M apps/web/src/hooks/queries/intake/use-get-intake-requests.ts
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
 M tests/api-integration/intake-list-and-detail.test.ts
?? apps/web/src/components/intake/staff-intake-page.test.tsx
?? apps/web/src/components/intake/staff-queue-toolbar.tsx
?? docs/feature-development/improve-ux-portal/execution/p04.md
?? docs/feature-development/improve-ux-portal/review/p04-browser.md
?? docs/feature-development/improve-ux-portal/review/p04-ocr.json
?? docs/feature-development/improve-ux-portal/review/p04-review.md
```

## git diff --stat b9147224ae4ee5a0c1ea729ef1ad64eee13ae4ee
```
 .../src/intake/controllers/get-intake-request.ts   |   7 +
 .../src/intake/controllers/list-intake-requests.ts |  39 +++-
 apps/api/src/intake/index.ts                       |   5 +-
 apps/api/src/intake/intake-groups.ts               |   8 +-
 apps/api/src/intake/response.ts                    |   7 +-
 apps/api/src/intake/schema.ts                      |   6 +-
 apps/docs/openapi.json                             |  44 ++++-
 .../components/intake/guest-portal-page.test.tsx   |  73 +++++++
 .../src/components/intake/guest-portal-page.tsx    |  42 +++-
 .../intake/guest-request-detail.test.tsx           |   1 +
 .../components/intake/guest-request-list.test.tsx  |   1 +
 .../src/components/intake/intake-groups.test.ts    |  17 +-
 apps/web/src/components/intake/intake-groups.ts    |  34 +++-
 .../components/intake/intake-request-list.test.tsx |  43 ++++-
 .../src/components/intake/intake-request-list.tsx  | 111 +++++++----
 apps/web/src/components/intake/intake-summary.tsx  |  47 ++++-
 .../src/components/intake/staff-intake-page.tsx    | 215 ++++++++++++---------
 .../intake/staff-request-detail.test.tsx           |  10 +-
 .../src/components/intake/staff-request-detail.tsx |  11 +-
 .../src/fetchers/intake/list-intake-requests.ts    |   6 +-
 .../queries/intake/use-get-intake-requests.ts      |   8 +-
 .../improve-ux-portal/approvals.md                 |  10 +-
 .../improve-ux-portal/feature-progress.md          |  10 +-
 .../improve-ux-portal/state.json                   |  10 +-
 i18n/az-AZ.json                                    |  24 ++-
 i18n/de-DE.json                                    |  24 ++-
 i18n/el-GR.json                                    |  24 ++-
 i18n/en-US.json                                    |  20 +-
 i18n/es-ES.json                                    |  25 ++-
 i18n/fr-FR.json                                    |  25 ++-
 i18n/hi-IN.json                                    |  24 ++-
 i18n/id-ID.json                                    |  23 ++-
 i18n/it-IT.json                                    |  25 ++-
 i18n/ja-JP.json                                    |  23 ++-
 i18n/ko-KR.json                                    |  23 ++-
 i18n/mk-MK.json                                    |  24 ++-
 i18n/nl-NL.json                                    |  24 ++-
 i18n/pl-PL.json                                    |  26 ++-
 i18n/pt-BR.json                                    |  25 ++-
 i18n/ru-RU.json                                    |  26 ++-
 i18n/tr-TR.json                                    |  24 ++-
 i18n/uk-UA.json                                    |  26 ++-
 i18n/vi-VN.json                                    |  23 ++-
 i18n/zh-CN.json                                    |  23 ++-
 i18n/zh-TW.json                                    |  23 ++-
 .../api-integration/intake-list-and-detail.test.ts | 123 ++++++++++++
 46 files changed, 1077 insertions(+), 315 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/intake/controllers/get-intake-request.ts
- apps/api/src/intake/controllers/list-intake-requests.ts
- apps/api/src/intake/index.ts
- apps/api/src/intake/intake-groups.ts
- apps/api/src/intake/response.ts
- apps/api/src/intake/schema.ts
- apps/docs/openapi.json
- apps/web/src/components/intake/guest-portal-page.test.tsx
- apps/web/src/components/intake/guest-portal-page.tsx
- apps/web/src/components/intake/guest-request-detail.test.tsx
- apps/web/src/components/intake/guest-request-list.test.tsx
- apps/web/src/components/intake/intake-groups.test.ts
- apps/web/src/components/intake/intake-groups.ts
- apps/web/src/components/intake/intake-request-list.test.tsx
- apps/web/src/components/intake/intake-request-list.tsx
- apps/web/src/components/intake/intake-summary.tsx
- apps/web/src/components/intake/staff-intake-page.tsx
- apps/web/src/components/intake/staff-request-detail.test.tsx
- apps/web/src/components/intake/staff-request-detail.tsx
- apps/web/src/fetchers/intake/list-intake-requests.ts
- apps/web/src/hooks/queries/intake/use-get-intake-requests.ts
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
- tests/api-integration/intake-list-and-detail.test.ts
- apps/web/src/components/intake/staff-intake-page.test.tsx
- apps/web/src/components/intake/staff-queue-toolbar.tsx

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
- tests/api-integration/intake-list-and-detail.test.ts

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
