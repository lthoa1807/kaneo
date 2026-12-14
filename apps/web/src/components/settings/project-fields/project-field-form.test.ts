import { describe, expect, it } from "vite-plus/test";
import type { ProjectFieldDefinition } from "@/components/project-fields/types";
import {
  emptyProjectFieldForm,
  parseProjectFieldOptions,
  projectFieldFormFromDefinition,
  validateProjectFieldForm,
  type ProjectFieldFormValues,
} from "./project-field-form";

function field(
  overrides: Partial<ProjectFieldDefinition>,
): ProjectFieldDefinition {
  return {
    id: "field-1",
    workspaceId: "workspace-1",
    description: null,
    name: "Customer",
    label: null,
    type: "text",
    required: false,
    defaultValue: null,
    options: null,
    hiddenOptions: [],
    formula: null,
    position: 0,
    createdAt: "",
    updatedAt: "",
    ...overrides,
  };
}

const values: ProjectFieldFormValues = {
  label: "Customer",
  name: "CUSTOMER",
  description: "",
  type: "text",
  required: false,
  defaultValue: "",
  optionsText: "",
};

describe("project field form", () => {
  it("requires a display name on create but allows editing without one", () => {
    expect(
      validateProjectFieldForm(
        { ...values, label: " " },
        { existing: [], formula: null },
      ).label,
    ).toBe("requiredLabel");

    expect(
      validateProjectFieldForm(
        { ...values, label: "" },
        { editingId: "field-1", existing: [], formula: null },
      ).label,
    ).toBeUndefined();

    expect(
      validateProjectFieldForm(
        { ...values, label: "x".repeat(81) },
        { editingId: "field-1", existing: [], formula: null },
      ).label,
    ).toBe("labelTooLong");
  });

  it("round-trips the label through the form", () => {
    expect(
      projectFieldFormFromDefinition(field({ label: "Số hợp đồng" })).label,
    ).toBe("Số hợp đồng");
    expect(projectFieldFormFromDefinition(field({ label: null })).label).toBe(
      "",
    );
    expect(emptyProjectFieldForm().label).toBe("");
  });

  it("requires a name and rejects a duplicate name case-insensitively", () => {
    expect(
      validateProjectFieldForm(
        { ...values, name: " " },
        { existing: [], formula: null },
      ).name,
    ).toBe("requiredName");

    expect(
      validateProjectFieldForm(values, {
        existing: [field({ name: "customer" })],
        formula: null,
      }).name,
    ).toBe("duplicateName");

    expect(
      validateProjectFieldForm(values, {
        editingId: "field-1",
        existing: [field({ name: "customer" })],
        formula: null,
      }).name,
    ).toBeUndefined();
  });

  it("requires at least one option for choice fields", () => {
    expect(
      validateProjectFieldForm(
        { ...values, type: "dropdown", optionsText: " \n " },
        { existing: [], formula: null },
      ).options,
    ).toBe("requiredOptions");

    expect(
      validateProjectFieldForm(
        { ...values, type: "multiselect", optionsText: "Planned\nLive" },
        { existing: [], formula: null },
      ).options,
    ).toBeUndefined();
  });

  it("requires a formula when the type is formula", () => {
    expect(
      validateProjectFieldForm(
        { ...values, type: "formula" },
        { existing: [], formula: null },
      ).formula,
    ).toBe("requiredFormula");
  });

  it("splits options into trimmed unique entries", () => {
    expect(parseProjectFieldOptions("Planned\n Live \nPlanned\n\n")).toEqual([
      "Planned",
      "Live",
    ]);
  });

  it("round-trips the description through the form", () => {
    expect(
      projectFieldFormFromDefinition(
        field({ description: "Who the project is for" }),
      ).description,
    ).toBe("Who the project is for");

    expect(
      projectFieldFormFromDefinition(field({ description: null })).description,
    ).toBe("");
    expect(emptyProjectFieldForm().description).toBe("");
  });
});
