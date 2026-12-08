# P3 brief: Packages, plugin system, infra, tests

Feature: sync-upstream-2026-11 | Base: 6af06fb7d | Scope: packages/**, plugins/**, examples/**, catalog/**, tests/**, apps/{mobile,site,docs}/**, .github/**, scripts/**, deploy/**, charts/**, Dockerfile.kaneo, compose.yml, package.json, pnpm-lock.yaml, pnpm-workspace.yaml, root docs, .trufflehog-exclude

## P3 - Packages, plugin system, infra, tests

### Objective

Đưa plugin system và hạ tầng của upstream vào, để P4 build được trên đó.

### Scope

`packages/**`, `plugins/**`, `examples/**`, `catalog/**`, `tests/**`,
`apps/mobile/**`, `apps/site/**`, `apps/docs/**`, `.github/**`, `scripts/**`,
`deploy/**`, `charts/**`, `Dockerfile.kaneo`, `compose.yml`, `package.json`,
`pnpm-lock.yaml`, `pnpm-workspace.yaml`, `README.md`, `CONTRIBUTING.md`,
`ENVIRONMENT_SETUP.md`, `.trufflehog-exclude`

### Dependencies

P2.

### Tasks

- [ ] `git checkout upstream/main -- packages plugins examples catalog tests apps/mobile apps/site apps/docs scripts deploy charts .github`
- [ ] `git rm` các file upstream xoá ngoài `apps/web`:
      `tests/api/database/session-lock-budget.test.ts`
- [ ] **Không đụng** 3 workflow riêng của fork: `.github/workflows/fork-ci.yml`,
      `fork-images.yml`, `uat-image.yml` (`git checkout upstream/main -- .github`
      không xoá file upstream không có, nhưng kiểm lại sau khi chạy)
- [ ] Nhận `package.json` + `pnpm-lock.yaml` của upstream; `pnpm install`
- [ ] Kiểm `apps/docs/openapi.json` **không** thuộc lớp này (P5 sở hữu)

### Expected Files

- như Scope

### Acceptance Criteria

- AC-12 một phần: `pnpm lint` scoped chạy local; job `check` của `fork-ci.yml` chạy `pnpm lint` toàn repo trên CI
- `pnpm install` sạch với lockfile của upstream

### Test Requirements

- `pnpm install`
- `pnpm lint` scoped trên `packages/plugin-sdk`, `packages/plugin-loader`, `plugins/gantt`
- test của `packages/plugin-sdk`

### Risk Assessment

Plugin system upstream là WIP (BR-09): build xanh là đủ, không kỳ vọng hoàn chỉnh.
Nếu `--frozen-lockfile` fail → dừng, báo, không tự nâng version (BR-06).

### Rollback / Migration

Không đụng DB.

---

