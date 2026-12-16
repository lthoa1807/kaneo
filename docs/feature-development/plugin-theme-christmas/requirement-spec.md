# Requirement Specification: plugin-theme-christmas
Version: 3 | Status: DRAFT

## 1. Goal and context

Kaneo hiện có 2 palette core (`kaneo`, `modern`) định nghĩa bằng CSS token trong `apps/web/src/index.css`, người dùng chọn trong Preferences và lưu ở `localStorage` (`user-preferences.palette`). Việc thêm palette mới phải sửa core.

Mục tiêu: mở extension point **effects** cho plugin web, để một plugin (christmas là pack đầu tiên) đóng gói được **lớp hiệu ứng trang trí** phủ lên giao diện hiện tại, **không đổi màu palette**. Người dùng chọn **hiệu ứng theo workspace / bật / tắt** độc lập với palette (Kaneo/Modern); lựa chọn per-user, lưu `localStorage`. Admin workspace bật/tắt plugin theo cơ chế enablement sẵn có.

Hiệu ứng christmas gồm: tuyết rơi phủ toàn app, icon ông già Noel ở sidebar/header, viền trang trí mảnh quanh vùng nội dung, và banner chúc mừng đóng được.

## 2. User stories

- As a workspace admin, I want to enable the Christmas effects plugin for my workspace, so that members who never chose effects get them automatically and can turn them off themselves.
- As a workspace admin, I want to disable the plugin again, so that decorations stop without changing my members' palette or their saved choice.
- As a signed-in member, I want to turn Christmas decorations on or off independently of my palette, so that I can keep the exact colors I use today.
- As a signed-in member, I want my effects choice to apply immediately and survive reloads, so that I do not have to set it again.
- As a member who prefers reduced motion, I want the snowfall to stop automatically, so that the decorations do not make the app uncomfortable.
- As a plugin author, I want to declare a decoration pack (identity, preview, scoped CSS, banner metadata) through the plugin SDK, so that I can ship seasonal effects without patching Kaneo core.
- As a member, I want a disabled or unavailable effect pack to fall back to a clean, undecorated UI, so that a missing plugin never breaks the app.

## 3. Actors and roles

- **Workspace admin**: bật/tắt plugin trong workspace (quyền plugin hiện có).
- **Workspace member**: chọn hiệu ứng `auto` / `on` / `off`; lựa chọn lưu trên browser hiện tại. Palette vẫn chọn riêng như hiện tại.
- **Plugin author**: khai báo decoration pack qua `@kaneo/plugin-sdk` web config.
- **Anonymous visitor** (trang auth, public project): không thuộc phạm vi effects — không hiệu ứng.

## 4. Business rules

| ID | Rule |
|---|---|
| BR-01 | Palette core (`kaneo`, `modern`) giữ nguyên hoàn toàn: hành vi, CSS token và danh sách chọn không đổi. Hiệu ứng plugin **không được override** bất kỳ color token nào. |
| BR-02 | Decoration pack chỉ khả dụng khi plugin đó **được bật ở workspace hiện tại** và web bundle load thành công. |
| BR-03 | Plugin effects là plugin không official → mặc định tắt; admin workspace phải bật (`resolvePluginEnabled`: `stored ?? official`). |
| BR-04 | Lựa chọn hiệu ứng là per-user và per-browser: lưu trong `localStorage` (`user-preferences.effects`), không đồng bộ server. Giá trị mặc định là `auto`; `off` là lựa chọn cụ thể và được nhớ. |
| BR-05 | Effect id của plugin phải namespace theo plugin (`plugin:<pluginId>:<effectId>`); giá trị lạ normalize về `auto`. |
| BR-06 | Trang trí phải đọc được trên **cả palette sáng và tối** (Kaneo và Modern, light/dark) mà không đổi màu nền/text/control. Màu trang trí tự chọn độ tương phản đủ thấy, không phá contrast hiện có. |
| BR-07 | Khi hiệu ứng tắt hoặc không có pack nào: UI phải giống hệt trước feature (không overlay, không icon, không viền, không banner). |
| BR-08 | Hiệu ứng không khả dụng ở ngữ cảnh hiện tại (plugin tắt, load lỗi, ngoài `_layout`) → không hiệu ứng; lựa chọn đã lưu được giữ và tự áp lại khi khả dụng. Không báo lỗi, không crash. |
| BR-09 | Trang auth và public project không mount plugin host nên không có hiệu ứng; chúng giữ nguyên palette. |
| BR-10 | Tuyết và mọi animation của pack phải tự tắt khi `prefers-reduced-motion: reduce`; trang trí là thuần trình bày (`aria-hidden`), không chặn click/focus. |
| BR-11 | Khi admin bật plugin, user ở trạng thái `auto` nhận hiệu ứng ngay mà không cần thao tác. User đã chọn `off` giữ nguyên; `off` là cách "tự tắt" và được nhớ. |
| BR-12 | Bật/tắt plugin không được ghi đè lựa chọn `on`/`off` đã lưu của member; chỉ user `auto` mới đổi theo workspace. |
| BR-13 | Hiệu ứng không được đổi layout, spacing, kích thước/vị trí control, hay thứ tự tab; chỉ thêm lớp trang trí ngoài nội dung. |
| BR-14 | Một pack active tại một thời điểm; nhiều pack từ nhiều plugin không được cùng áp lên một user. |

