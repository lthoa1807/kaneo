import { describe, expect, it } from "vite-plus/test";
import {
  INTAKE_STATUSES,
  isIntakeStatus,
  isTerminalStatus,
} from "./intake-status";

describe("isIntakeStatus", () => {
  it("accepts only the lifecycle statuses", () => {
    for (const status of INTAKE_STATUSES) {
      expect(isIntakeStatus(status)).toBe(true);
    }
    expect(isIntakeStatus("done")).toBe(false);
  });
});

describe("isTerminalStatus", () => {
  it("treats rejected and confirmed as the end of the line", () => {
    expect(INTAKE_STATUSES.filter(isTerminalStatus)).toEqual([
      "rejected",
      "confirmed",
    ]);
  });
});
