/** Slug helpers shared by admin validation. */

export function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function isValidSlug(value: string): boolean {
  return value.length >= 2 && value.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

/** A path-safe slug for redirects (allows leading slash, no scheme/host). */
export function isValidPath(value: string): boolean {
  return value.startsWith("/") && !value.startsWith("//") && !/[\s]/.test(value) && value.length <= 300;
}
