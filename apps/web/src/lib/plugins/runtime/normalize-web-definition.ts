import type { WebPluginDefinition } from "@kaneo/plugin-sdk/web";

export const CONTRIBUTION_KINDS = [
  "projectViews",
  "taskPanels",
  "pages",
  "commands",
  "effects",
] as const;

export type ContributionKind = (typeof CONTRIBUTION_KINDS)[number];

export type ContributionItem<K extends ContributionKind> = NonNullable<
  WebPluginDefinition[K]
>[number];

const PREVIEW_KEYS = [
  "background",
  "card",
  "text",
  "accent",
  "primary",
] as const;
const BANNER_KEYS = ["title", "body", "changeLabel", "dismissLabel"] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isComponent(value: unknown): boolean {
  return typeof value === "function" || isRecord(value);
}

function hasStringKeys(value: unknown, keys: readonly string[]): boolean {
  return isRecord(value) && keys.every((key) => typeof value[key] === "string");
}

function isPreview(value: unknown): boolean {
  return (
    isRecord(value) &&
    hasStringKeys(value.light, PREVIEW_KEYS) &&
    hasStringKeys(value.dark, PREVIEW_KEYS)
  );
}

function isContributionItem(kind: ContributionKind, value: unknown): boolean {
  if (!isRecord(value)) return false;
  if (typeof value.id !== "string" || value.id === "") return false;
  if (typeof value.title !== "string") return false;
  if (kind === "effects") return isPreview(value.preview);
  return kind === "commands"
    ? typeof value.run === "function"
    : isComponent(value.component);
}

// Effect ids end up in a CSS attribute selector, so keep them to [a-z0-9-].
function sanitizeEffectId(id: string): string {
  return id
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeEffect(value: unknown): Record<string, unknown> {
  const item = value as Record<string, unknown>;
  return {
    ...item,
    id: sanitizeEffectId(item.id as string),
    description:
      typeof item.description === "string" ? item.description : undefined,
    banner: hasStringKeys(item.banner, BANNER_KEYS) ? item.banner : undefined,
  };
}

function normalizeItems(kind: ContributionKind, value: unknown): unknown[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value.flatMap((item) => {
    if (!isContributionItem(kind, item)) return [];
    const normalized =
      kind === "effects"
        ? normalizeEffect(item)
        : (item as Record<string, unknown>);
    const id = normalized.id as string;
    if (id === "" || seen.has(id)) return [];
    seen.add(id);
    return [normalized];
  });
}

function normalizeProjectView(value: unknown) {
  const item = value as Record<string, unknown>;
  return {
    ...item,
    scope: item.scope === "schedule" ? "schedule" : "board",
    display: isComponent(item.display) ? item.display : undefined,
    countsTask:
      typeof item.countsTask === "function" ? item.countsTask : undefined,
  };
}

export function normalizeWebDefinition(
  definition: WebPluginDefinition,
): WebPluginDefinition {
  const normalized: Record<string, unknown> = { ...definition };
  for (const kind of CONTRIBUTION_KINDS) {
    const items = normalizeItems(kind, definition[kind]);
    normalized[kind] =
      kind === "projectViews" ? items.map(normalizeProjectView) : items;
  }
  if (!isComponent(definition.settingsPanel)) {
    normalized.settingsPanel = undefined;
  }
  if (!isRecord(definition.translations)) {
    normalized.translations = undefined;
  }
  return normalized as WebPluginDefinition;
}
