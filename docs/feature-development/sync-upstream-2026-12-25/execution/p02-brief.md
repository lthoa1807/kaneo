# P2 brief - Packages, plugins, scripts, mobile, docs, site + lockfile

### Objective
Đưa thay đổi upstream ngoài `apps/api`/`apps/web` vào và regenerate lockfile để
API/web có dependency đúng trước khi merge code.

### Scope
`packages/**`, `plugins/**`, `examples/**`, `catalog/**`, `scripts/**`,
`apps/mobile/**`, `apps/site/**`, `apps/docs/core/**`, `apps/docs/docs.json`,
`apps/api/package.json`, `apps/web/package.json`, `package.json`,
`pnpm-workspace.yaml`, `pnpm-lock.yaml`

### Dependencies
P1.

### Tasks
- [ ] Áp thay đổi upstream cho các path trên; giữ file fork sở hữu
      (`plugins/christmas`, `scripts/stack`, `docs/feature-development` không đụng).
- [ ] `packages/permissions`, `packages/cli`, `packages/mcp`,
      `packages/plugin-loader`, `packages/plugin-sdk`: nhận thay đổi upstream, giữ
      effects contribution của fork.
- [ ] `plugins/gantt/src/web/translations/{ko-KR,tr-TR,uk-UA}.ts`: nhận bản dịch upstream.
- [ ] `package.json`/`pnpm-workspace.yaml`: nhận bump version + override (minimatch,
      glob, node-forge, mongodb 7.8.0, …); không nâng thêm ngoài merge.
- [ ] `pnpm-lock.yaml`: giải conflict bằng `pnpm install` (không sửa tay).

### Expected Files
Các path trong scope trên.

### Acceptance Criteria
AC-02 (giới hạn path P2), AC-03 (không xoá file fork), AC-07

### Test Requirements
- `pnpm install --frozen-lockfile` exit 0.
- `pnpm --filter @kaneo/permissions test` pass.
- `pnpm --filter @kaneo/plugin-sdk test` (hoặc package chứa test effects) pass.
- `pnpm exec vp check <file vừa đổi>` (scoped, không repo-wide).
- Mobile: `pnpm --filter @kaneo/mobile typecheck` — chạy local nếu RAM ≥ 2 GB, không
  thì để job `check` của CI.

### Risk Assessment
- Lockfile resolve tay/máy khác nhau → regenerate bằng `pnpm install`, kiểm
  `--frozen-lockfile`.
- `pnpm-workspace.yaml` merge dễ mất override của fork → diff từng dòng override.
- `plugins/christmas` là của fork: xác nhận `plugins/**` merge không xoá.

### Rollback / Migration
Không chạm DB. Revert commit P2 độc lập.
