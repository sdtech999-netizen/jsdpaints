import { plans } from "@/data/plans";
import { productCategories, products, type RangeKey } from "@/data/products";

export type SurfaceKey =
  | "interior"
  | "exterior"
  | "ceiling"
  | "terrace"
  | "glossy"
  | "primer"
  | "primer-interior"
  | "primer-exterior"
  | "speciality";

export const CHOOSE_SURFACES: readonly SurfaceKey[] = [
  "interior",
  "exterior",
  "ceiling",
  "terrace",
  "glossy",
  "primer-interior",
  "primer-exterior",
  "speciality",
];

export const CALC_SURFACES: readonly SurfaceKey[] = [
  "interior",
  "exterior",
  "ceiling",
  "terrace",
  "primer",
];

export const SURFACE_LABEL_KEYS: Record<
  SurfaceKey,
  | "surfaceInterior"
  | "surfaceExterior"
  | "surfaceCeiling"
  | "surfaceTerrace"
  | "surfaceGlossy"
  | "surfacePrimer"
  | "surfacePrimerInterior"
  | "surfacePrimerExterior"
  | "surfaceSpeciality"
> = {
  interior: "surfaceInterior",
  exterior: "surfaceExterior",
  ceiling: "surfaceCeiling",
  terrace: "surfaceTerrace",
  glossy: "surfaceGlossy",
  primer: "surfacePrimer",
  "primer-interior": "surfacePrimerInterior",
  "primer-exterior": "surfacePrimerExterior",
  speciality: "surfaceSpeciality",
};

/** English labels for pre-filled WhatsApp messages to the JSD team. */
export const SURFACE_ENGLISH: Record<SurfaceKey, string> = {
  interior: "Interior walls",
  exterior: "Exterior walls",
  ceiling: "Ceiling",
  terrace: "Terrace / roof / damp-prone area",
  glossy: "Glossy finish",
  primer: "Primer",
  "primer-interior": "Interior primer",
  "primer-exterior": "Exterior primer",
  speciality: "Speciality / floor",
};

export interface ChatPack {
  size: string;
  price: number | null;
}

export interface ChatProduct {
  slug: string;
  name: string;
  category: string;
  categories: readonly string[];
  range: RangeKey;
  type: string;
  packs: ChatPack[];
  summary: string;
  application: string;
  priceOnRequest: boolean;
  featured: boolean;
  accent: string;
}

export interface ChatCategory {
  slug: string;
  name: string;
  short: string;
}

export interface ChatPlan {
  slug: string;
  code: string;
  name: string;
}

export const chatProducts: ChatProduct[] = products.map((product) => ({
  slug: product.slug,
  name: product.name,
  category: product.category,
  categories: product.categories,
  range: product.range,
  type: product.type,
  packs: product.packs.map((pack) => ({ size: pack.size, price: pack.price })),
  summary: product.summary,
  application: product.application,
  priceOnRequest: Boolean(product.priceOnRequest),
  featured: Boolean(product.featured),
  accent: product.accent,
}));

export const chatCategories: ChatCategory[] = productCategories.map((category) => ({
  slug: category.slug,
  name: category.name,
  short: category.short,
}));

export const chatPlans: ChatPlan[] = plans.map((plan) => ({
  slug: plan.slug,
  code: plan.code,
  name: plan.name,
}));

const PACK_ORDER = ["1L", "4L", "10L", "20L"];

export function getChatProduct(slug: string): ChatProduct | undefined {
  return chatProducts.find((product) => product.slug === slug);
}

export function getChatCategory(slug: string): ChatCategory | undefined {
  return chatCategories.find((category) => category.slug === slug);
}

function sortFeaturedFirst(list: ChatProduct[]): ChatProduct[] {
  return list
    .map((product, index) => ({ product, index }))
    .sort(
      (a, b) =>
        Number(b.product.featured) - Number(a.product.featured) || a.index - b.index,
    )
    .map((item) => item.product);
}

