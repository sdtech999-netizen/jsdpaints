import { siteImages } from "./siteImages";

export type PackSize = "1L" | "4L" | "10L" | "20L";
export type RangeKey = "economy" | "premium" | "none";

export interface ProductPack {
  size: PackSize;
  price: number | null;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  categories: string[];
  range: RangeKey;
  type: string;
  packs: ProductPack[];
  summary: string;
  application: string;
  benefits: string[];
  image?: string;
  accent: string;
  featured?: boolean;
  priceOnRequest?: boolean;
}

export interface ProductCategory {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  accent: string;
  icon:
    | "paint-roller"
    | "house"
    | "primer"
    | "droplets"
    | "ceiling"
    | "sparkles"
    | "layers"
    | "shield";
}

const SIZES: PackSize[] = ["1L", "4L", "10L", "20L"];

function packs(prices: (number | null)[]): ProductPack[] {
  return SIZES.map((size, index) => ({ size, price: prices[index] ?? null }));
}

const standardBenefits = [
  "Part of the JSD decorative paint range",
  "Available across the listed pack sizes",
  "5-year company warranty as stated on the current price list",
];

export const productCategories: ProductCategory[] = [
  {
    slug: "interior-paints",
    name: "Interior Paints",
    short: "Fresh, comfortable finishes for living spaces.",
    description:
      "Interior emulsion paints from the economy and premium ranges, for walls and ceilings inside the home.",
    image: siteImages.categories.interior.src,
    imageAlt: siteImages.categories.interior.alt,
    accent: "#1673B9",
    icon: "paint-roller",
  },
  {
    slug: "exterior-paints",
    name: "Exterior Paints",
    short: "Colour and protection for outside walls.",
    description:
      "Exterior emulsion paints for the outside of buildings, available in economy and premium options.",
    image: siteImages.categories.exterior.src,
    imageAlt: siteImages.categories.exterior.alt,
    accent: "#E2725B",
    icon: "house",
  },
  {
    slug: "primers",
    name: "Primers",
    short: "A prepared surface makes a better finish.",
    description:
      "Interior and exterior primers that prepare a surface before the finishing coat is applied.",
    image: siteImages.categories.primer.src,
    imageAlt: siteImages.categories.primer.alt,
    accent: "#7FA98E",
    icon: "primer",
  },
  {
    slug: "damp-proof-waterproofing",
    name: "Damp Proof & Waterproofing",
    short: "Protection against damp, heat and water.",
    description:
      "Damp proof, cooling and terrace paints, plus HydroLock waterproofing for terraces, roofs and wet areas.",
    image: siteImages.categories.dampProof.src,
    imageAlt: siteImages.categories.dampProof.alt,
    accent: "#2E8B8B",
    icon: "droplets",
  },
  {
    slug: "ceiling-paints",
    name: "Ceiling Paints",
    short: "Smooth, even finishes overhead.",
    description:
      "Latex ceiling paints in matte finishes, available in economy and premium ranges.",
    image: siteImages.categories.ceiling.src,
    imageAlt: siteImages.categories.ceiling.alt,
    accent: "#7B4E8C",
    icon: "ceiling",
  },
  {
    slug: "glossy-matte-finishes",
    name: "Glossy & Matte Finishes",
    short: "Choose the sheen that suits the room.",
    description:
      "Royal matte and glossy finish paints for customers who want a specific look and feel.",
    image: siteImages.categories.finishes.src,
    imageAlt: siteImages.categories.finishes.alt,
    accent: "#F6B943",
    icon: "sparkles",
  },
  {
    slug: "base-paints",
    name: "Base Paints",
    short: "The starting point for a colour story.",
    description:
      "Yellow and red base paints used as part of a paint shop or tinting setup. Ask JSD for current availability.",
    image: siteImages.categories.base.src,
    imageAlt: siteImages.categories.base.alt,
    accent: "#F08A5D",
    icon: "layers",
  },
  {
    slug: "speciality-coatings",
    name: "Speciality Coatings",
    short: "Purpose-built products for specific surfaces.",
    description:
      "Waterproofing, heat-resistant and floor coatings for applications that need more than a standard wall paint.",
    image: siteImages.categories.speciality.src,
    imageAlt: siteImages.categories.speciality.alt,
    accent: "#0D4A79",
    icon: "shield",
  },
];

