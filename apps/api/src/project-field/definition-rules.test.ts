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