export function productsInCategory(slug: string): ChatProduct[] {
  return sortFeaturedFirst(
    chatProducts.filter((product) => product.categories.includes(slug)),
  );
}

export function surfaceCategory(surface: SurfaceKey): string {
  switch (surface) {
    case "interior":
      return "interior-paints";
    case "exterior":
      return "exterior-paints";
    case "ceiling":
      return "ceiling-paints";
    case "terrace":
      return "damp-proof-waterproofing";
    case "glossy":
      return "glossy-matte-finishes";
    case "primer":
    case "primer-interior":
    case "primer-exterior":
      return "primers";
    case "speciality":
      return "speciality-coatings";
  }
}

export function productsForSurface(
  surface: SurfaceKey,
  range: "economy" | "premium" | "both" = "both",
): ChatProduct[] {
  let list: ChatProduct[];
  switch (surface) {
    case "interior":
      list = chatProducts.filter((product) => product.category === "interior-paints");
      break;
    case "exterior":
      list = chatProducts.filter((product) => product.category === "exterior-paints");
      break;
    case "ceiling":
      list = chatProducts.filter((product) => product.category === "ceiling-paints");
      break;
    case "glossy":
      list = chatProducts.filter((product) => product.category === "glossy-matte-finishes");
      break;
    case "primer":
      list = chatProducts.filter((product) => product.category === "primers");
      break;
    case "primer-interior":
      list = chatProducts.filter(
        (product) =>
          product.category === "primers" && product.name.toLowerCase().includes("interior"),
      );
      break;
    case "primer-exterior":
      list = chatProducts.filter(
        (product) =>
          product.category === "primers" && product.name.toLowerCase().includes("exterior"),
      );
      break;
    case "terrace":
      list = chatProducts.filter((product) =>
        product.categories.includes("damp-proof-waterproofing"),
      );
      break;
    case "speciality":
      list = chatProducts.filter((product) =>
        product.categories.includes("speciality-coatings"),
      );
      break;
  }

  const filtered =
    range === "both"
      ? list.filter((product) => product.range !== "none")
      : list.filter((product) => product.range === range);

  return sortFeaturedFirst(filtered.length ? filtered : list);
}

export function packSizesForCategory(categorySlug: string): string[] {
  const found = new Set<string>();
  for (const product of productsInCategory(categorySlug)) {
    for (const pack of product.packs) found.add(pack.size);
  }
  return [...found].sort((a, b) => {
    const ai = PACK_ORDER.indexOf(a);
    const bi = PACK_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
}

export function lowestPackPrice(product: ChatProduct): number | null {
  const prices = product.packs
    .map((pack) => pack.price)
    .filter((price): price is number => price !== null);
  return prices.length ? Math.min(...prices) : null;
}

const STOPWORDS = new Set([
  "paint",
  "paints",
  "jsd",
  "product",
  "products",
  "price",
  "prices",
  "cost",
  "colour",
  "color",
  "need",
  "want",
  "show",
  "for",
  "the",
  "and",
  "with",
]);

/** Rule-based keyword search over existing catalogue data only. */
export function searchCatalogue(raw: string): ChatProduct[] {
  const normalized = raw
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!normalized) return [];
  const tokens = normalized
    .split(" ")
    .filter((token) => token.length >= 3 && !STOPWORDS.has(token));
  if (!tokens.length) return [];

  const scored = chatProducts
    .map((product, index) => {
      const haystack = [
        product.name,
        product.type,
        product.category,
        product.categories.join(" "),
        product.slug,
      ]
        .join(" ")
        .toLowerCase();
      let score = 0;
      for (const token of tokens) {
        if (haystack.includes(token)) score += 1;
      }
      if (tokens.includes(product.type.toLowerCase())) score += 2;
      return { product, score, index };
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.product.featured) - Number(a.product.featured) ||
        a.index - b.index,
    );

  return scored.map((item) => item.product);
}
