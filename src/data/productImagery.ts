import type { ProductListView } from "@/lib/catalog/types";
import { siteImages, type SiteImage } from "./siteImages";

type ProductImageryInput = Pick<
  ProductListView,
  "slug" | "name" | "categorySlugs" | "categoryName" | "image"
>;

const { applications: app, categories, hero, welcome, blog, products } = siteImages;

/**
 * Product cards always lead with a real-world paint application. Authentic JSD
 * packs are layered on top as a small secondary detail, never as the hero.
 */
const applicationBySlug: Record<string, SiteImage> = {
  "economy-interior-primer": app.painterRoller,
  "economy-exterior-primer": app.exteriorPrimerLadder,
  "economy-interior-paint": app.livingOrange,
  "economy-exterior-paint": app.exteriorYellow,
  "economy-royal-matte-finish": app.ceilingWhite,
  "economy-royal-glossy-finish": app.livingGreen,
  "damp-proof-eco-1": app.roofFinish,
  "damp-proof-eco-2": app.roofKneel,
  "damp-proof-eco-3": app.roofTerrace,
  "damp-proof-eco-4": app.roofTorch,
  "damp-proof-m5": categories.dampProof,
  "damp-proof-g6": app.roofKneel,
  "uv-ultra-cooling-m7": app.roofFinish,
  "premium-interior-primer": app.painterWall,
  "premium-exterior-primer": app.exteriorPrimerScaffold,
  "premium-interior-paint": hero,
  "premium-exterior-paint": app.exteriorVilla,
  "premium-royal-matte-finish": app.bedroomGreen,
  "premium-royal-glossy-finish": app.bedroomBlue,
  "hydrolock-301": app.roofFinish,
  "yellow-base-paint": app.swatchesFan,
  "red-base-paint": welcome.overlay,
  "sd-heat-resistant-coating": categories.speciality,
  "floor-paint-matt-economy": app.floorConcrete,
};

const fallbackByCategory: Record<string, SiteImage[]> = {
  "interior-paints": [app.livingOrange, app.livingGreen, app.livingBlue, hero, blog.colour, app.bedroomYellow],
  "exterior-paints": [app.exteriorYellow, app.exteriorVilla, categories.exterior],
  primers: [app.painterRoller, app.painterWall, app.exteriorPrimerLadder, app.exteriorPrimerScaffold, app.exteriorPrimerHouse, categories.primer],
  "damp-proof-waterproofing": [app.roofFinish, app.roofKneel, app.roofTerrace, app.roofTorch, categories.dampProof],
  "ceiling-paints": [app.ceilingWhite, categories.ceiling],
  "glossy-matte-finishes": [app.bedroomBlue, app.bedroomGreen, app.livingGreen, categories.finishes],
  "base-paints": [app.swatchesFan, categories.base, welcome.overlay],
  "speciality-coatings": [app.floorConcrete, categories.speciality, app.roofFinish],
};

function stableIndex(value: string, length: number) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) % 997;
  }
  return hash % length;
}

export function getProductApplicationImage(product: ProductImageryInput): SiteImage {
  const mapped = applicationBySlug[product.slug];
  if (mapped) return mapped;

  for (const slug of product.categorySlugs) {
    const pool = fallbackByCategory[slug];
    if (pool?.length) return pool[stableIndex(product.slug, pool.length)];
  }

  const byName: Array<[RegExp, SiteImage]> = [
    [/primer/i, app.painterRoller],
    [/terrace|damp|waterproof|cooling/i, app.roofFinish],
    [/ceiling/i, app.ceilingWhite],
    [/floor/i, app.floorConcrete],
    [/exterior/i, app.exteriorYellow],
    [/base|tint/i, app.swatchesFan],
    [/glossy|matte|finish/i, app.bedroomBlue],
  ];
  const nameMatch = byName.find(([pattern]) => pattern.test(`${product.name} ${product.categoryName}`));
  return nameMatch ? nameMatch[1] : app.livingOrange;
}

const packBySlug: Record<string, SiteImage> = {
  "economy-royal-matte-finish": products.royalMatte,
  "premium-royal-matte-finish": products.royalMatte,
  "economy-royal-glossy-finish": products.royalGlossy,
  "premium-royal-glossy-finish": products.royalGlossy,
  "hydrolock-301": products.hydrolock,
  "damp-proof-eco-1": siteImages.packs.dampProof,
  "damp-proof-eco-2": siteImages.packs.dampProof,
  "damp-proof-eco-3": siteImages.packs.dampProof,
  "damp-proof-eco-4": siteImages.packs.dampProof,
  "damp-proof-m5": siteImages.packs.dampProof,
  "damp-proof-g6": siteImages.packs.dampProof,
  "uv-ultra-cooling-m7": siteImages.packs.dampProof,
};

export interface ProductPackOverlay {
  src: string;
  alt: string;
}

/** Authentic JSD pack overlay, when a matching company photograph exists. */
export function getProductPackOverlay(product: ProductImageryInput): ProductPackOverlay | null {
  const mapped = packBySlug[product.slug];
  if (mapped) return { src: mapped.src, alt: mapped.alt };

  // Existing CMS-managed product images were company pack photographs. Keep
  // using them as the secondary overlay instead of discarding editorial data.
  if (product.image) {
    return { src: product.image, alt: `${product.name} pack from JSD company material` };
  }

  return null;
}

/** Application image source for metadata/structured data. */
export function getProductApplicationSrc(product: ProductImageryInput): string {
  return getProductApplicationImage(product).src;
}
