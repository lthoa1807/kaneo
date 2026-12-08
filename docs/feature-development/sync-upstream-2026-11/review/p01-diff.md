# P1 - Artifacts and DB dossier: Git change report

Base SHA: c18d30a873398e4faafc5f7a90a62f12fa6babb5

## git status
```
D  apps/api/drizzle/0074_project_custom_fields.sql
A  apps/api/drizzle/0074_repair_legacy_credential_accounts.sql
A  apps/api/drizzle/0075_plugins.sql
D  apps/api/drizzle/0075_repair_project_include_subtasks.sql
D  apps/api/drizzle/0076_lumpy_squadron_supreme.sql
A  apps/api/drizzle/0076_scheduled_job_occurrence.sql
A  apps/api/drizzle/0077_durable_label_deletion_effects.sql
D  apps/api/drizzle/0077_mute_nighthawk.sql
A  apps/api/drizzle/0078_tangled_integration.sql
M  apps/api/drizzle/meta/0074_snapshot.json
A  apps/api/drizzle/meta/0075_snapshot.json
M  apps/api/drizzle/meta/0076_snapshot.json
M  apps/api/drizzle/meta/0077_snapshot.json
A  apps/api/drizzle/meta/0078_snapshot.json
MM apps/api/drizzle/meta/_journal.json
A  apps/api/src/database/claim-request-lease.ts
 M apps/api/src/database/index.ts
A  apps/api/src/database/request-lease.ts
MM apps/api/src/database/schema.ts
A  apps/api/src/database/with-request-lease.ts
A  apps/api/src/plugins/tangled/outcome-types.ts
 A docs/feature-development/sync-upstream-2026-11/approvals.md
 A docs/feature-development/sync-upstream-2026-11/feature-progress.md
 A docs/feature-development/sync-upstream-2026-11/implementation-plan.md
 A docs/feature-development/sync-upstream-2026-11/project-context.md
 A docs/feature-development/sync-upstream-2026-11/requirement-spec.md
 A docs/feature-development/sync-upstream-2026-11/review/gate-G1.md
 A docs/feature-development/sync-upstream-2026-11/review/gate-G3.md
 A docs/feature-development/sync-upstream-2026-11/state.json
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
MM i18n/schema.json
 M i18n/tr-TR.json
 M i18n/uk-UA.json
 M i18n/vi-VN.json
 M i18n/zh-CN.json
 M i18n/zh-TW.json
?? apps/api/drizzle/0079_rainy_stone_men.sql
?? apps/api/drizzle/meta/0079_snapshot.json
?? docs/feature-development/sync-upstream-2026-11/execution/
?? docs/feature-development/sync-upstream-2026-11/review/p01-review.md
?? docs/feature-development/sync-upstream-2026-11/runbook-cursor.md
```

