# User Flow: plugin-theme-christmas

Input: `requirement-spec.md` v3 (effects layer; G1 re-approval pending). Ngôn ngữ: tiếng Việt; UI copy tiếng Anh.

## Actors & entry points

| Actor | Entry point |
|---|---|
| Member `auto` | Mở app đã đăng nhập; admin bật plugin |
| Member đã chọn On/Off | Mở app; Settings → Preferences → Effects |
| Workspace admin | Settings → Plugins → Christmas |
| Member fallback | Mở app khi plugin vừa bị tắt/xoá, hoặc chuyển workspace |

## State model

Palette và effects là 2 preference độc lập:

| Preference | Value | Ý nghĩa |
|---|---|---|
| `palette` | `kaneo` / `modern` (như hiện tại) | Màu giao diện; không liên quan effects |
| `effects` | `auto` (default) | Theo workspace: plugin bật → effects on, tắt → off |
| | `on` | Luôn bật pack khi pack khả dụng |
| | `off` | Tắt và ghi nhớ (cách "tự tắt") |
| | `plugin:<pluginId>:<effectId>` | Pack cụ thể khi có nhiều pack (dự phòng) |

Effects active = (preference resolve + plugin enabled + bundle loaded + trong `_layout`).

## Flow A — Auto nhận hiệu ứng khi admin bật

1. Admin: Settings → Plugins → Christmas → bật.
2. Member `auto` đang mở app nhận enablement (realtime/refetch).
3. Effects provider set `data-effects="plugin:christmas:christmas"` trên `<html>`.
4. Tuyết phủ toàn viewport, icon ông già Noel ở sidebar/header, viền mảnh quanh nội dung, banner hiện.
5. Palette của member không đổi (Kaneo hoặc Modern vẫn nguyên).

## Flow B — Tự tắt và được nhớ

1. Member mở Preferences → Effects.
2. Chọn Off → hiệu ứng biến mất ngay, `localStorage.effects = off`.
3. Reload: vẫn Off.
4. Admin tắt rồi bật lại plugin: vẫn Off (BR-12).

## Flow C — Bật lại / chọn On

1. Member chọn On → hiệu ứng áp ngay nếu plugin đang bật.
2. Chọn Follow workspace → quay về hành vi auto.

## Flow D — Season end (admin tắt plugin)

1. Admin tắt plugin.
2. Effects biến mất khỏi picker và không còn hiệu ứng cho mọi member.
3. User `auto`/`on` → UI không trang trí; user `off` không đổi.
4. Bật lại → `auto`/`on` tự có lại; `off` vẫn tắt.

## Flow E — Đổi palette / light-dark trong khi bật hiệu ứng

1. Member đang bật Christmas đổi palette Kaneo ↔ Modern hoặc light ↔ dark.
2. Palette đổi đúng như hiện tại; trang trí vẫn hiển thị và đọc được trên nền mới (BR-06).
3. Không có token palette nào bị pack ghi đè.

## Flow F — Chuyển workspace

1. Workspace A bật plugin → hiệu ứng on.
2. Sang workspace B (tắt) → hiệu ứng biến mất, palette giữ nguyên.
3. Quay lại A → hiệu ứng áp lại.

## States to design

| State | Where | Expected |
|---|---|---|
| Không có pack | Preferences | Mục Effects ẩn hoặc hiện "No effects available" (chọn: ẩn) |
| Pack đang load | Preferences | Chưa hiện option; không nháy hiệu ứng |
| Pack load lỗi | Toàn app | Không hiệu ứng, không crash |
| `auto` + plugin bật | Preferences | Radio "Follow workspace" checked + "Currently: on" |
| `on` + plugin tắt | Preferences | Mục Effects ẩn; không hiệu ứng |
| `off` | Toàn app | Không trang trí; banner không render |
| Reduced motion | Toàn app | Không tuyết/animation; icon/viền/banner tĩnh |
| Banner đã đóng | Dashboard | Ẩn tới khi reload |
| Admin chưa bật | Plugins page | Plugin tắt, mô tả hiệu ứng |

## Out of scope flow

Không có effects ở auth/public (BR-09); không đồng bộ thiết bị (BR-04).
