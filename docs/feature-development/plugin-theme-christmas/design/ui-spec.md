# UI Spec: plugin-theme-christmas (v2 — effects layer)

## 1. Nguyên tắc

- Pack **không** khai báo hay override color token palette (`--background`, `--foreground`, `--card`, `--primary`, `--border`, `--sidebar*`, `--board*`, `--chip*`, ...). Màu giữ nguyên 100% (BR-01).
- Chỉ thêm: overlay tuyết, icon trang trí, viền khung, banner. Không đổi layout, spacing, kích thước control, thứ tự tab (BR-13).
- Trang trí dùng màu cố định đọc được trên cả nền sáng và tối; không dựa vào token nền để hài hoà.

## 2. Tương thích nền

| Nền | Tuyết | Viền khung | Icon ông già Noel |
|---|---|---|---|
| Kaneo light `#fafafa` | hạt `rgba(71,85,105,.45)`, 2–5px | đỏ `#a51c1c` / xanh `#157347` / vàng `#b45309`, opacity .45 | đỏ `#b91c1c`, trắng `#ffffff`, da `#f2c6a0` |
| Kaneo dark `#161616` | hạt `rgba(255,255,255,.72)` | `#f2555a` / `#34d399` / `#fbbf24`, opacity .40 | đỏ `#f87171`, trắng `#fff7f0`, da `#f2c6a0` |
| Modern light `#f9fafd` | như Kaneo light | như trên | như trên |
| Modern dark `#11131a` | như Kaneo dark | như trên | như trên |

Không đặt hạt tuyết dày trên vùng text; mật độ mục tiêu ~1 hạt / 18.000px² và opacity ≤ .45 (light) / ≤ .72 (dark).

## 3. Trang trí (thuần CSS trong plugin stylesheet)

| ID | Thành phần | Spec |
|---|---|---|
| UI-D1 | Tuyết full app | Overlay `.kaneo-christmas-snow` `position: fixed; inset: 0; pointer-events: none; contain: strict;` **`z-index` cao hơn nền/nội dung app nhưng thấp hơn dialog/popover** (prototype dùng 5; production chọn ngay dưới layer dialog). 3 lớp `radial-gradient` hạt 2/3/4px, `background-size` 160/240/320px, animation `translate3d` 18s/28s/38s linear infinite. Light dùng `rgba(71,85,105,.45)`, dark `rgba(255,255,255,.72)`. `@media (prefers-reduced-motion: reduce) { display: none }`. |
| UI-D2 | Icon ông già Noel — sidebar | SVG 18px đặt cạnh tên workspace, cùng hàng, slot cố định để không nhảy layout; `aria-hidden`, `focusable="false"`. |
| UI-D3 | Icon ông già Noel — header | SVG 18px trước avatar ở topbar, cùng slot cố định; không thay avatar. |
| UI-D4 | Viền khung nội dung | `.kaneo-christmas-frame` overlay `position:absolute; inset:8px; border-radius:12px; pointer-events:none`: 4 dải 1px (top/right/bottom/left) `repeating-linear-gradient` xen kẽ đỏ–xanh–vàng (`#a51c1c 0 10px, #157347 10px 20px, #b45309 20px 30px`), opacity .45 light / .40 dark. Không bao quanh từng card. |
| UI-D5 | Santa cưỡi tuần lộc qua logo | `.kaneo-christmas-sleigh`: SVG 42×26 `position:absolute` trong hàng workspace (sidebar), `pointer-events:none`, `aria-hidden`; `animation: sleigh-run 14s linear infinite` từ ngoài trái (`translate3d(-46px)`) sang ngoài phải (`292px`), đi ngang qua logo. Tắt khi reduced motion. |
| UI-D6 | Dây trang trí góc dưới | 2 swag SVG (`viewBox 0 0 250 112`) `position:fixed; bottom:-12px`, trái/phải (phải `scaleX(-1)`), `pointer-events:none`, z-index trên nội dung dưới dialog; dây xanh `#157347` (dark `#34d399`) + đèn tròn đỏ/vàng/trắng. Tĩnh, không animation. |
| UI-D7 | Banner | Metadata từ pack, core render: card `--card` (không đổi), viền 1px gradient đỏ→xanh, icon cây thông, title + body, nút "Change effects" (secondary) + nút đóng (ghost, `aria-label`). Vị trí: đầu vùng nội dung dashboard, trước board. Chỉ render khi effects active và chưa dismiss. |
| UI-D8 | Không có hiệu ứng | Không render bất kỳ element trang trí nào (không chỉ ẩn bằng opacity) để AC-03 so sánh chính xác. |

## 4. Components

