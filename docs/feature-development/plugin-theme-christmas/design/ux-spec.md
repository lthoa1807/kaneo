# UX Spec: plugin-theme-christmas (v2 — effects layer)

## 1. UX decisions

| ID | Decision | Why |
|---|---|---|
| UX-01 | Palette giữ nguyên mục hiện có (Kaneo/Modern). Effects là mục **riêng**, ngay dưới palette trong Appearance. | User giữ màu đang dùng; hai lựa chọn không trói nhau. |
| UX-02 | Effects có 3 lựa chọn: **Follow workspace** / **On** / **Off** (radio). | `auto` cho người mới, On/Off rõ ràng và đảo ngược được. |
| UX-03 | Dưới "Follow workspace" có dòng "Currently: on/off" theo hiệu ứng đang áp thực tế. | User biết ngay mục đang chọn có hiệu lực thật hay không. |
| UX-04 | Mục Effects chỉ hiện khi workspace có pack khả dụng (plugin bật + load xong). Không có pack → ẩn cả mục. | Tránh control vô nghĩa. |
| UX-05 | Banner có "Change effects" (mở Preferences) + "Dismiss"; đóng bằng phím. Chỉ render khi hiệu ứng active. | Biến "tự tắt" thành 1 click. |
| UX-06 | Banner dismiss theo phiên, không ghi preference. | Không thêm state. |
| UX-07 | Trang Plugins mô tả: bật plugin sẽ thêm hiệu ứng cho member chưa chọn, không đổi màu giao diện; member đổi lại được. | Admin biết hệ quả (chỉ trang trí). |
| UX-08 | Fallback im lặng: pack không khả dụng → không trang trí, không toast. | Plugin không được làm hỏng UI. |
| UX-09 | Reduced motion theo OS, không thêm toggle trong app. | Đã có BR-10. |
| UX-10 | Preview swatch của pack dùng màu preview khai báo (đỏ/xanh/kim tuyến), **không** phải màu đang active. | Cho thấy pack là lớp trang trí, không phải palette. |
| UX-11 | Không thêm nút "reset"; chọn "Follow workspace" là reset. | Ít control hơn. |
| UX-12 | Toggle "banner visible" trong prototype chỉ enabled khi hiệu ứng active; khi không, disable + giải thích. | Tránh control trông như không có tác dụng. |

## 2. User action completeness

| Action | Ai | Discoverable | Reversible? | Phản hồi |
|---|---|---|---|---|
| Nhận hiệu ứng tự động | Member `auto` | Không cần thao tác; banner + Effects "Currently: on" | Chọn Off hoặc Follow workspace | Hiệu ứng hiện ngay |
| Tự tắt hiệu ứng | Member | Banner "Change effects" + Preferences → Effects → Off | Chọn On/Follow workspace | Trang trí biến mất, lưu localStorage |
| Bật lại hiệu ứng | Member | Preferences → Effects → On | Chọn Off | Trang trí hiện lại |
| Về auto | Member | Preferences → Effects → Follow workspace | Chọn On/Off | Theo workspace |
| Đổi palette khi đang có hiệu ứng | Member | Preferences → Theme (Kaneo/Modern) | Chọn palette khác | Màu đổi, trang trí giữ |
| Đóng banner | Member | Nút đóng trên banner | Reload | Banner ẩn |
| Bật/tắt plugin | Admin | Settings → Plugins | Bật lại | Mục Effects của member cập nhật |
| Hiểu hệ quả khi bật | Admin | Mô tả plugin | Tắt plugin | Mô tả tĩnh |
| Chuyển workspace | Member | Workspace switcher | Quay lại | Hiệu ứng đổi theo workspace |

Không có thao tác nào chỉ tồn tại trong banner; banner đóng được mà không mất khả năng tắt hiệu ứng. Không dead end.

## 3. Technical feasibility (Modern Web Guidance không có → MDN)

| Constraint | Decision |
|---|---|
| Giữ màu palette | Pack CSS **không** khai báo `--background`, `--foreground`, `--card`, `--primary`, `--border`, ...; chỉ thêm pseudo-element/overlay/icon/viền. |
| Tuyết full app, thấy trên nền sáng | Overlay `position: fixed; inset: 0`, **z-index trên nền/nội dung app, dưới popover/dialog**; hạt màu xám-xanh cho light, trắng cho dark; kích thước 2–5px; 3 lớp tốc độ khác nhau. |
| Không chặn tương tác | `pointer-events: none`, `contain: strict`, `z-index` thấp hơn overlay/modal hiện có. |
| Không re-render | CSS animation transform-only; không state React cho tuyết. |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` tắt animation/overlay; không JS listener. |
| Scope CSS | `:root[data-effects="plugin:christmas:christmas"]` và `.dark` variant; không đụng utility/layout. |
| Plugin CSS | Dùng stylesheet plugin đã inject; không request mới. |
| Lưu preference | Key `effects` mới trong store; migrate version; normalize giá trị lạ → `auto`. |
| Banner metadata | Core render từ metadata pack + translations của plugin (không nhúng React của plugin vào layout). |
| Preview | Màu literal từ pack, cùng cách `PaletteSwatch` đang làm. |

## 4. Accessibility

- Effects radio là `RadioGroup` sẵn có: mũi tên, label text, checked do primitive xử lý.
- Trang trí (tuyết, icon, viền) `aria-hidden`, không tab, `pointer-events:none`; icon SVG có `focusable="false"`.
- Banner: nút đóng có `aria-label`; focus ring hiện có; không tự focus.
- Reduced motion tắt mọi animation của pack.
- Không giảm contrast: overlay không phủ lên text; hạt tuyết opacity giới hạn, không đặt trên vùng đọc chính ở mật độ dày.
- Control banner disabled dùng `disabled` + `title`/description để screen reader biết lý do.

## 5. Copy (core keys; pack strings do plugin cung cấp)

| Key | English |
|---|---|
| `settings:preferencesPage.effects` | Effects |
| `settings:preferencesPage.effectsDescription` | Seasonal decorations on top of your theme. Colors stay the same. |
| `settings:preferencesPage.effectsAuto` | Follow workspace |
| `settings:preferencesPage.effectsOn` | On |
| `settings:preferencesPage.effectsOff` | Off |
| `settings:preferencesPage.effectsCurrent` | Currently: {{state}} |
| `plugins:christmas.autoNote` | Adds decorations only. Members who have not chosen effects get them automatically; anyone can switch them off in Preferences. |
| `plugin:christmas:banner.title` | Happy holidays! |
| `plugin:christmas:banner.body` | Your workspace enabled Christmas decorations. Your colors are unchanged. |
| `plugin:christmas:banner.change` | Change effects |
| `plugin:christmas:banner.dismiss` | Dismiss |
