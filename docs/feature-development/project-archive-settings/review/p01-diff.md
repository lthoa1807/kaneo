# P1 - Replay upstream archive PR with local resolutions: Git change report

Base SHA: b97e46b861d20930f93c7dc759c35ec9c81e84af

## git status
```
M  apps/api/src/project/index.ts
M  apps/api/src/ws/index.ts
M  apps/api/src/ws/project-message-schema.ts
M  apps/api/src/ws/project-read-access.ts
M  apps/api/src/ws/project-read-permissions.ts
M  apps/web/src/components/settings/project-general/project-danger-zone.test.tsx
M  apps/web/src/components/settings/project-general/project-danger-zone.tsx
M  apps/web/src/components/settings/project-general/project-general-page.tsx
A  apps/web/src/fetchers/project/archive-project.ts
A  apps/web/src/hooks/mutations/project/use-archive-project.test.tsx
A  apps/web/src/hooks/mutations/project/use-archive-project.ts
M  apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
M  apps/web/src/hooks/use-user-websocket.ts
 M i18n/az-AZ.json
 M i18n/de-DE.json
 M i18n/el-GR.json
M  i18n/en-US.json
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
A  tests/api-integration/project-archive.test.ts
?? docs/feature-development/project-archive-settings/
```

## git diff --stat b97e46b861d20930f93c7dc759c35ec9c81e84af
```
 apps/api/src/project/index.ts                      |   8 ++
 apps/api/src/ws/index.ts                           |  61 ++++++++++
 apps/api/src/ws/project-message-schema.ts          |   2 +
 apps/api/src/ws/project-read-access.ts             |  11 +-
 apps/api/src/ws/project-read-permissions.ts        |   2 +
 .../project-general/project-danger-zone.test.tsx   |  76 +++++++++++-
 .../project-general/project-danger-zone.tsx        | 132 ++++++++++++++++-----
 .../project-general/project-general-page.tsx       |   4 +-
 apps/web/src/fetchers/project/archive-project.ts   |  21 ++++
 .../mutations/project/use-archive-project.test.tsx |  37 ++++++
 .../hooks/mutations/project/use-archive-project.ts |  16 +++
 .../hooks/use-user-websocket-lifecycle.test.tsx    |  17 +++
 apps/web/src/hooks/use-user-websocket.ts           |  12 ++
 i18n/az-AZ.json                                    |  10 +-
 i18n/de-DE.json                                    |  10 +-
 i18n/el-GR.json                                    |  10 +-
 i18n/en-US.json                                    |   8 ++
 i18n/es-ES.json                                    |  10 +-
 i18n/fr-FR.json                                    |  10 +-
 i18n/hi-IN.json                                    |  10 +-
 i18n/id-ID.json                                    |  10 +-
 i18n/it-IT.json                                    |  10 +-
 i18n/ja-JP.json                                    |  10 +-
 i18n/ko-KR.json                                    |  10 +-
 i18n/mk-MK.json                                    |  10 +-
 i18n/nl-NL.json                                    |  10 +-
 i18n/pl-PL.json                                    |  10 +-
 i18n/pt-BR.json                                    |  10 +-
 i18n/ru-RU.json                                    |  10 +-
 i18n/tr-TR.json                                    |  10 +-
 i18n/uk-UA.json                                    |  10 +-
 i18n/vi-VN.json                                    |  10 +-
 i18n/zh-CN.json                                    |  10 +-
 i18n/zh-TW.json                                    |  10 +-
 tests/api-integration/project-archive.test.ts      | 116 ++++++++++++++++++
 35 files changed, 665 insertions(+), 58 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/api/src/project/index.ts
- apps/api/src/ws/index.ts
- apps/api/src/ws/project-message-schema.ts
- apps/api/src/ws/project-read-access.ts
- apps/api/src/ws/project-read-permissions.ts
- apps/web/src/components/settings/project-general/project-danger-zone.test.tsx
- apps/web/src/components/settings/project-general/project-danger-zone.tsx
- apps/web/src/components/settings/project-general/project-general-page.tsx
- apps/web/src/fetchers/project/archive-project.ts
- apps/web/src/hooks/mutations/project/use-archive-project.test.tsx
- apps/web/src/hooks/mutations/project/use-archive-project.ts
- apps/web/src/hooks/use-user-websocket-lifecycle.test.tsx
- apps/web/src/hooks/use-user-websocket.ts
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
- tests/api-integration/project-archive.test.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
