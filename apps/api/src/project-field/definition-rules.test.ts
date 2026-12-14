import { HTTPException } from "hono/http-exception";
import { describe, expect, it } from "vite-plus/test";
import {
  normalizeProjectFieldDefinition,
  resolveProjectFieldUpdate,
} from "./definition-rules";

function baseField(
  overrides: Partial<Parameters<typeof resolveProjectFieldUpdate>[0]> = {},
) {
  return {
    name: "Customer",
    label: null,
    type: "text",
    required: false,
    defaultValue: null,
    options: null,
    hiddenOptions: [],
    formula: null,
    description: null,
    ...overrides,
  };
}

describe("project field label", () => {
  it("trims the label on create and stores null for empty", () => {
    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "CONTRACT_NUMBER",
        type: "text",
        required: false,
        label: "  Số hợp đồng  ",
      }).label,
    ).toBe("Số hợp đồng");

    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "CONTRACT_NUMBER",
        type: "text",
        required: false,
        label: "   ",
      }).label,
    ).toBeNull();

    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "CONTRACT_NUMBER",
        type: "text",
        required: false,
      }).label,
    ).toBeNull();
  });

  it("accepts exactly 80 characters and rejects 81", () => {
    const atLimit = "x".repeat(80);
    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "CONTRACT_NUMBER",
        type: "text",
        required: false,
        label: atLimit,
      }).label,
    ).toBe(atLimit);

    expect(() =>
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "CONTRACT_NUMBER",
        type: "text",
        required: false,
        label: "x".repeat(81),
      }),
    ).toThrow(HTTPException);
  });

  it("keeps the stored label when an update omits it", () => {
    const resolved = resolveProjectFieldUpdate(
      baseField({ label: "Số hợp đồng" }),
      { name: "Renamed" },
    );

    expect(resolved.label).toBe("Số hợp đồng");
  });

  it("clears the label with an empty value and keeps it for a formula update", () => {
    expect(
      resolveProjectFieldUpdate(baseField({ label: "old" }), {
        label: "   ",
      }).label,
    ).toBeNull();

    expect(
      resolveProjectFieldUpdate(
        baseField({
          type: "formula",
          label: "Computed target date",
          formula: {
            kind: "date_add",
            fromFieldId: "date-1",
            amount: 5,
            unit: "day",
          },
        }),
        { label: "New label" },
      ).label,
    ).toBe("New label");
  });
});

describe("project field description", () => {
  it("trims the description on create", () => {
    const normalized = normalizeProjectFieldDefinition({
      workspaceId: "workspace-1",
      name: "Customer",
      type: "text",
      required: false,
      description: "  Who the project is for  ",
    });

    expect(normalized.description).toBe("Who the project is for");
  });

  it("stores null when the description is empty or whitespace", () => {
    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "Customer",
        type: "text",
        required: false,
        description: "   ",
      }).description,
    ).toBeNull();

    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "Customer",
        type: "text",
        required: false,
      }).description,
    ).toBeNull();
  });

  it("accepts exactly 500 characters and rejects 501", () => {
    const atLimit = "x".repeat(500);
    expect(
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "Customer",
        type: "text",
        required: false,
        description: atLimit,
      }).description,
    ).toBe(atLimit);

    expect(() =>
      normalizeProjectFieldDefinition({
        workspaceId: "workspace-1",
        name: "Customer",
        type: "text",
        required: false,
        description: "x".repeat(501),
      }),
    ).toThrow(HTTPException);
  });

  it("keeps the stored description when an update omits it", () => {
    const resolved = resolveProjectFieldUpdate(
      baseField({ description: "Who the project is for" }),
      { name: "Renamed" },
    );

    expect(resolved.description).toBe("Who the project is for");
  });

  it("clears the description with an empty value and keeps it for a formula update", () => {
    expect(
      resolveProjectFieldUpdate(baseField({ description: "old" }), {
        description: "   ",
      }).description,
    ).toBeNull();

    expect(
      resolveProjectFieldUpdate(
        baseField({
          type: "formula",
          description: "Computed target date",
          formula: {
            kind: "number",
            op: "add",
            leftFieldId: "a",
            rightFieldId: "b",
          },
        }),
        { name: "Retargeted" },
      ).description,
    ).toBe("Computed target date");
  });
});
