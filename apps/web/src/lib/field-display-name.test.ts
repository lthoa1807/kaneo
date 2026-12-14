import { expect, it } from "vite-plus/test";
import { fieldDisplayName } from "./field-display-name";

it("prefers the label and falls back to the key", () => {
  expect(
    fieldDisplayName({ name: "CONTRACT_NUMBER", label: "Số hợp đồng" }),
  ).toBe("Số hợp đồng");
  expect(fieldDisplayName({ name: "CONTRACT_NUMBER", label: null })).toBe(
    "CONTRACT_NUMBER",
  );
  expect(fieldDisplayName({ name: "CONTRACT_NUMBER", label: "   " })).toBe(
    "CONTRACT_NUMBER",
  );
});
