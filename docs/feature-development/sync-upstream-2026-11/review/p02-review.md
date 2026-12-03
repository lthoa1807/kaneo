# P2 review — OCR delegate mode, round 1
Feature: sync-upstream-2026-11 | Date: 2026-12-03 | Phase: P2 (BLOCKED)

**Công cụ:** `ocr delegate preview` + `ocr delegate rule` (delegate mode, v1.14.4,
git 2.34.1 < 2.41 nên chỉ delegate được — warning vô hại). Không dùng `ocr review`
native, không gọi provider ngoài.

**Phạm vi:** 182 file reviewable / 203 tổng, +8849/−2318. Đọc tay 5 file merge
conflict, phần còn lại là upstream nguyên bản.

## Findings

### Blocker

| # | Vị trí | Chuyện gì | Sửa |
|---|---|---|---|
| B1 | `implementation-plan.md` §P2 task 1 | Bước `git checkout upstream/main -- apps/api/src` **xoá âm thầm mọi thay đổi của fork ở file mà upstream không đụng** — 81 file, trong đó 36 file có code fork thật (middleware, notification, custom-field, project controller…). Plan coi 13 file conflict là toàn bộ bề mặt xung đột, nhưng `checkout` đường dẫn **không** phải merge: nó ghi đè cả file upstream giữ nguyên. Làm đúng nguyên văn plan = mất tính năng fork mà CI vẫn xanh (vì code fork biến mất cùng import của nó). | Không sửa plan đã duyệt; đã bù bằng restore. **Plan cần change entry** ghi rõ bước nào thay thế. |

### High

| # | Vị trí | Chuyện gì | Sửa |
|---|---|---|---|
| H1 | `apps/api/src/integrations/{schema,event-schemas}.ts` | **Hai nguồn sự thật song song**: upstream tách `event-schemas.ts`, fork đã có `schema.ts`; cả hai cùng export `integrationEventToggles` + `genericWebhookEventToggles`. 10 file import từ `schema.ts`, 9 file từ `event-schemas.ts`. Key set hiện giống nhau nhưng `schema.ts` có thêm `telegramEventToggles.intakeRequestCreated`. Sửa một bên mà quên bên kia = route nhận `400` chỉ ở một nhánh. | P5 gộp về `event-schemas.ts`, xoá bản trùng; `telegramEventToggles` thành export duy nhất của fork. |
| H2 | `apps/api` gate | `tsc` còn **45 lỗi, 100% trace về 2 package chưa có trong worktree** (`@kaneo/plugin-sdk`, `@kaneo/plugin-loader`, thuộc P3) + type `ToolRegistrar` của `@kaneo/mcp`. P2 không thể xanh trước P3: 22 lỗi missing-module + 16 implicit-any cascade + 7 do type mất. | Quyết định reorder hay defer — đang chờ người dùng. |

### Medium

| # | Vị trí | Chuyện gì | Sửa |
|---|---|---|---|
| M1 | `implementation-plan.md` §P2 task 3 | Plan bảo thêm `/config` vào `authenticated-routes.ts`. Upstream **đã** mount `/config` trong `index.ts` (public, trước auth middleware). Làm theo plan sinh mount trùng — TS2783 bắt được (`'configApi' is specified more than once`). | Không thêm; ghi deviation. |
| M2 | `apps/api/src/mcp/tools.ts:27` | `config.annotations` không có trong type `ToolRegistrar` của `@kaneo/mcp`. Fix thuộc `packages/mcp` (P3 scope), không phải api. Nếu P3 chỉ copy `packages/` mà không sửa type này, lỗi còn lại sau P3. | P3 phải thêm `annotations?` vào type `ToolRegistrar`. |
| M3 | `apps/api/src/plugins/telegram/config.ts:14,81` | Đã thêm `intakeRequestCreated` vào `telegramEventKeys` **và** `defaultTelegramEvents: true`. Hệ quả người dùng thấy: integration Telegram đã kết nối sẽ bắt đầu gửi thông báo intake **mà không cần lưu lại**. Đúng thiết kế (EC-07) nhưng phải nằm trong PR description. | Ghi PR description khi mở PR. |

## Đã kiểm bằng máy, không phải đọc mắt

| Check | Kết quả |
|---|---|
| **Mất code fork?** `comm` giữa file khác HEAD và file upstream đã sửa | **rỗng** — không file nào bị đổi mà upstream không đổi, tức không còn chỗ nào bị `checkout` đè |
| Conflict marker trong `apps/api` | **0** |
| Import trỏ tới 2 module đã xoá (`session-lock-budget`, `integrations/response`) | **0** |
| Mount vs return trong `authenticated-routes.ts` | **35 mount / 35 return**, không lệch, không trùng |
| `const xApi` không được return | **none** — mọi route mount đều có trong object trả về |
| Route mount trỏ tới file không tồn tại | **none** |
| Key trùng trong `workspaceAccess` | **none** |
| `fromIntakeRequest` / `fromProjectField` của fork | có, mỗi cái 1 định nghĩa; `RESOURCE_NOT_FOUND` đủ 2 message |
| `handleIntakeRequestCreated` trong `plugins/telegram/events.ts` | có, helper `getIntakeRequestUrl` + `describeRequester` mỗi cái định nghĩa 1 lần, không trùng tên với hàm upstream |
| `LookupResource` union | có `intakeRequest` + `projectField` |
| `apps/api/package.json` | = upstream, khai báo `@kaneo/plugin-{sdk,loader}`, `@kaneo/gantt`, `semver`, better-auth 1.7.27 |
| Lint + format scoped | `vp check src` → **1045 file, 0 warning** |
| Typecheck | exit 1, **45 lỗi**, đã phân loại ở H2 |

## Ponytail review — phần nội dung

1. **B1 là thứ đáng giá nhất của lượt này.** Nó không phải lỗi code mà là lỗi *phương pháp*: 13 file conflict là bề mặt xung đột của `git merge`, không phải bề mặt thay đổi của `git checkout <ref> -- <dir>`. Nếu P3/P4 lặp lại đúng câu lệnh đó cho `packages/` và `apps/web/`, cùng lỗi tái diễn. **P3 và P4 phải dùng cùng cách: checkout rồi restore `comm -23` fork-owned.**
2. **H1 nên xử ở P5, không phải thêm bây giờ.** Xoá `integrations/schema.ts` ngay trong P2 sẽ kéo 10 file import ra khỏi scope P2. Ghi debt, để P5 gộp một lần.
3. **Không thêm abstraction nào.** 5 file merge tay đều là union cơ học; không tạo helper mới, không đổi shape, không “nhân tiện” refactor. `git checkout HEAD -- <81 path>` là thao tác path-level, không đụng branch, không discard gì — nghịch đảo của chính lệnh plan đã duyệt.
4. **Plan P2/P5 mô tả thiếu bề mặt semantic.** Plan để P5 xử 6 file; thực tế P2 phải xử thêm 4 file nữa (`utils/workspace-access-middleware.ts`, `plugins/telegram/{config,events}.ts`, `telegram-integration/schema.ts`). P5 vẫn cần cho phần `integrations/*` union + `create-task`/`move-project`.

## Chưa kiểm chứng được

- `tsc` xanh: chờ P3 mang `packages/plugin-sdk` + `plugin-loader` về (H2).
- Runtime/unit test của api: mọi test nằm ở `tests/api/**` (P3 scope) và app hiện không import được 2 package trên, nên không chạy được trước P3.
- `fork-ci.yml`: chưa push (P2 chưa commit).
