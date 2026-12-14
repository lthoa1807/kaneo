import { expect, it } from "vite-plus/test";
import { deriveFieldKey } from "./field-key";

it("derives keys from Vietnamese, English, punctuation and long names", () => {
  expect(deriveFieldKey("Số hợp đồng")).toBe("SO_HOP_DONG");
  expect(deriveFieldKey("Contract number")).toBe("CONTRACT_NUMBER");
  expect(deriveFieldKey("  MS / install acc. plan  ")).toBe(
    "MS_INSTALL_ACC_PLAN",
  );
  expect(deriveFieldKey("🎉")).toBe("FIELD");
  expect(deriveFieldKey("a".repeat(80))).toBe("A".repeat(50));
  expect(deriveFieldKey(`${"a".repeat(50)} tail`)).toBe("A".repeat(50));
});

it("collapses separators and trims edge underscores", () => {
  expect(deriveFieldKey("  --Số--hợp--đồng--  ")).toBe("SO_HOP_DONG");
});
