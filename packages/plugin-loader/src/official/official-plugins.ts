export type OfficialPlugin = {
  id: string;
  packageName: string;
  // Built-in plugins ship enabled unless they opt out.
  defaultEnabled?: boolean;
};

export const OFFICIAL_PLUGINS: readonly OfficialPlugin[] = [
  { id: "gantt", packageName: "@kaneo/gantt" },
];