## git diff --stat c18d30a873398e4faafc5f7a90a62f12fa6babb5
```
 apps/api/drizzle/0074_project_custom_fields.sql    |   32 -
 .../0074_repair_legacy_credential_accounts.sql     |   72 +
 apps/api/drizzle/0075_plugins.sql                  |   26 +
 .../0075_repair_project_include_subtasks.sql       |    7 -
 apps/api/drizzle/0076_lumpy_squadron_supreme.sql   |   54 -
 apps/api/drizzle/0076_scheduled_job_occurrence.sql |    1 +
 .../0077_durable_label_deletion_effects.sql        |   73 +
 apps/api/drizzle/0077_mute_nighthawk.sql           |    3 -
 apps/api/drizzle/0078_tangled_integration.sql      |   34 +
 apps/api/drizzle/meta/0074_snapshot.json           |  257 +-
 apps/api/drizzle/meta/0075_snapshot.json           | 6156 +++++++++++++++++++
 apps/api/drizzle/meta/0076_snapshot.json           |  656 +-
 apps/api/drizzle/meta/0077_snapshot.json           |  893 +--
 apps/api/drizzle/meta/0078_snapshot.json           | 6462 ++++++++++++++++++++
 apps/api/drizzle/meta/_journal.json                |   30 +-
 apps/api/src/database/claim-request-lease.ts       |   30 +
 apps/api/src/database/index.ts                     |    8 +
 apps/api/src/database/request-lease.ts             |   15 +
 apps/api/src/database/schema.ts                    |  147 +-
 apps/api/src/database/with-request-lease.ts        |  181 +
 apps/api/src/plugins/tangled/outcome-types.ts      |   20 +
 .../sync-upstream-2026-11/approvals.md             |   31 +
 .../sync-upstream-2026-11/feature-progress.md      |   26 +
 .../sync-upstream-2026-11/implementation-plan.md   |  387 ++
 .../sync-upstream-2026-11/project-context.md       |   97 +
 .../sync-upstream-2026-11/requirement-spec.md      |  143 +
 .../sync-upstream-2026-11/review/gate-G1.md        |   30 +
 .../sync-upstream-2026-11/review/gate-G3.md        |   41 +
 .../sync-upstream-2026-11/state.json               |  149 +
 i18n/az-AZ.json                                    |  113 +-
 i18n/de-DE.json                                    |  113 +-
 i18n/el-GR.json                                    |  113 +-
 i18n/en-US.json                                    |  117 +-
 i18n/es-ES.json                                    |  113 +-
 i18n/fr-FR.json                                    |  113 +-
 i18n/hi-IN.json                                    |  113 +-
 i18n/id-ID.json                                    |  113 +-
 i18n/it-IT.json                                    |  113 +-
 i18n/ja-JP.json                                    |  113 +-
 i18n/ko-KR.json                                    |  113 +-
 i18n/mk-MK.json                                    |  113 +-
 i18n/nl-NL.json                                    |  113 +-
 i18n/pl-PL.json                                    |  113 +-
 i18n/pt-BR.json                                    | 2525 ++++----
 i18n/ru-RU.json                                    | 2865 ++++-----
 i18n/schema.json                                   |  611 +-
 i18n/tr-TR.json                                    |  113 +-
 i18n/uk-UA.json                                    |  113 +-
 i18n/vi-VN.json                                    |  113 +-
 i18n/zh-CN.json                                    |  939 +--
 i18n/zh-TW.json                                    |  113 +-
 51 files changed, 20352 insertions(+), 4687 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/drizzle/0074_project_custom_fields.sql
- apps/api/drizzle/0074_repair_legacy_credential_accounts.sql
- apps/api/drizzle/0075_plugins.sql
- apps/api/drizzle/0075_repair_project_include_subtasks.sql
- apps/api/drizzle/0076_lumpy_squadron_supreme.sql
- apps/api/drizzle/0076_scheduled_job_occurrence.sql
- apps/api/drizzle/0077_durable_label_deletion_effects.sql
- apps/api/drizzle/0077_mute_nighthawk.sql
- apps/api/drizzle/0078_tangled_integration.sql
- apps/api/drizzle/meta/0074_snapshot.json
- apps/api/drizzle/meta/0075_snapshot.json
- apps/api/drizzle/meta/0076_snapshot.json
- apps/api/drizzle/meta/0077_snapshot.json
- apps/api/drizzle/meta/0078_snapshot.json
- apps/api/drizzle/meta/_journal.json
- apps/api/src/database/claim-request-lease.ts
- apps/api/src/database/index.ts
- apps/api/src/database/request-lease.ts
- apps/api/src/database/schema.ts
- apps/api/src/database/with-request-lease.ts
- apps/api/src/plugins/tangled/outcome-types.ts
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
- i18n/schema.json
- i18n/tr-TR.json
- i18n/uk-UA.json
- i18n/vi-VN.json
- i18n/zh-CN.json
- i18n/zh-TW.json
- apps/api/drizzle/0079_rainy_stone_men.sql
- apps/api/drizzle/meta/0079_snapshot.json

## Out of expected scope
- apps/api/src/plugins/tangled/outcome-types.ts

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