## 5. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | `@kaneo/plugin-sdk` web config nhận contribution `effects`: mỗi pack có `id`, label/description (literal hoặc key dịch qua translations của plugin), màu preview trang trí cho light/dark (để render swatch), `defaultForWorkspace`, và metadata banner (title/body/nhãn nút). | Must |
| FR-02 | CSS của pack đi kèm stylesheet plugin, chỉ áp dụng dưới selector của pack đang active (ví dụ `:root[data-effects="plugin:christmas:christmas"]`); không override token palette, không style global ngoài phạm vi đó. | Must |
| FR-03 | Web plugin host gom effect pack từ các plugin đã bật và đã load ở workspace hiện tại; không lộ pack của plugin bị tắt hoặc workspace khác. | Must |
| FR-04 | Preferences → Appearance giữ nguyên mục chọn palette (Kaneo/Modern) và thêm mục riêng "Effects" cho các pack khả dụng, với 3 lựa chọn: Follow workspace (`auto`) / On / Off. | Must |
| FR-05 | Đổi lựa chọn effects áp dụng ngay và persist vào `localStorage`; reload giữ nguyên. Palette không bị ảnh hưởng. | Must |
| FR-06 | Theme provider đặt thuộc tính effects trên `<html>` cho toàn app đã đăng nhập (`_layout`); palette attribute vẫn do logic hiện tại quyết định. | Must |
| FR-07 | Pack christmas gồm: (a) tuyết rơi phủ **toàn bộ viewport** thấy được trên cả nền sáng và tối; (b) icon ông già Noel ở khu vực sidebar/header; (c) viền trang trí mảnh quanh vùng nội dung chính; (d) banner chúc mừng đóng được; (e) ông già Noel cưỡi tuần lộc chuyển động đi qua logo workspace; (f) dây trang trí (garland) ở hai góc dưới màn hình. | Must |
| FR-08 | Tuyết và animation tắt khi `prefers-reduced-motion: reduce`; banner đóng được bằng chuột và bàn phím, trạng thái đóng theo phiên (không persist). | Must |
| FR-09 | Admin bật/tắt plugin qua màn hình plugin hiện có; tắt plugin thì effects biến mất khỏi picker của mọi member và UI trở lại không trang trí. | Must |
| FR-10 | Pack không khả dụng → không hiệu ứng (BR-08) mà không đổi giá trị đã lưu; khi plugin bật lại, hiệu ứng tự áp lại. | Must |
| FR-11 | Chuỗi UI của picker (tên/mô tả pack, banner) lấy từ translations của plugin, fallback literal tiếng Anh; core chỉ sở hữu key "Effects", "Follow workspace", "On", "Off". | Should |
| FR-12 | Swatch preview của pack lấy từ màu preview khai báo, không phụ thuộc palette đang active, và **không** đổi màu UI thật. | Must |
| FR-13 | Danh sách effect pack cập nhật khi enablement workspace thay đổi (realtime hoặc refetch), không cần reload. | Should |
| FR-14 | Banner chỉ render khi pack đang active; control bật/tắt banner chỉ có tác dụng khi có hiệu ứng và được disable kèm giải thích khi không có. | Must |

## 6. Non-functional requirements