export const products: Product[] = [
  // ---------------------------------------------------------------- ECONOMY
  {
    slug: "economy-interior-primer",
    name: "Interior Primer – Economy",
    category: "primers",
    categories: ["primers"],
    range: "economy",
    type: "Primer",
    packs: packs([100, 340, 800, 1500]),
    summary:
      "An economy interior primer in the Tractor & Ace quality range, applied before the finishing coat.",
    application: "Interior walls and surfaces, as a preparatory primer coat.",
    benefits: standardBenefits,
    accent: "#1673B9",
    featured: true,
  },
  {
    slug: "economy-exterior-primer",
    name: "Exterior Primer – Economy",
    category: "primers",
    categories: ["primers"],
    range: "economy",
    type: "Primer",
    packs: packs([110, 400, 900, 1700]),
    summary:
      "An economy exterior primer in the Tractor & Ace quality range for surfaces before exterior painting.",
    application: "Exterior walls and surfaces, as a preparatory primer coat.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
  },
  {
    slug: "economy-interior-paint",
    name: "Interior Paint – Economy",
    category: "interior-paints",
    categories: ["interior-paints"],
    range: "economy",
    type: "Interior Emulsion",
    packs: packs([130, 480, 1100, 2200]),
    summary:
      "An affordable interior emulsion for everyday wall painting, part of the economy range.",
    application: "Interior walls after surface preparation and priming.",
    benefits: standardBenefits,
    accent: "#1673B9",
    featured: true,
  },
  {
    slug: "economy-exterior-paint",
    name: "Exterior Paint – Economy",
    category: "exterior-paints",
    categories: ["exterior-paints"],
    range: "economy",
    type: "Exterior Emulsion",
    packs: packs([160, 600, 1400, 2800]),
    summary:
      "An affordable exterior emulsion for outside walls, part of the JSD economy range.",
    application: "Exterior walls after surface preparation and priming.",
    benefits: standardBenefits,
    accent: "#E2725B",
  },
  {
    slug: "economy-royal-matte-finish",
    name: "Royal Matte Finish (Ceiling) Paint – Latex",
    category: "ceiling-paints",
    categories: ["ceiling-paints", "glossy-matte-finishes", "interior-paints"],
    range: "economy",
    type: "Ceiling Paint",
    packs: packs([240, 900, 2200, 4400]),
    summary:
      "A matte latex ceiling paint in the economy range, for a smooth, low-sheen ceiling finish.",
    application: "Interior ceilings, after surface preparation and priming.",
    benefits: standardBenefits,
    accent: "#7B4E8C",
    featured: true,
  },
  {
    slug: "economy-royal-glossy-finish",
    name: "Royal Glossy Finish (Shining) Paint – Luxury",
    category: "glossy-matte-finishes",
    categories: ["glossy-matte-finishes"],
    range: "economy",
    type: "Glossy Finish",
    packs: packs([250, 1000, 2400, 4800]),
    summary:
      "A glossy finish paint in the economy range, for customers who prefer a shining finish.",
    application: "Interior walls and surfaces, after preparation and priming.",
    benefits: standardBenefits,
    accent: "#F6B943",
  },

  // ---------------------------------------------------- DAMP PROOF / COOLING
  {
    slug: "damp-proof-eco-1",
    name: "Damp Proof / Cooling / Terrace Paint – Eco 1",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([160, 600, 1400, 2800]),
    summary:
      "Entry-level damp proof / cooling / terrace paint for surfaces exposed to damp and heat.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
    featured: true,
  },
  {
    slug: "damp-proof-eco-2",
    name: "Damp Proof / Cooling / Terrace Paint – Eco 2",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([170, 650, 1600, 3000]),
    summary:
      "A damp proof / cooling / terrace paint option positioned above Eco 1 in the range.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
  },
  {
    slug: "damp-proof-eco-3",
    name: "Damp Proof / Cooling / Terrace Paint – Eco 3",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([200, 750, 1800, 3600]),
    summary:
      "A mid-range damp proof / cooling / terrace paint for residential and commercial surfaces.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
  },
  {
    slug: "damp-proof-eco-4",
    name: "Damp Proof / Cooling / Terrace Paint – Eco 4",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([240, 950, 2200, 4400]),
    summary:
      "The top Eco option in the damp proof / cooling / terrace paint line.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
  },
  {
    slug: "damp-proof-m5",
    name: "Damp Proof / Cooling / Terrace Paint – M5",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([340, 1300, 3250, 6500]),
    summary:
      "An upgraded damp proof / cooling / terrace product in the M series.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#0D4A79",
  },
  {
    slug: "damp-proof-g6",
    name: "Damp Proof / Cooling / Terrace Paint – G6",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([360, 1400, 3400, 6800]),
    summary:
      "A higher-positioned damp proof / cooling / terrace paint in the G series.",
    application: "Terraces, roofs and walls where damp proof or cooling paint is specified.",
    benefits: standardBenefits,
    accent: "#0D4A79",
  },
  {
    slug: "uv-ultra-cooling-m7",
    name: "UV Ultra Cooling / Terrace Paint – M7",
    category: "damp-proof-waterproofing",
    categories: ["damp-proof-waterproofing"],
    range: "economy",
    type: "Damp Proof",
    packs: packs([380, 1500, 3500, 7000]),
    summary:
      "The top product in the damp proof / cooling / terrace line, positioned as UV ultra cooling.",
    application: "Terraces, roofs and walls where UV cooling or damp proof paint is specified.",
    benefits: standardBenefits,
    accent: "#0D4A79",
  },

  // ---------------------------------------------------------------- PREMIUM
  {
    slug: "premium-interior-primer",
    name: "Interior Primer – Premium",
    category: "primers",
    categories: ["primers"],
    range: "premium",
    type: "Primer",
    packs: packs([140, 500, 1300, 2500]),
    summary:
      "A premium interior primer in the Royal Apcolite & Ultima Apex quality range.",
    application: "Interior walls and surfaces, as a preparatory primer coat.",
    benefits: standardBenefits,
    accent: "#1673B9",
    featured: true,
  },
  {
    slug: "premium-exterior-primer",
    name: "Exterior Primer – Premium",
    category: "primers",
    categories: ["primers"],
    range: "premium",
    type: "Primer",
    packs: packs([170, 650, 1600, 3100]),
    summary:
      "A premium exterior primer in the Royal Apcolite & Ultima Apex quality range.",
    application: "Exterior walls and surfaces, as a preparatory primer coat.",
    benefits: standardBenefits,
    accent: "#2E8B8B",
  },
  {
    slug: "premium-interior-paint",
    name: "Interior Paint – Premium",
    category: "interior-paints",
    categories: ["interior-paints"],
    range: "premium",
    type: "Interior Emulsion",
    packs: packs([200, 780, 1900, 3700]),
    summary:
      "A premium interior emulsion for customers looking for a different finish and product range.",
    application: "Interior walls after surface preparation and priming.",
    benefits: standardBenefits,
    accent: "#1673B9",
    featured: true,
  },
  {
    slug: "premium-exterior-paint",
    name: "Exterior Paint – Premium",
    category: "exterior-paints",
    categories: ["exterior-paints"],
    range: "premium",
    type: "Exterior Emulsion",
    packs: packs([250, 950, 2300, 4600]),
    summary:
      "A premium exterior emulsion for outside walls, part of the premium range.",
    application: "Exterior walls after surface preparation and priming.",
    benefits: standardBenefits,
    accent: "#E2725B",
  },
  {
    slug: "premium-royal-matte-finish",
    name: "Royal Matte Finish (Ceiling) Paint – Latex",
    category: "ceiling-paints",
    categories: ["ceiling-paints", "glossy-matte-finishes", "interior-paints"],
    range: "premium",
    type: "Ceiling Paint",
    packs: packs([350, 1350, 3300, 6600]),
    summary:
      "The premium Royal Matte ceiling paint, presented in the JSD Royal Maxima matte finish pack.",
    application: "Interior ceilings, after surface preparation and priming.",
    benefits: [
      "Smooth matte finish",
      "Washable & stain resistant (as stated on the product pack)",
      "Long lasting (as stated on the product pack)",
      "Low VOC (as stated on the product pack)",
    ],
    accent: "#7B4E8C",
    image: siteImages.products.royalMatte.src,
    featured: true,
  },
  {
    slug: "premium-royal-glossy-finish",
    name: "Royal Glossy Finish (Shining) Paint – Luxury",
    category: "glossy-matte-finishes",
    categories: ["glossy-matte-finishes"],
    range: "premium",
    type: "Glossy Finish",
    packs: packs([370, 1400, 3500, 7000]),
    summary:
      "The premium Royal Glossy luxury finish, presented in the JSD Royal Maxima glossy sheen pack.",
    application: "Interior walls and surfaces, after preparation and priming.",
    benefits: [
      "Mirror-like glossy sheen",
      "Rich & vibrant colour (as stated on the product pack)",
      "Washable & easy to clean (as stated on the product pack)",
      "Low VOC (as stated on the product pack)",
    ],
    accent: "#0D4A79",
    image: siteImages.products.royalGlossy.src,
    featured: true,
  },

  // ------------------------------------------------------- ENQUIRE-ONLY ITEMS
  {
    slug: "hydrolock-301",
    name: "HydroLock 301 – Advanced Waterproofing Liquid",
    category: "speciality-coatings",
    categories: ["speciality-coatings", "damp-proof-waterproofing"],
    range: "none",
    type: "Waterproofing",
    packs: [{ size: "10L", price: null }],
    summary:
      "A waterproofing liquid mixed with cement for terraces, roofs, wet areas and sumps. Current pricing is available on enquiry.",
    application:
      "Terraces, roofs, wet areas, sumps and cement slurry coatings, following the pack directions.",
    benefits: [
      "Seals leaks and cracks (as stated on the product pack)",
      "Strong bonding (as stated on the product pack)",
      "Flexible protection (as stated on the product pack)",
      "For cement slurry coating (as stated on the product pack)",
    ],
    accent: "#0D4A79",
    image: siteImages.products.hydrolock.src,
    featured: true,
    priceOnRequest: true,
  },
  {
    slug: "yellow-base-paint",
    name: "Yellow Base Paint",
    category: "base-paints",
    categories: ["base-paints"],
    range: "none",
    type: "Base Paint",
    packs: [
      { size: "1L", price: null },
      { size: "4L", price: null },
    ],
    summary:
      "A yellow base paint used in paint shop and tinting setups. Pack pricing is confirmed on enquiry.",
    application: "As a base or tinting component in a paint shop setup.",
    benefits: [
      "Used with the Plan B colour tinting setup",
      "Available in 1L and 4L options",
      "Current price and availability confirmed on enquiry",
    ],
    accent: "#F6B943",
    priceOnRequest: true,
  },
  {
    slug: "red-base-paint",
    name: "Red Base Paint",
    category: "base-paints",
    categories: ["base-paints"],
    range: "none",
    type: "Base Paint",
    packs: [
      { size: "1L", price: null },
      { size: "4L", price: null },
    ],
    summary:
      "A red base paint used in paint shop and tinting setups. Pack pricing is confirmed on enquiry.",
    application: "As a base or tinting component in a paint shop setup.",
    benefits: [
      "Used with the Plan B colour tinting setup",
      "Available in 1L and 4L options",
      "Current price and availability confirmed on enquiry",
    ],
    accent: "#E2725B",
    priceOnRequest: true,
  },
  {
    slug: "sd-heat-resistant-coating",
    name: "SD Heat Resistant Coating",
    category: "speciality-coatings",
    categories: ["speciality-coatings"],
    range: "none",
    type: "Speciality",
    packs: [{ size: "1L", price: null }],
    summary:
      "A speciality heat resistant coating listed in the SD product catalogue. Pricing and technical details are on request.",
    application:
      "Surfaces requiring a heat resistant coating. Confirm the correct grade and application method with JSD.",
    benefits: [
      "Speciality coating outside the standard decorative range",
      "Current pricing and technical data confirmed on enquiry",
    ],
    accent: "#E2725B",
    priceOnRequest: true,
  },
  {
    slug: "floor-paint-matt-economy",
    name: "Floor Paint – Matt Economy",
    category: "speciality-coatings",
    categories: ["speciality-coatings"],
    range: "none",
    type: "Speciality",
    packs: [{ size: "20L", price: null }],
    summary:
      "An economy matt floor paint for floor applications. Current pricing and availability are confirmed on enquiry.",
    application: "Floor surfaces. Confirm surface preparation and usage with JSD.",
    benefits: [
      "Matt economy floor coating",
      "20L pack option",
      "Current pricing confirmed on enquiry",
    ],
    accent: "#4A5B6E",
    priceOnRequest: true,
  },
];

