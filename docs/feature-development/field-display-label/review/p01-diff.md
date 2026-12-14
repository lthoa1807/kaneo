# P1 - Label column, API contract and settings UI: Git change report

Base SHA: b363478ac253e586043fd1ac74ef5b08e94e0ea0

## git status
```
 M apps/api/drizzle/meta/_journal.json
 M apps/api/src/database/schema.ts
 M apps/api/src/project-field/controllers/export-project-field-table.test.ts
 M apps/api/src/project-field/csv.test.ts
 M apps/api/src/project-field/definition-rules.test.ts
 M apps/api/src/project-field/definition-rules.ts
 M apps/api/src/project-field/response.ts
 M apps/api/src/project-field/schema.ts
 M apps/api/src/project-field/types.ts
 M apps/docs/openapi.json
 M apps/web/src/components/project-fields/types.ts
 M apps/web/src/components/project-table/project-fields-table.test.tsx
 M apps/web/src/components/project-table/project-table-preferences.test.ts
 M apps/web/src/components/project-table/project-table-search.test.ts
 M apps/web/src/components/settings/project-fields/project-field-delete-dialog.tsx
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
?? apps/api/drizzle/0081_slippery_gravity.sql
?? apps/api/drizzle/meta/0081_snapshot.json
?? apps/web/src/components/settings/project-fields/field-key.test.ts
?? apps/web/src/components/settings/project-fields/field-key.ts
?? apps/web/src/lib/field-display-name.test.ts
?? apps/web/src/lib/field-display-name.ts
?? docs/feature-development/field-display-label/
```

## git diff --stat b363478ac253e586043fd1ac74ef5b08e94e0ea0
```
 apps/api/drizzle/meta/_journal.json                |  7 ++
 apps/api/src/database/schema.ts                    |  1 +
 .../controllers/export-project-field-table.test.ts |  1 +
 apps/api/src/project-field/csv.test.ts             |  1 +
 .../api/src/project-field/definition-rules.test.ts | 90 ++++++++++++++++++++++
 apps/api/src/project-field/definition-rules.ts     | 20 ++++-
 apps/api/src/project-field/response.ts             |  2 +
 apps/api/src/project-field/schema.ts               |  8 ++
 apps/api/src/project-field/types.ts                |  4 +
 apps/docs/openapi.json                             | 30 +++++++-
 apps/web/src/components/project-fields/types.ts    |  3 +-
 .../project-table/project-fields-table.test.tsx    |  1 +
 .../project-table-preferences.test.ts              |  1 +
 .../project-table/project-table-search.test.ts     |  1 +
 .../project-fields/project-field-delete-dialog.tsx |  3 +-
 .../project-fields/project-field-dialog.tsx        | 51 +++++++++++-
 .../project-fields/project-field-form.test.ts      | 37 ++++++++-
 .../settings/project-fields/project-field-form.ts  | 11 +++
 .../settings/project-fields/project-field-row.tsx  | 10 ++-
 .../project-field-value-row.test.tsx               |  1 +
 .../project-field-values-section.test.tsx          |  1 +
 .../use-set-project-field-value.test.tsx           |  1 +
 i18n/az-AZ.json                                    |  7 +-
 i18n/de-DE.json                                    |  7 +-
 i18n/el-GR.json                                    |  7 +-
 i18n/en-US.json                                    |  5 ++
 i18n/es-ES.json                                    |  7 +-
 i18n/fr-FR.json                                    |  7 +-
 i18n/hi-IN.json                                    |  7 +-
 i18n/id-ID.json                                    |  7 +-
 i18n/it-IT.json                                    |  7 +-
 i18n/ja-JP.json                                    |  7 +-
 i18n/ko-KR.json                                    |  7 +-
 i18n/mk-MK.json                                    |  7 +-
 i18n/nl-NL.json                                    |  7 +-
 i18n/pl-PL.json                                    |  7 +-
 i18n/pt-BR.json                                    |  7 +-
 i18n/ru-RU.json                                    |  7 +-
 i18n/tr-TR.json                                    |  7 +-
 i18n/uk-UA.json                                    |  7 +-
 i18n/vi-VN.json                                    |  7 +-
 i18n/zh-CN.json                                    |  7 +-
 i18n/zh-TW.json                                    |  7 +-
 43 files changed, 403 insertions(+), 27 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/drizzle/meta/_journal.json
- apps/api/src/database/schema.ts
- apps/api/src/project-field/controllers/export-project-field-table.test.ts
- apps/api/src/project-field/csv.test.ts
- apps/api/src/project-field/definition-rules.test.ts
- apps/api/src/project-field/definition-rules.ts
- apps/api/src/project-field/response.ts
- apps/api/src/project-field/schema.ts
- apps/api/src/project-field/types.ts
- apps/docs/openapi.json
- apps/web/src/components/project-fields/types.ts
- apps/web/src/components/project-table/project-fields-table.test.tsx
- apps/web/src/components/project-table/project-table-preferences.test.ts
- apps/web/src/components/project-table/project-table-search.test.ts
- apps/web/src/components/settings/project-fields/project-field-delete-dialog.tsx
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
- apps/api/drizzle/0081_slippery_gravity.sql
- apps/api/drizzle/meta/0081_snapshot.json
- apps/web/src/components/settings/project-fields/field-key.test.ts
- apps/web/src/components/settings/project-fields/field-key.ts
- apps/web/src/lib/field-display-name.test.ts
- apps/web/src/lib/field-display-name.ts

## Out of expected scope
- apps/web/src/components/project-table/project-fields-table.test.tsx
- apps/web/src/components/project-table/project-table-preferences.test.ts
- apps/web/src/components/project-table/project-table-search.test.ts
- apps/web/src/components/settings/project-general/project-field-value-row.test.tsx
- apps/web/src/components/settings/project-general/project-field-values-section.test.tsx
- apps/web/src/hooks/mutations/project-field/use-set-project-field-value.test.tsx

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