- **Hiệu năng**: tuyết không gây re-render React, không layout shift; CSS overlay `pointer-events:none; contain:strict`, animation transform-only, không thêm network request ngoài stylesheet plugin.
- **Accessibility**: trang trí `aria-hidden`, không nằm trong thứ tự tab, không chặn click; reduced motion tôn trọng (BR-10); contrast hiện có của app không bị giảm bởi overlay (overlay opacity giới hạn, không phủ lên text).
- **Tương thích**: palette Kaneo/Modern không đổi một pixel; preference cũ vẫn migrate (thêm key `effects` mặc định `auto`); không thêm dependency runtime.
- **Bảo mật**: plugin vẫn là code được cài (trusted); effect id được kiểm tra/namespace trước khi dùng làm attribute/selector.
- **Vận hành**: `DISABLE_PLUGINS=true` hoặc plugin không khai báo → app không trang trí, chạy bình thường.
- **i18n**: key core mới nằm trong `i18n/en-US.json`; chuỗi riêng của pack nằm trong translations của plugin.

## 7. Edge cases

1. User `auto`, admin bật plugin → tuyết/icon/viền/banner xuất hiện ngay, không reload.
2. User đang bật hiệu ứng, admin tắt plugin → trang trí biến mất, UI như trước feature; bật lại → tự áp lại.
3. User đã "tự tắt" (`off`), admin tắt rồi bật lại plugin → vẫn không hiệu ứng.
4. Plugin load lỗi → không hiệu ứng, không crash, không lỗi UI.
5. User chuyển workspace A (plugin bật) → B (tắt): hiệu ứng biến mất ở B, trở lại ở A.
6. Hai plugin cùng khai báo effect id giống nhau → namespace, không đè.
7. User đổi palette (Kaneo ↔ Modern) hoặc light/dark trong khi bật hiệu ứng → palette đổi đúng, trang trí vẫn hiển thị đọc được trên nền mới.
8. OS bật reduced motion khi app đang mở → tuyết dừng ngay, không cần reload.
9. Banner đã đóng, reload → banner hiện lại (theo phiên).
10. `localStorage` có giá trị effects lạ → normalize `auto`.
11. Trang auth/public project, hoặc `_layout` chưa có workspace → không hiệu ứng, không lỗi.
12. Tắt hiệu ứng → không còn overlay/icon/viền/banner; so sánh ảnh chụp phải trùng UI gốc.

## 8. Acceptance criteria

| ID | Verifiable criterion | Linked FR |
|---|---|---|
| AC-01 | Preferences có palette (Kaneo/Modern) và Effects (Follow workspace/On/Off) tách biệt; đổi effects không đổi palette đang chọn. | FR-04, FR-05, BR-01 |
| AC-02 | Bật Christmas: tuyết phủ toàn viewport thấy được ở cả nền sáng và tối; icon ông già Noel ở sidebar/header; viền mảnh quanh nội dung; ông già Noel cưỡi tuần lộc chạy qua logo; dây trang trí ở 2 góc dưới; banner hiện. | FR-07 |
| AC-03 | Màu nền/text/control/board giống hệt trước feature ở cả 4 tổ hợp palette×light/dark; chỉ có lớp trang trí. | BR-01, BR-06, FR-02 |
| AC-04 | `prefers-reduced-motion: reduce` → không tuyết/animation; banner vẫn hiện và đóng được bằng bàn phím. | FR-08, BR-10 |
| AC-05 | Admin tắt plugin → trang trí biến mất, picker ẩn pack; bật lại → user `auto`/`on` tự có lại, user `off` vẫn tắt. | FR-09, FR-10, BR-12 |
| AC-06 | Bundle lỗi → app dùng được, không crash, không trang trí. | FR-10, NFR Vận hành |
| AC-07 | `localStorage` effects lạ → `auto`; thiếu key → `auto` (không có hiệu ứng khi plugin tắt). | BR-05, FR-05 |
| AC-08 | Hai pack trùng id không đè style; chỉ một pack active. | BR-05, BR-14 |
| AC-09 | Auth và public project không bị ảnh hưởng. | BR-09 |
| AC-10 | Test tự động: normalize effect id lạ, lọc pack theo enablement, parse contribution `effects`, và tắt hiệu ứng thì không set attribute/hiệu ứng. | FR-01, FR-03, FR-10 |
| AC-11 | User chưa chọn (không có key) nhận hiệu ứng khi admin bật; chọn Off → reload vẫn Off, admin toggle lại vẫn Off. | BR-11, BR-12, FR-04 |
| AC-12 | Banner toggle chỉ enabled khi pack active; khi không có hiệu ứng thì disabled kèm lý do. | FR-14 |

## 9. Out of scope

