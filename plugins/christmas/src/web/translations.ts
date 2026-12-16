import type { Translations } from "@kaneo/plugin-sdk/web";

export const translations = {
  "en-US": {
    christmas: {
      title: "Christmas",
      description:
        "Snow, Santa and garlands over your current theme. Colors stay the same.",
      banner: {
        title: "Christmas is on",
        body: "Snow, Santa and garlands decorate Kaneo for the season. You can turn them off any time.",
        changeLabel: "Change effects",
        dismissLabel: "Dismiss",
      },
    },
  },
  "vi-VN": {
    christmas: {
      title: "Giáng sinh",
      description:
        "Tuyết, ông già Noel và dây trang trí phủ lên giao diện hiện tại. Màu sắc giữ nguyên.",
      banner: {
        title: "Giáng sinh đang bật",
        body: "Tuyết, ông già Noel và dây trang trí đang phủ lên Kaneo. Bạn có thể tắt bất cứ lúc nào.",
        changeLabel: "Đổi hiệu ứng",
        dismissLabel: "Đóng",
      },
    },
  },
} satisfies Translations;
