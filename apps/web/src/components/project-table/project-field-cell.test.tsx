import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import type {
  ProjectFieldDefinition,
  ProjectFieldTableProject,
} from "@/components/project-fields/types";
import { ProjectFieldCell } from "./project-field-cell";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, ...props }: { children?: React.ReactNode }) => (
    <a {...props}>{children}</a>
  ),
}));
vi.mock("@/lib/i18n", () => ({ i18n: { t: (key: string) => key } }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

const field: ProjectFieldDefinition = {
  id: "contract",
  workspaceId: "workspace",
  name: "CONTRACT_NUMBER",
  label: "Số hợp đồng",
  description: null,
  type: "text",
  required: false,
  defaultValue: null,
  options: null,
  hiddenOptions: [],
  formula: null,
  position: 0,
  createdAt: "",
  updatedAt: "",
};

const project: ProjectFieldTableProject = {
  id: "project",
  name: "Website",
  slug: "website",
  icon: null,
  archivedAt: null,
  createdAt: "",
  statistics: { completionPercentage: 0, totalTasks: 0, dueDate: null },
  values: {},
  formulas: {},
};

function renderCell(definition: ProjectFieldDefinition) {
  return render(
    <ProjectFieldCell
      field={definition}
      project={project}
      canEdit={false}
      onSave={() => {}}
    />,
  );
}

afterEach(cleanup);

describe("ProjectFieldCell", () => {
  it("names the cell with the display name", () => {
    renderCell(field);
    expect(
      screen.getByRole("button", { name: "Số hợp đồng: Website" }),
    ).toBeTruthy();
  });

  it("keeps the key when the field has no display name", () => {
    renderCell({ ...field, label: null });
    expect(
      screen.getByRole("button", { name: "CONTRACT_NUMBER: Website" }),
    ).toBeTruthy();
  });
});
