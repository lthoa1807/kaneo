# P1 - Artifacts: i18n union + repo config + CI policy: Git change report

Base SHA: b2d67fe395b26eb7937c7b93f351d0efd0994d86

## git status
```
 M .dockerignore
 M .env.sample
 M .github/ISSUE_TEMPLATE/bug_report.yml
 M .github/ISSUE_TEMPLATE/config.yml
 M .github/workflows/build-images.yml
 M .github/workflows/ci.yml
 M .github/workflows/docker.yml
 M .github/workflows/nightly.yml
 M CHANGELOG.md
 M CONTRIBUTING.md
 M Dockerfile.kaneo
 M README.md
 M charts/kaneo/Chart.yaml
 M docs/feature-development/sync-upstream-2026-12-25/approvals.md
 M docs/feature-development/sync-upstream-2026-12-25/feature-progress.md
 M docs/feature-development/sync-upstream-2026-12-25/state.json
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
D  patches/better-auth@1.7.29.patch
 M renovate.json
?? .github/ISSUE_TEMPLATE/feature_request.yml
?? .github/actions/
?? docs/feature-development/sync-upstream-2026-12-25/execution/
?? docs/feature-development/sync-upstream-2026-12-25/review/p01-diff.md
?? docs/feature-development/sync-upstream-2026-12-25/review/p01-ocr.json
?? docs/feature-development/sync-upstream-2026-12-25/review/p01-review.md
?? patches/better-auth@1.7.30.patch
```

## git diff --stat b2d67fe395b26eb7937c7b93f351d0efd0994d86
```
 .dockerignore                                      |    4 +
 .env.sample                                        |    1 +
 .github/ISSUE_TEMPLATE/bug_report.yml              |    5 -
 .github/ISSUE_TEMPLATE/config.yml                  |    3 -
 .github/workflows/build-images.yml                 |   20 +-
 .github/workflows/ci.yml                           |  347 ++-
 .github/workflows/docker.yml                       |   11 +-
 .github/workflows/nightly.yml                      |    1 -
 CHANGELOG.md                                       |   77 +
 CONTRIBUTING.md                                    |   65 +-
 Dockerfile.kaneo                                   |    8 +-
 README.md                                          |   15 +-
 charts/kaneo/Chart.yaml                            |    4 +-
 .../sync-upstream-2026-12-25/approvals.md          |    8 +-
 .../sync-upstream-2026-12-25/feature-progress.md   |   10 +-
 .../sync-upstream-2026-12-25/state.json            |  271 +-
 i18n/az-AZ.json                                    |   27 +-
 i18n/da-DK.json                                    |   27 +-
 i18n/de-DE.json                                    |   27 +-
 i18n/el-GR.json                                    |   27 +-
 i18n/en-US.json                                    |   27 +-
 i18n/es-ES.json                                    |   27 +-
 i18n/fr-FR.json                                    |   27 +-
 i18n/hi-IN.json                                    |   27 +-
 i18n/id-ID.json                                    |   27 +-
 i18n/it-IT.json                                    |   27 +-
 i18n/ja-JP.json                                    |   27 +-
 i18n/ko-KR.json                                    | 1155 ++++----
 i18n/mk-MK.json                                    |   27 +-
 i18n/nl-NL.json                                    |   27 +-
 i18n/pl-PL.json                                    |   27 +-
 i18n/pt-BR.json                                    |   27 +-
 i18n/ru-RU.json                                    |   27 +-
 i18n/schema.json                                   |   84 +
 i18n/tr-TR.json                                    | 2745 +++++++++---------
 i18n/uk-UA.json                                    | 2967 ++++++++++----------
 i18n/vi-VN.json                                    |   27 +-
 i18n/zh-CN.json                                    |   27 +-
 i18n/zh-TW.json                                    |   27 +-
 patches/better-auth@1.7.29.patch                   |  114 -
 renovate.json                                      |    7 +-
 41 files changed, 4544 insertions(+), 3891 deletions(-)
```

## Files changed (excluding the feature docs directory)
- .dockerignore
- .env.sample
- .github/ISSUE_TEMPLATE/bug_report.yml
- .github/ISSUE_TEMPLATE/config.yml
- .github/ISSUE_TEMPLATE/feature_request.yml
- .github/actions/setup-workspace/action.yml
- .github/workflows/build-images.yml
- .github/workflows/ci.yml
- .github/workflows/docker.yml
- .github/workflows/nightly.yml
- CHANGELOG.md
- CONTRIBUTING.md
- Dockerfile.kaneo
- README.md
- charts/kaneo/Chart.yaml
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
- patches/better-auth@1.7.29.patch
- patches/better-auth@1.7.30.patch
- renovate.json

## Out of expected scope
(none)

## Files already dirty before the phase (baseline, not counted in the phase)
(none)

## Baseline files modified further during the phase (user must decide)
(none)
