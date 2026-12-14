const MAX_KEY_LENGTH = 50;

/**
 * Machine key derived from a display name: ASCII uppercase, words joined by `_`.
 * `đ`/`Đ` do not decompose under NFKD, so they are mapped explicitly.
 */
export function deriveFieldKey(displayName: string): string {
  const key = displayName
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, MAX_KEY_LENGTH)
    .replace(/_+$/g, "");

  return key || "FIELD";
}
