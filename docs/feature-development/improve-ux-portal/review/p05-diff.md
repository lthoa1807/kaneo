# P5 - Assignee: Git change report

Base SHA: 0cafdaea41c93b6bb0dddc817562cc7119417bc9

## git status
```
 M apps/api/drizzle/meta/_journal.json
 M apps/api/src/database/schema.ts
 M apps/api/src/intake/controllers/create-intake-request.ts
 M apps/api/src/intake/controllers/get-intake-request.ts
 M apps/api/src/intake/controllers/list-intake-requests.ts
 M apps/api/src/intake/controllers/transition-intake-request.ts
 M apps/api/src/intake/controllers/update-intake-request.ts
 M apps/api/src/intake/index.ts
 M apps/api/src/intake/response.ts
 M apps/api/src/intake/schema.ts
 M apps/docs/openapi.json
 M apps/web/src/components/intake/intake-activity-list.test.tsx
 M apps/web/src/components/intake/intake-activity-list.tsx
 M apps/web/src/components/intake/intake-request-list.test.tsx
 M apps/web/src/components/intake/intake-request-list.tsx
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
?? apps/api/drizzle/0077_mute_nighthawk.sql
?? apps/api/drizzle/meta/0077_snapshot.json
?? apps/api/src/intake/controllers/assign-intake-request.ts
?? apps/web/src/components/intake/intake-assignee-select.test.tsx
?? apps/web/src/components/intake/intake-assignee-select.tsx
?? apps/web/src/fetchers/intake/assign-intake-request.ts
?? apps/web/src/hooks/mutations/intake/use-assign-intake-request.ts
?? docs/feature-development/improve-ux-portal/execution/p05.md
?? docs/feature-development/improve-ux-portal/review/p05-diff.md
?? docs/feature-development/improve-ux-portal/review/p05-ocr.json
?? docs/feature-development/improve-ux-portal/review/p05-review.md
?? tests/api-integration/intake-assignee.test.ts
```

## git diff --stat 0cafdaea41c93b6bb0dddc817562cc7119417bc9
```
 apps/api/drizzle/meta/_journal.json                |   7 +
 apps/api/src/database/schema.ts                    |   7 +
 .../intake/controllers/create-intake-request.ts    |   4 +-
 .../src/intake/controllers/get-intake-request.ts   |  20 +-
 .../src/intake/controllers/list-intake-requests.ts |  26 +-
 .../controllers/transition-intake-request.ts       |   4 +-
 .../intake/controllers/update-intake-request.ts    |   4 +-
 apps/api/src/intake/index.ts                       |  44 +++
 apps/api/src/intake/response.ts                    |  15 +
 apps/api/src/intake/schema.ts                      |   6 +
 apps/docs/openapi.json                             | 271 +++++++++++++++++
 .../intake/intake-activity-list.test.tsx           |  39 +++
 .../src/components/intake/intake-activity-list.tsx |  17 ++
 .../components/intake/intake-request-list.test.tsx |  20 ++
 .../src/components/intake/intake-request-list.tsx  |  15 +-
 .../intake/staff-request-detail.test.tsx           |  31 ++
 .../src/components/intake/staff-request-detail.tsx |  10 +
 .../improve-ux-portal/approvals.md                 |  12 +-
 .../improve-ux-portal/feature-progress.md          |   8 +-
 .../improve-ux-portal/state.json                   | 335 +++++++++++----------
 i18n/az-AZ.json                                    |  15 +-
 i18n/de-DE.json                                    |  15 +-
 i18n/el-GR.json                                    |  15 +-
 i18n/en-US.json                                    |  11 +-
 i18n/es-ES.json                                    |  15 +-
 i18n/fr-FR.json                                    |  15 +-
 i18n/hi-IN.json                                    |  15 +-
 i18n/id-ID.json                                    |  15 +-
 i18n/it-IT.json                                    |  15 +-
 i18n/ja-JP.json                                    |  15 +-
 i18n/ko-KR.json                                    |  15 +-
 i18n/mk-MK.json                                    |  15 +-
 i18n/nl-NL.json                                    |  15 +-
 i18n/pl-PL.json                                    |  15 +-
 i18n/pt-BR.json                                    |  15 +-
 i18n/ru-RU.json                                    |  15 +-
 i18n/tr-TR.json                                    |  15 +-
 i18n/uk-UA.json                                    |  15 +-
 i18n/vi-VN.json                                    |  15 +-
 i18n/zh-CN.json                                    |  15 +-
 i18n/zh-TW.json                                    |  15 +-
 41 files changed, 968 insertions(+), 238 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/drizzle/meta/_journal.json
- apps/api/src/database/schema.ts
- apps/api/src/intake/controllers/create-intake-request.ts
- apps/api/src/intake/controllers/get-intake-request.ts
- apps/api/src/intake/controllers/list-intake-requests.ts
- apps/api/src/intake/controllers/transition-intake-request.ts
- apps/api/src/intake/controllers/update-intake-request.ts
- apps/api/src/intake/index.ts
- apps/api/src/intake/response.ts
- apps/api/src/intake/schema.ts
- apps/docs/openapi.json
- apps/web/src/components/intake/intake-activity-list.test.tsx
- apps/web/src/components/intake/intake-activity-list.tsx
- apps/web/src/components/intake/intake-request-list.test.tsx
- apps/web/src/components/intake/intake-request-list.tsx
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
- apps/api/drizzle/0077_mute_nighthawk.sql
- apps/api/drizzle/meta/0077_snapshot.json
- apps/api/src/intake/controllers/assign-intake-request.ts
- apps/web/src/components/intake/intake-assignee-select.test.tsx
- apps/web/src/components/intake/intake-assignee-select.tsx
- apps/web/src/fetchers/intake/assign-intake-request.ts
- apps/web/src/hooks/mutations/intake/use-assign-intake-request.ts
- tests/api-integration/intake-assignee.test.ts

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