| ID | Component | Hành vi |
|---|---|---|
| UI-C1 | `EffectsRow` | Mục riêng dưới palette trong Appearance. Radio 3 lựa chọn: Follow workspace / On / Off. Chỉ render khi có pack khả dụng. Có dòng "Currently: on/off". |
| UI-C2 | `EffectsSwatch` | 5 màu preview trang trí do pack khai báo (không phải màu active), render như `PaletteSwatch`. |
| UI-C3 | `EffectsHint` | "Currently: …" + "(plugin disabled)" khi pack không khả dụng. |
| UI-C4 | `ChristmasBanner` | Core render từ metadata pack; hiển thị khi effects active; "Change effects" mở Preferences; dismiss theo phiên. |
| UI-C5 | `PluginEffectsNote` | Trang Plugins: mô tả "chỉ thêm trang trí, không đổi màu" + autoNote. |

### SDK shape (đề xuất cho S3)

```ts
type PluginEffect = {
  id: string;                       // "christmas"
  label: string;                    // i18n key qua plugin translations
  description?: string;
  defaultForWorkspace?: boolean;    // pack auto-on khi plugin bật
  preview: {                        // literal colors, chỉ để vẽ swatch
    light: { background: string; card: string; text: string; accent: string; primary: string };
    dark:  { background: string; card: string; text: string; accent: string; primary: string };
  };
  banner?: { title: string; body: string; changeLabel: string; dismissLabel: string };
};
```

Tuyết/icon/viền **không** có field trong SDK; pack tự style qua `:root[data-effects="plugin:<pluginId>:<effectId>"]` và `.dark` variant (FR-02). Không có field color token — nếu pack khai báo token, plugin loader từ chối hoặc bỏ qua (S3 quyết định cách chặn, ít nhất ở review + test).

## 5. States

| State | Hiển thị |
|---|---|
| Không có pack | Mục Effects ẩn |
| Pack loading | Chưa hiện option; chưa có hiệu ứng |
| `auto` + pack khả dụng | Effects active; hint "Currently: on" |
| Plugin tắt | Mục Effects ẩn; không hiệu ứng (BR-08) |
| `on` + pack khả dụng | Effects active; hint "Currently: on" |
| `off` | Không hiệu ứng; hint "Currently: off" |
| Banner dismissed | Banner không render tới reload |
| Reduced motion | Tuyết ẩn; icon/viền/banner tĩnh |
| Many packs | Chỉ 1 pack active (BR-14); picker chọn pack |

Mục tiêu kích thước CSS pack ≤ 10KB minified (không ảnh/font; SVG inline).

## 6. Prototype

`design/prototype/index.html` — mock tương tác:
- Controls: palette (Kaneo/Modern), appearance light/dark, effects (Follow workspace/On/Off), plugin enabled, reduced motion, banner (disabled khi không có hiệu ứng), reset.
- Thể hiện: cùng một giao diện giữ nguyên màu khi bật effects; tuyết full app thấy ở light+dark; ông già Noel ở sidebar/header và cưỡi tuần lộc chạy qua logo; dây trang trí ở 2 góc dưới; viền nội dung; banner; fallback khi plugin tắt; reduced motion; palette switch không làm mất hiệu ứng.

## 7. Kiểm chứng prototype (browser, headless)

| Case | Kết quả mong đợi | Đã kiểm (2026-12-15) |
|---|---|---|
| Palette Kaneo/Modern bật effects | token/background giữ nguyên, chỉ có overlay/icon/viền | ✅ Kaneo light bg `rgb(250,250,250)`; Modern dark giữ tông indigo |
| Auto + plugin bật | effects active, banner hiện, hint on | ✅ `data-effects=christmas`, banner hiện, "Currently: on" |
| Off | không overlay/icon/viền/banner | ✅ không attribute, snow/santa/frame `display:none`, banner ẩn |
| Plugin tắt khi đang On | hiệu ứng biến mất, mục Effects ẩn | ✅ panel ẩn, không hiệu ứng; bật lại plugin → On áp lại |
| Reduced motion | `.snow` display none | ✅ |
| Light + dark | tuyết thấy được ở cả hai | ✅ overlay z-index 5 trên nền app, hạt xám light / trắng dark |
| Banner toggle | disable khi không có hiệu ứng | ✅ `disabled=true` + note "Needs an active effect" |
| Santa cưỡi tuần lộc | chạy qua logo, tắt khi reduced motion | ✅ animation `sleigh-run` 14s, qua logo (x 34 trong logo 18–44), `display:none` khi reduced motion |
| Dây trang trí | 2 góc dưới, cả light/dark, không chặn click | ✅ 2 SVG fixed, `pointer-events:none`, đổi màu theo light/dark |
