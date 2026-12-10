import { revalidatePath } from "next/cache";

/** Revalidate public routes after an admin change. Safe to call on dynamic pages. */
export function revalidateCatalog(paths: string[]): void {
  for (const path of new Set(paths)) {
    try {
      revalidatePath(path);
    } catch {
      // revalidatePath can throw outside a request context; ignore.
    }
  }
}

export const catalogPaths = (productSlug?: string, categorySlug?: string): string[] => [
  "/",
  "/products",
  "/sitemap.xml",
  ...(productSlug ? [`/products/${productSlug}`] : []),
  ...(categorySlug ? [`/products?category=${categorySlug}`] : []),
];
