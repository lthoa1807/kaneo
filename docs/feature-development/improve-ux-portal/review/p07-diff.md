# P7 - Route guard and shell accessibility: Git change report

Base SHA: 9017f246c70b792b211a08ca010e923bd2be2e63

## git status
```
 M apps/web/src/components/intake/guest-request-detail.tsx
 M apps/web/src/components/intake/staff-request-detail.tsx
 M apps/web/src/components/project/views/project-scope-link.tsx
 M apps/web/src/components/project/views/project-scope-toggle.tsx
 M apps/web/src/components/theme-toggle-dropdown.tsx
 M apps/web/src/components/ui/sidebar.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace.tsx
 M apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/members.tsx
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
?? apps/web/src/components/intake/guest-route-guard.test.tsx
?? apps/web/src/components/intake/guest-route-guard.tsx
?? apps/web/src/components/intake/request-unavailable.tsx
?? docs/feature-development/improve-ux-portal/execution/p07.md
?? docs/feature-development/improve-ux-portal/review/p07-ocr.json
?? docs/feature-development/improve-ux-portal/review/p07-review.md
```

## git diff --stat 9017f246c70b792b211a08ca010e923bd2be2e63
```
 .../src/components/intake/guest-request-detail.tsx |   6 +
 .../src/components/intake/staff-request-detail.tsx |  12 +
 .../project/views/project-scope-link.tsx           |   4 +-
 .../project/views/project-scope-toggle.tsx         |   2 +-
 apps/web/src/components/theme-toggle-dropdown.tsx  |  12 +-
 apps/web/src/components/ui/sidebar.tsx             |   9 +-
 .../dashboard/settings/workspace.tsx               |  13 +-
 .../dashboard/workspace/$workspaceId/members.tsx   |  12 +-
 .../improve-ux-portal/approvals.md                 |   2 +-
 .../improve-ux-portal/feature-progress.md          |  10 +-
 .../improve-ux-portal/state.json                   | 343 +++++++++++----------
 i18n/az-AZ.json                                    |  10 +-
 i18n/de-DE.json                                    |  10 +-
 i18n/el-GR.json                                    |  10 +-
 i18n/en-US.json                                    |  10 +-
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
 32 files changed, 408 insertions(+), 227 deletions(-)
```

## Files changed (excluding the feature docs directory)
- apps/web/src/components/intake/guest-request-detail.tsx
- apps/web/src/components/intake/staff-request-detail.tsx
- apps/web/src/components/project/views/project-scope-link.tsx
- apps/web/src/components/project/views/project-scope-toggle.tsx
- apps/web/src/components/theme-toggle-dropdown.tsx
- apps/web/src/components/ui/sidebar.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/settings/workspace.tsx
- apps/web/src/routes/_layout/_authenticated/dashboard/workspace/$workspaceId/members.tsx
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
- apps/web/src/components/intake/guest-route-guard.test.tsx
- apps/web/src/components/intake/guest-route-guard.tsx
- apps/web/src/components/intake/request-unavailable.tsx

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
