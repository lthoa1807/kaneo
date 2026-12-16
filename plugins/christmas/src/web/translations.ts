import type { Translations } from "@kaneo/plugin-sdk/web";

export const translations = {
  "en-US": {
    christmas: {
      title: "Christmas",
      description:
        "Snow and Santa over your current theme. Colors stay the same.",
      banner: {
        title: "Christmas is on",
        body: "Snow and Santa decorate Kaneo for the season. You can turn them off any time.",
        changeLabel: "Change effects",
        dismissLabel: "Dismiss",
      },
    },
  },
  "vi-VN": {
    christmas: {
      title: "Giáng sinh",
      description:
        "Tuyết và ông già Noel phủ lên giao diện hiện tại. Màu sắc giữ nguyên.",
      banner: {
        title: "Giáng sinh đang bật",
        body: "Tuyết và ông già Noel đang phủ lên Kaneo. Bạn có thể tắt bất cứ lúc nào.",
        changeLabel: "Đổi hiệu ứng",
        dismissLabel: "Đóng",
      },
    },
  },
} satisfies Translations;
