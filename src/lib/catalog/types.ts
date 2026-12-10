/** Shared view types for catalog data. Independent of Prisma so UI stays decoupled. */

export type RangeKey = "economy" | "premium" | "none";

export const RANGE_LABELS: Record<RangeKey, string> = {
  economy: "Economy",
  premium: "Premium",
  none: "Enquire",
};

export interface PackView {
  size: string;
  label: string | null;
  price: number | null;
}

export interface SpecView {
  label: string;
  value: string;
}

export interface ImageView {
  url: string;
  alt: string | null;
  isPrimary: boolean;
}

export interface CategoryView {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string | null;
  imageAlt: string | null;
  accent: string | null;
  icon: string | null;
  sortOrder: number;
}

export interface ProductListView {
  slug: string;
  name: string;
  summary: string;
  type: string;
  range: RangeKey;
  rangeLabel: string;
  featured: boolean;
  priceOnRequest: boolean;
  packSizes: string[];
  fromPrice: number | null;
  categorySlugs: string[];
  categoryName: string;
  image: string | null;
  accent: string | null;
}

export interface CategoryLinkView {
  slug: string;
  name: string;
}

export interface ProductDetailView extends ProductListView {
  description: string | null;
  application: string | null;
  accent: string | null;
  benefits: string[];
  packs: PackView[];
  specs: SpecView[];
  images: ImageView[];
  categories: CategoryLinkView[];
  seoTitle: string | null;
  seoDescription: string | null;
}

export function lowestPriceOf(packs: PackView[]): number | null {
  const prices = packs.map((pack) => pack.price).filter((price): price is number => price !== null);
  return prices.length ? Math.min(...prices) : null;
}
