# P1 - Description end to end: Git change report

Base SHA: d3c7e12f836c2d93c0f04f2ccafd79d1d83b6c6a

## git status
```
 M apps/api/drizzle/meta/_journal.json
 M apps/api/src/database/schema.ts
 M apps/api/src/project-field/controllers/export-project-field-table.test.ts
 M apps/api/src/project-field/csv.test.ts
 M apps/api/src/project-field/definition-rules.ts
 M apps/api/src/project-field/response.ts
 M apps/api/src/project-field/schema.ts
 M apps/api/src/project-field/types.ts
 M apps/docs/openapi.json
 M apps/web/src/components/project-fields/types.ts
 M apps/web/src/components/project-table/project-table-preferences.test.ts
 M apps/web/src/components/project-table/project-table-search.test.ts
 M apps/web/src/components/settings/project-fields/project-field-dialog.tsx
 M apps/web/src/components/settings/project-fields/project-field-form.test.ts
 M apps/web/src/components/settings/project-fields/project-field-form.ts
 M apps/web/src/components/settings/project-fields/project-field-row.tsx
 M apps/web/src/components/settings/project-general/project-field-value-row.test.tsx
 M apps/web/src/components/settings/project-general/project-field-values-section.test.tsx
 M apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx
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
 M tests/api-integration/project-field-definitions.test.ts
?? apps/api/drizzle/0080_naive_lockheed.sql
?? apps/api/drizzle/meta/0080_snapshot.json
?? apps/api/src/project-field/definition-rules.test.ts
?? docs/feature-development/workspace-field-metadata/
```

## git diff --stat d3c7e12f836c2d93c0f04f2ccafd79d1d83b6c6a
```
 apps/api/drizzle/meta/_journal.json                |  7 ++
 apps/api/src/database/schema.ts                    |  1 +
 .../controllers/export-project-field-table.test.ts |  2 +
 apps/api/src/project-field/csv.test.ts             |  1 +
 apps/api/src/project-field/definition-rules.ts     | 23 +++++++
 apps/api/src/project-field/response.ts             |  1 +
 apps/api/src/project-field/schema.ts               |  8 +++
 apps/api/src/project-field/types.ts                |  4 ++
 apps/docs/openapi.json                             | 21 ++++++
 apps/web/src/components/project-fields/types.ts    |  1 +
 .../project-table-preferences.test.ts              |  1 +
 .../project-table/project-table-search.test.ts     |  1 +
 .../project-fields/project-field-dialog.tsx        | 21 ++++++
 .../project-fields/project-field-form.test.ts      | 17 +++++
 .../settings/project-fields/project-field-form.ts  |  3 +
 .../settings/project-fields/project-field-row.tsx  |  4 ++
 .../project-field-value-row.test.tsx               |  1 +
 .../project-field-values-section.test.tsx          |  1 +
 .../use-set-project-field-value.test.tsx           |  1 +
 i18n/az-AZ.json                                    |  6 +-
 i18n/de-DE.json                                    |  6 +-
 i18n/el-GR.json                                    |  6 +-
 i18n/en-US.json                                    |  4 ++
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
 .../project-field-definitions.test.ts              | 74 ++++++++++++++++++++++
 41 files changed, 297 insertions(+), 20 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/drizzle/meta/_journal.json
- apps/api/src/database/schema.ts
- apps/api/src/project-field/controllers/export-project-field-table.test.ts
- apps/api/src/project-field/csv.test.ts
- apps/api/src/project-field/definition-rules.ts
- apps/api/src/project-field/response.ts
- apps/api/src/project-field/schema.ts
- apps/api/src/project-field/types.ts
- apps/docs/openapi.json
- apps/web/src/components/project-fields/types.ts
- apps/web/src/components/project-table/project-table-preferences.test.ts
- apps/web/src/components/project-table/project-table-search.test.ts
- apps/web/src/components/settings/project-fields/project-field-dialog.tsx
- apps/web/src/components/settings/project-fields/project-field-form.test.ts
- apps/web/src/components/settings/project-fields/project-field-form.ts
- apps/web/src/components/settings/project-fields/project-field-row.tsx
- apps/web/src/components/settings/project-general/project-field-value-row.test.tsx
- apps/web/src/components/settings/project-general/project-field-values-section.test.tsx
- apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx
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
- tests/api-integration/project-field-definitions.test.ts
- apps/api/drizzle/0080_naive_lockheed.sql
- apps/api/drizzle/meta/0080_snapshot.json
- apps/api/src/project-field/definition-rules.test.ts

## Out of expected scope
- apps/web/src/components/project-table/project-table-preferences.test.ts
- apps/web/src/components/project-table/project-table-search.test.ts
- apps/web/src/components/settings/project-general/project-field-value-row.test.tsx
- apps/web/src/components/settings/project-general/project-field-values-section.test.tsx
- apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
