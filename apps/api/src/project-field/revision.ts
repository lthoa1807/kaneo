// Revision is stateless: newest updatedAt in epoch milliseconds plus the field
// count, scoped by workspace so two workspaces can never share an ETag.
export function projectFieldRevision(
  workspaceId: string,
  fields: Array<{ updatedAt: Date }>,
) {
  const newest = fields.reduce(
    (max, field) => Math.max(max, field.updatedAt.getTime()),
    0,
  );
  return `${workspaceId}:${newest}-${fields.length}`;
}

// Exact match only: no wildcard, weak prefix and quotes are tolerated because
// clients copy the ETag value back verbatim.
export function matchesProjectFieldRevision(
  value: string | null | undefined,
  revision: string,
) {
  if (!value) return false;
  const normalized = value.trim().replace(/^W\//, "").replaceAll('"', "");
  return normalized === revision;
}