- Đồng bộ lựa chọn theo tài khoản/server (DB, API, migration) — dùng `localStorage`.
- Theme/pack chỉnh màu palette, theme editor, upload theme, marketplace, cài plugin từ UI.
- Áp dụng hiệu ứng ở trang auth và public project (BR-09).
- Toggle riêng cho từng hiệu ứng con (tuyết / icon / viền / banner) — một pack bật là có đủ; banner có nút đóng.
- Tự động bật theo mùa/lịch, nhắc nhở, pack holiday khác.
- Mobile app (Expo).
- Admin ép hiệu ứng cho member, hoặc hiệu ứng theo workspace (lựa chọn là per-user).
- Sửa palette core `kaneo`/`modern`, hoặc đổi màu app theo mùa.

## 10. Open questions

Không còn câu hỏi mở. Quyết định chốt ngày 2026-12-15 trong chat.

## 11. Change history

| Version | Date | Reason | Impact |
|---|---|---|---|
| 1 | 2026-12-15 | Spec khởi tạo từ yêu cầu "plugin add theme, bật theme christmas, mỗi user chọn Mặc định/custom" | Baseline G1 |
| 2 | 2026-12-15 | Feedback G1: admin bật plugin → user chưa chọn được áp tự động; lựa chọn tắt được nhớ; bổ sung skill UX/UI cho S2 | BR/FR/AC auto + D9-D10 |
| 3 | 2026-12-15 | Feedback G2: giữ nguyên màu hiện tại, Christmas chỉ là lớp hiệu ứng; thêm tuyết full app, icon ông già Noel sidebar/header, viền trang trí; palette tách khỏi effects | Đổi mô hình theme → effect pack; BR/FR/AC viết lại; S2 design + prototype làm lại |

## 12. Decisions from discovery (chat, 2026-12-15)

| # | Decision | Recorded from |
|---|---|---|
| D1 | Feature slug `plugin-theme-christmas`, profile `full` (có S2) | User chọn "Chuyển sang full (Recommended)" |
| D2 | Lưu lựa chọn ở `localStorage`, không thêm DB/API per-user | User chọn "localStorage như hiện tại (Recommended)" |
| D3 | ~~Theme có color tokens + hiệu ứng~~ → **sửa ở v3**: chỉ là lớp hiệu ứng, không đổi màu | User feedback G2: "app bị đổi sang màu hồng? giữ mầu hiện tại được không, chỉ thêm hiệu ứng" |
| D4 | Admin workspace bật plugin; pack chỉ hiện khi plugin bật | User chọn "Admin workspace bật plugin (Recommended)" |
| D5 | Trang trí hoạt động trên cả light và dark, tôn trọng light/dark/system | User chọn "Có light + dark (Recommended)" |
| D6 | Hiệu ứng chỉ áp dụng trong app đã đăng nhập; auth/public giữ nguyên | User chọn "Chỉ trong app (Recommended)" |
| D7 | ~~Pack nằm chung danh sách palette~~ → **sửa ở v3**: palette giữ nguyên, Effects là mục riêng | User feedback G2 + chọn "Lớp hiệu ứng độc lập (Recommended)" |
| D8 | Không có toggle riêng cho từng hiệu ứng; a11y tự xử lý (reduced motion, banner đóng được) | User chọn "Một theme, tự xử lý a11y (Recommended)" |
| D9 | User `auto` (chưa chọn) nhận hiệu ứng khi admin bật; `off` là tự tắt và được nhớ | Feedback G1 + chọn "Auto cho user chưa chọn", "Lưu lựa chọn tắt" |
| D10 | S2 dùng `senior-ux-control`, `ui-ux-pro-max` + `hallmark`; `modern-web-guidance` không có | Feedback G1 |
| D11 | Tuyết rơi phủ toàn app và phải thấy được ở cả nền sáng/tối | User: "chưa thấy hiệu ứng tuyết rơi cho full app" + "bổ sung hiệu ứng tuyết rơi" |
| D12 | Icon ông già Noel đặt ở sidebar/header | User chọn "Icon ông già Noel ở sidebar/header" |
| D13 | Giữ viền trang trí mảnh quanh vùng nội dung | User chọn "Có, viền mảnh quanh nội dung (Recommended)" |
| D14 | Banner chỉ có tác dụng khi hiệu ứng active; control phải disable rõ ràng khi không | User feedback G2: "chưa thấy khác nhau của option banner visible" |
| D15 | Ông già Noel cưỡi tuần lộc chuyển động đi qua logo workspace (sidebar) | User feedback G2 v2: "tạo hiệu ứng ông già noel cưỡi tuần lộc chuyển động đi qua logo" |
| D16 | Dây trang trí (garland) ở hai góc dưới màn hình | User feedback G2 v2: "cần thêm 1 vài khung trang trí ở các góc dưới màn hình (dạng dây trang trí)" |
