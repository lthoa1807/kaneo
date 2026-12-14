export function fieldDisplayName(field: {
  name: string;
  label: string | null;
}): string {
  const label = field.label?.trim();
  return label ? label : field.name;
}