export const packSizeOptions: PackSize[] = SIZES;

export const rangeLabels: Record<RangeKey, string> = {
  economy: "Economy",
  premium: "Premium",
  none: "Enquire",
};

export const productTypes = Array.from(
  new Set(products.map((product) => product.type)),
).sort();

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return productCategories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: string) {
  return products.filter((product) => product.categories.includes(slug));
}

export function relatedProducts(product: Product, limit = 3) {
  return products
    .filter(
      (candidate) =>
        candidate.slug !== product.slug &&
        candidate.categories.some((category) =>
          product.categories.includes(category),
        ),
    )
    .slice(0, limit);
}

/**
 * Structured specification fields shown on product pages.
 *
 * Only values that can be derived from the supplied catalogue are returned.
 * Coverage, drying time and technical values are never guessed: they are
 * flagged "Refer to pack label" or "Confirm with JSD" until verified data is
 * supplied for each pack.
 */
export interface ProductSpecs {
  suitability: string;
  finishes: string;
  coverage: string;
  dryingTime: string;
  technicalData: string;
  applicationNote: string;
}

const CONFIRM = "Confirm with JSD";
const LABEL = "Refer to pack label";

export function productSpecs(product: Product): ProductSpecs {
  const name = product.name.toLowerCase();
  let suitability = CONFIRM;
  switch (product.category) {
    case "interior-paints":
      suitability = "Interior walls";
      break;
    case "exterior-paints":
      suitability = "Exterior walls";
      break;
    case "primers":
      suitability = name.includes("exterior") ? "Exterior surfaces (preparatory primer)" : "Interior surfaces (preparatory primer)";
      break;
    case "ceiling-paints":
      suitability = "Interior ceilings";
      break;
    case "glossy-matte-finishes":
      suitability = "Interior walls and surfaces";
      break;
    case "damp-proof-waterproofing":
      suitability = product.slug === "hydrolock-301"
        ? "Terraces, roofs, wet areas and sumps (per pack directions)"
        : "Terraces, roofs and damp-prone walls";
      break;
    case "base-paints":
      suitability = "Paint shop tinting setup (base component, not a finishing coat)";
      break;
    case "speciality-coatings":
      suitability = product.slug === "floor-paint-matt-economy" ? "Floor surfaces (confirm use with JSD)" : CONFIRM;
      break;
  }

  let finishes = CONFIRM;
  if (name.includes("matte") && name.includes("ceiling")) finishes = "Matte (low sheen, ceiling)";
  else if (name.includes("glossy")) finishes = "Glossy (shining)";
  else if (name.includes("floor")) finishes = "Matt";

  return {
    suitability,
    finishes,
    coverage: LABEL,
    dryingTime: LABEL,
    technicalData: "Request the current Technical Data Sheet (TDS) before application. Values are confirmed per pack and batch.",
    applicationNote: product.application,
  };
}

export function lowestPrice(product: Product) {
  const prices = product.packs
    .map((pack) => pack.price)
    .filter((price): price is number => price !== null);
  return prices.length ? Math.min(...prices) : null;
}

export function priceRange(product: Product) {
  const prices = product.packs
    .map((pack) => pack.price)
    .filter((price): price is number => price !== null);
  if (!prices.length) return null;
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
