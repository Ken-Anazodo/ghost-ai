/** Turns a project name into a URL-safe slug. */
export function slugify(name: string): string {
  const slug = name
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (slug || !name.trim()) return slug;

  return `project-${hashString(name.trim())}`;
}

/** Small deterministic hash so the same name always gives the same fallback. */
function hashString(value: string): string {
  let hash = 0;
  for (const char of value) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return hash.toString(36);
}
