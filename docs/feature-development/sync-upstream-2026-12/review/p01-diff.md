# P1 - Artifacts: drizzle dossier + locale union + runbook: Git change report

Base SHA: a1e91cd78e4a4919d746796d64785c960a388bfb

## git status
```
 D apps/api/drizzle/0079_rainy_stone_men.sql
 D apps/api/drizzle/0080_naive_lockheed.sql
 D apps/api/drizzle/0081_slippery_gravity.sql
 M apps/api/drizzle/meta/0079_snapshot.json
 M apps/api/drizzle/meta/0080_snapshot.json
 M apps/api/drizzle/meta/0081_snapshot.json
 M apps/api/drizzle/meta/_journal.json
 M apps/api/src/database/auth-adapter.ts
 M apps/api/src/database/index.ts
 M apps/api/src/database/schema.ts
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
 M i18n/resources.ts
 M i18n/ru-RU.json
 M i18n/schema.json
 M i18n/tr-TR.json
 M i18n/uk-UA.json
 M i18n/vi-VN.json
 M i18n/zh-CN.json
 M i18n/zh-TW.json
?? apps/api/drizzle/0079_unique_workspace_roles.sql
?? apps/api/drizzle/0080_reconcile_tangled_maintenance.sql
?? apps/api/drizzle/0081_reconcile_253_maintenance.sql
?? apps/api/drizzle/0082_rainy_stone_men.sql
?? apps/api/drizzle/0083_naive_lockheed.sql
?? apps/api/drizzle/0084_slippery_gravity.sql
?? apps/api/drizzle/0085_reconcile_upstream_2026_12.sql
?? apps/api/drizzle/meta/0082_snapshot.json
?? apps/api/drizzle/meta/0083_snapshot.json
?? apps/api/drizzle/meta/0084_snapshot.json
?? apps/api/drizzle/meta/0085_snapshot.json
?? apps/api/src/database/api-key-rate-window.ts
?? docs/feature-development/sync-upstream-2026-12/
?? i18n/da-DK.json
```

## git diff --stat a1e91cd78e4a4919d746796d64785c960a388bfb
```
 apps/api/drizzle/0079_rainy_stone_men.sql  |   106 -
 apps/api/drizzle/0080_naive_lockheed.sql   |     1 -
 apps/api/drizzle/0081_slippery_gravity.sql |     1 -
 apps/api/drizzle/meta/0079_snapshot.json   |   699 +-
 apps/api/drizzle/meta/0080_snapshot.json   |  1575 ++--
 apps/api/drizzle/meta/0081_snapshot.json   |   856 +-
 apps/api/drizzle/meta/_journal.json        |    42 +-
 apps/api/src/database/auth-adapter.ts      |    12 +
 apps/api/src/database/index.ts             |     2 +
 apps/api/src/database/schema.ts            |    48 +-
 i18n/az-AZ.json                            | 11487 ++++++++++++-------------
 i18n/de-DE.json                            | 11487 ++++++++++++-------------
 i18n/el-GR.json                            | 11487 ++++++++++++-------------
 i18n/en-US.json                            | 11487 ++++++++++++-------------
 i18n/es-ES.json                            | 11679 +++++++++++++-------------
 i18n/fr-FR.json                            | 11679 +++++++++++++-------------
 i18n/hi-IN.json                            | 11487 ++++++++++++-------------
 i18n/id-ID.json                            | 11295 ++++++++++++-------------
 i18n/it-IT.json                            | 11679 +++++++++++++-------------
 i18n/ja-JP.json                            | 11295 ++++++++++++-------------
 i18n/ko-KR.json                            | 11295 ++++++++++++-------------
 i18n/mk-MK.json                            | 11487 ++++++++++++-------------
 i18n/nl-NL.json                            | 11487 ++++++++++++-------------
 i18n/pl-PL.json                            | 11871 +++++++++++++-------------
 i18n/pt-BR.json                            | 11679 +++++++++++++-------------
 i18n/resources.ts                          |     3 +
 i18n/ru-RU.json                            | 11979 ++++++++++++++-------------
 i18n/schema.json                           |   177 +-
 i18n/tr-TR.json                            | 11487 ++++++++++++-------------
 i18n/uk-UA.json                            | 11871 +++++++++++++-------------
 i18n/vi-VN.json                            | 11295 ++++++++++++-------------
 i18n/zh-CN.json                            | 11387 ++++++++++++-------------
 i18n/zh-TW.json                            | 11295 ++++++++++++-------------
 33 files changed, 122220 insertions(+), 123497 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/drizzle/0079_rainy_stone_men.sql
- apps/api/drizzle/0080_naive_lockheed.sql
- apps/api/drizzle/0081_slippery_gravity.sql
- apps/api/drizzle/meta/0079_snapshot.json
- apps/api/drizzle/meta/0080_snapshot.json
- apps/api/drizzle/meta/0081_snapshot.json
- apps/api/drizzle/meta/_journal.json
- apps/api/src/database/auth-adapter.ts
- apps/api/src/database/index.ts
- apps/api/src/database/schema.ts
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
- i18n/resources.ts
- i18n/ru-RU.json
- i18n/schema.json
- i18n/tr-TR.json
- i18n/uk-UA.json
- i18n/vi-VN.json
- i18n/zh-CN.json
- i18n/zh-TW.json
- apps/api/drizzle/0079_unique_workspace_roles.sql
- apps/api/drizzle/0080_reconcile_tangled_maintenance.sql
- apps/api/drizzle/0081_reconcile_253_maintenance.sql
- apps/api/drizzle/0082_rainy_stone_men.sql
- apps/api/drizzle/0083_naive_lockheed.sql
- apps/api/drizzle/0084_slippery_gravity.sql
- apps/api/drizzle/0085_reconcile_upstream_2026_12.sql
- apps/api/drizzle/meta/0082_snapshot.json
- apps/api/drizzle/meta/0083_snapshot.json
- apps/api/drizzle/meta/0084_snapshot.json
- apps/api/drizzle/meta/0085_snapshot.json
- apps/api/src/database/api-key-rate-window.ts
- i18n/da-DK.json

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
