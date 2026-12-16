# P2 - Preferences effects, data-effects and seasonal banner: Git change report

Base SHA: 040928dd51fbd5e55bafd2e92be9fe9d01eecc2b

## git status
```
 M apps/web/src/components/common/layout.tsx
 M apps/web/src/components/settings/preferences/preferences-page.tsx
 M apps/web/src/components/workspace-switcher.tsx
 M apps/web/src/store/user-preferences.ts
 M i18n/az-AZ.json
 M i18n/da-DK.json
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
 M i18n/schema.json
 M i18n/tr-TR.json
 M i18n/uk-UA.json
 M i18n/vi-VN.json
 M i18n/zh-CN.json
 M i18n/zh-TW.json
?? apps/web/src/components/seasonal-banner/
?? apps/web/src/components/settings/preferences/effects-row.test.tsx
?? apps/web/src/components/settings/preferences/effects-row.tsx
?? apps/web/src/hooks/use-effects.ts
?? apps/web/src/store/effects-preference.test.ts
?? apps/web/src/store/effects-preference.ts
?? docs/feature-development/plugin-theme-christmas/
```

## git diff --stat 040928dd51fbd5e55bafd2e92be9fe9d01eecc2b
```
 apps/web/src/components/common/layout.tsx          | 10 ++++--
 .../settings/preferences/preferences-page.tsx      |  2 ++
 apps/web/src/components/workspace-switcher.tsx     |  5 ++-
 apps/web/src/store/user-preferences.ts             | 21 +++++++++++++
 i18n/az-AZ.json                                    | 11 ++++++-
 i18n/da-DK.json                                    | 11 ++++++-
 i18n/de-DE.json                                    | 11 ++++++-
 i18n/el-GR.json                                    | 11 ++++++-
 i18n/en-US.json                                    |  9 ++++++
 i18n/es-ES.json                                    | 11 ++++++-
 i18n/fr-FR.json                                    | 11 ++++++-
 i18n/hi-IN.json                                    | 11 ++++++-
 i18n/id-ID.json                                    | 11 ++++++-
 i18n/it-IT.json                                    | 11 ++++++-
 i18n/ja-JP.json                                    | 11 ++++++-
 i18n/ko-KR.json                                    | 11 ++++++-
 i18n/mk-MK.json                                    | 11 ++++++-
 i18n/nl-NL.json                                    | 11 ++++++-
 i18n/pl-PL.json                                    | 11 ++++++-
 i18n/pt-BR.json                                    | 11 ++++++-
 i18n/ru-RU.json                                    | 11 ++++++-
 i18n/schema.json                                   | 36 ++++++++++++++++++++++
 i18n/tr-TR.json                                    | 11 ++++++-
 i18n/uk-UA.json                                    | 11 ++++++-
 i18n/vi-VN.json                                    | 11 ++++++-
 i18n/zh-CN.json                                    | 11 ++++++-
 i18n/zh-TW.json                                    | 11 ++++++-
 27 files changed, 290 insertions(+), 24 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/common/layout.tsx
- apps/web/src/components/settings/preferences/preferences-page.tsx
- apps/web/src/components/workspace-switcher.tsx
- apps/web/src/store/user-preferences.ts
- i18n/az-AZ.json
- i18n/da-DK.json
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
- apps/web/src/components/seasonal-banner/seasonal-banner.test.tsx
- apps/web/src/components/seasonal-banner/seasonal-banner.tsx
- apps/web/src/components/settings/preferences/effects-row.test.tsx
- apps/web/src/components/settings/preferences/effects-row.tsx
- apps/web/src/hooks/use-effects.ts
- apps/web/src/store/effects-preference.test.ts
- apps/web/src/store/effects-preference.ts

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
