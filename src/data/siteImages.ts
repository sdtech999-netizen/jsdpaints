/**
 * Central image configuration for the JSD Paints website.
 *
 * Update an image in ONE place here and every section that uses it will pick
 * up the change. Components and data files should never hard-code an image
 * path of their own.
 *
 * Image policy:
 * - `companyPhoto: true` is genuine JSD Paints / Jaskan SD Technologies material.
 * - All other images are royalty-free stock photographs used to illustrate the
 *   relevant section. Replace them with genuine JSD photographs wherever the
 *   company has a suitable picture available.
 *
 * Attribution and licence details for every stock image are maintained in
 * `public/images/CREDITS.md`.
 */
export interface SiteImage {
  /** Public path under /public. */
  src: string;
  /** Descriptive alt text for accessibility and SEO. */
  alt: string;
  /** Photographer / source credit. */
  credit?: string;
  /** Licence the image is used under. */
  licence?: string;
  /** True only for genuine JSD company photographs. */
  companyPhoto?: boolean;
  /** Optional CSS object-position override for unusually cropped subjects. */
  objectPosition?: string;
  /** True when a genuine JSD photograph would be better if one exists. */
  replaceWithCompanyPhoto?: boolean;
}

const PEXELS_LICENCE = "Pexels License (free for commercial use)";
const UNSPLASH_LICENCE = "Unsplash License (free for commercial use)";

export const siteImages = {
  /**
   * Approved homepage hero image. Do not replace without sign-off; the hero
   * layout, headline and image treatment are approved.
   */
  hero: {
    src: "/images/interior-sage.jpg",
    alt: "A freshly painted living room with sage green walls and natural light",
    credit: "Unsplash",
    licence: UNSPLASH_LICENCE,
    replaceWithCompanyPhoto: true,
  } satisfies SiteImage,

  /** Used for social preview images and structured data. */
  og: {
    src: "/images/interior-sage.jpg",
    alt: "A brightly painted living room by JSD Paints",
    credit: "Unsplash",
    licence: UNSPLASH_LICENCE,
  } satisfies SiteImage,

  welcome: {
    /** Replace with a genuine JSD application/training photograph if available. */
    main: {
      src: "/images/welcome-main.jpg",
      alt: "A professional painter applying paint to an interior wall",
      credit: "Pexels – Antoni Shkraba",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    /** Replace with a genuine JSD colour-mixing or shop photograph if available. */
    overlay: {
      src: "/images/welcome-overlay.jpg",
      alt: "Gloved hands mixing blue paint pigment for a custom colour",
      credit: "Pexels – Thirdman",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  /** One distinct image per product category. */
  categories: {
    interior: {
      src: "/images/cat-interior.jpg",
      alt: "Modern living room with warm painted walls and natural light",
      credit: "Unsplash",
      licence: UNSPLASH_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exterior: {
      src: "/images/cat-exterior.jpg",
      alt: "Modern Indian residential building exterior with a freshly painted facade",
      credit: "Pexels – Vihan Patil",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    primer: {
      src: "/images/cat-primer.jpg",
      alt: "Professional painter applying primer to an interior wall during preparation",
      credit: "Pexels – Antoni Shkraba",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    dampProof: {
      src: "/images/cat-damp-proof.jpg",
      alt: "Waterproofing work being carried out on a flat roof",
      credit: "Pexels – Bulat843",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    ceiling: {
      src: "/images/cat-ceiling.jpg",
      alt: "Bright modern ceiling with architectural skylight detailing",
      credit: "Pexels – Alex Kalinin",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    finishes: {
      src: "/images/cat-finishes.jpg",
      alt: "Red paint brush stroke showing a smooth painted wall finish",
      credit: "Pexels – Arturo A",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    base: {
      src: "/images/cat-base.jpg",
      alt: "Colour swatch fan used for paint base and tinting selection",
      credit: "Pexels – cottonbro studio",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    speciality: {
      src: "/images/cat-speciality.jpg",
      alt: "Worker spray-applying an industrial protective coating to a metal structure",
      credit: "Pexels – Felipe Silva",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  ranges: {
    economy: {
      src: "/images/range-economy.jpg",
      alt: "A range of open paint cans in different colours",
      credit: "Pexels – David Waschbüsch",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    premium: {
      src: "/images/range-premium.jpg",
      alt: "Modern bedroom with a deep green accent wall and warm furnishings",
      credit: "Pexels – Image Hunter",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  manufacturing: {
    /** Genuine JSD production-area photograph. */
    machinery: {
      src: "/images/jsd-manufacturing.jpg",
      alt: "Paint mixing machinery at the JSD production area",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    /** Replace with a genuine JSD mixing photograph if available. */
    mixing: {
      src: "/images/manufacturing-mixing.jpg",
      alt: "White paint being mixed in a bucket during production",
      credit: "Pexels – Tima Miroshnichenko",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    /** Replace with a genuine JSD factory-floor photograph if available. */
    production: {
      src: "/images/manufacturing-production.jpg",
      alt: "Industrial production machinery on a factory floor",
      credit: "Pexels – Mazhar Ulazhar",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  business: {
    /** Replace each plan image with a genuine JSD shop, dealer or factory photo if available. */
    planD: {
      src: "/images/plan-d-starter.jpg",
      alt: "A teal paint can ready for a starter paint business",
      credit: "Pexels – Airam Dato-on",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    planC: {
      src: "/images/plan-c-trading.jpg",
      alt: "Paint cans and a roller prepared for paint trading and supply",
      credit: "Pexels – Pavel Danilyuk",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    planB: {
      src: "/images/plan-b-shop.jpg",
      alt: "Paint tins, rollers and decorating tools arranged on shop shelves",
      credit: "Pexels – Anna Shvets",
      licence: PEXELS_LICENCE,
      objectPosition: "50% 70%",
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    planA: {
      src: "/images/plan-a-factory.jpg",
      alt: "Industrial production machinery inside a modern factory",
      credit: "Pexels – Anna Shvets",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    planADetailOne: {
      src: "/images/plan-a-detail-1.jpg",
      alt: "Worker operating an industrial mixing machine",
      credit: "Pexels – Bulat843",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    planADetailTwo: {
      src: "/images/plan-a-detail-2.jpg",
      alt: "Worker spray-applying a protective coating inside a factory",
      credit: "Pexels – Full Blown Coatings",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  about: {
    /** Genuine JSD shopfront photograph. */
    shop: {
      src: "/images/jsd-shop-sign.jpg",
      alt: "JSD Paints shop front in Vyasarpadi, Chennai",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    /** Genuine JSD team photograph. */
    team: {
      src: "/images/jsd-team.jpg",
      alt: "JSD production team preparing paint materials",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
  },

  /** Replace with a genuine JSD product or showroom photograph if available. */
  cta: {
    src: "/images/cta-paint-cans.jpg",
    alt: "Paint cans and a roller arranged for a painting project",
    credit: "Pexels – Ksenia Chernaya",
    licence: PEXELS_LICENCE,
    replaceWithCompanyPhoto: true,
  } satisfies SiteImage,

  /** Genuine JSD product photographs. */
  products: {
    royalMatte: {
      src: "/images/jsd-royal-matte.jpg",
      alt: "JSD Royal Maxima matte finish paint bucket",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    royalGlossy: {
      src: "/images/jsd-royal-glossy.jpg",
      alt: "JSD Royal Maxima glossy finish paint bucket",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    hydrolock: {
      src: "/images/jsd-hydrolock.jpg",
      alt: "HydroLock 301 advanced waterproofing liquid pack",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    dampProof: {
      src: "/images/jsd-damp-proof.jpg",
      alt: "JSD damp proof and terrace cooling paint bucket",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
  },

  /** Editorial stock imagery for blog articles. Replace with JSD photos where relevant. */
  blog: {
    interiorExterior: {
      src: "/images/blog-interior-exterior.jpg",
      alt: "Bright modern living room with freshly painted walls",
      credit: "Unsplash",
      licence: UNSPLASH_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    primer: {
      src: "/images/blog-primer.jpg",
      alt: "Close-up of a paint roller applying white paint to a wall",
      credit: "Pexels – Blue Bird",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    colour: {
      src: "/images/blog-colour.jpg",
      alt: "Sage green bedroom with warm orange and mustard accents",
      credit: "Unsplash",
      licence: UNSPLASH_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    dampness: {
      src: "/images/blog-dampness.jpg",
      alt: "Water-stained concrete wall showing signs of damp",
      credit: "Pexels – Dirk Schuneman",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    business: {
      src: "/images/blog-business.jpg",
      alt: "Bright shelves inside a small retail business",
      credit: "Pexels – Polina Tankilevitch",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    shopTips: {
      src: "/images/blog-shop-tips.jpg",
      alt: "Paint tubes and decorating supplies arranged on shop shelves",
      credit: "Pexels – Rabiş (cropped to remove store signage)",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },

  /**
   * Gallery-only company photographs. Product photos are referenced from
   * `products` above, so their paths stay in one place.
   */
  gallery: {
    shop: {
      src: "/images/jsd-shop.jpg",
      alt: "JSD Paints shop front in Vyasarpadi, Chennai",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
    brand: {
      src: "/images/jsd-splash.jpg",
      alt: "Colour splash artwork from JSD Paints company material",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
  },

  /**
   * Testimonials intentionally use initials rather than stock portraits, so no
   * customer identity is invented. Add genuine customer photos here only with
   * written permission.
   */
  testimonials: {
    portraits: [],
  },

  /** Genuine JSD brand asset used in the header and footer lockup. */
  brand: {
    logo: {
      src: "/images/jsd-logo.webp",
      alt: "JSD Paints logo — Colour Your World",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
  },

  /** Authentic pack photographs used only as secondary product-card overlays. */
  packs: {
    dampProof: {
      src: "/images/pack-damp-proof.webp",
      alt: "JSD damp proof, cooling and terrace paint bucket",
      credit: "JSD Paints company material",
      companyPhoto: true,
    } satisfies SiteImage,
  },

  /**
   * Application and mood photography for product cards and editorial collages.
   * These are royalty-free stock photographs used to illustrate the surface
   * or room type; they are never presented as specific JSD product packs.
   */
  applications: {
    livingBlue: {
      src: "/images/editorial/living-blue.webp",
      alt: "Living room with a deep blue painted accent wall and modern media unit",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    livingOrange: {
      src: "/images/editorial/living-orange.webp",
      alt: "Bright living room with a warm terracotta orange painted feature wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    livingGreen: {
      src: "/images/editorial/living-green.webp",
      alt: "Fresh living room with a soft green painted wall and natural light",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    bedroomBlue: {
      src: "/images/editorial/bedroom-blue.webp",
      alt: "Bedroom with a bold cobalt blue painted accent wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    bedroomGreen: {
      src: "/images/editorial/bedroom-green.webp",
      alt: "Minimal bedroom with a deep green painted accent wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    bedroomYellow: {
      src: "/images/editorial/bedroom-yellow.webp",
      alt: "Warm bedroom interior with a mustard yellow painted wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exteriorYellow: {
      src: "/images/editorial/exterior-yellow.webp",
      alt: "Sunny yellow painted house exterior with a contrasting front door",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exteriorVilla: {
      src: "/images/editorial/exterior-villa.webp",
      alt: "Traditional white and blue painted house exterior in India",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    painterWall: {
      src: "/images/editorial/painter-wall.webp",
      alt: "Painter applying a fresh coat to an interior wall with a roller",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    painterRoller: {
      src: "/images/editorial/painter-roller.webp",
      alt: "Close-up of a roller applying a soft grey-blue paint to a wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    ceilingWhite: {
      src: "/images/editorial/ceiling-white.webp",
      alt: "Bright white ceiling in a finished, softly lit interior",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    swatchesFan: {
      src: "/images/editorial/swatches-fan.webp",
      alt: "Paint colour swatch fan for base and tinting selection",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    roofFinish: {
      src: "/images/editorial/roof-finish.webp",
      alt: "Worker finishing a protected terrace roof surface",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    roofTerrace: {
      src: "/images/editorial/roof-terrace.webp",
      alt: "Worker applying a protective coating across a sunlit terrace roof",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    roofKneel: {
      src: "/images/editorial/roof-kneel.webp",
      alt: "Worker laying a waterproofing membrane on a sunlit terrace",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    roofTorch: {
      src: "/images/editorial/roof-torch.webp",
      alt: "Worker applying a torch-down waterproofing membrane on a roof",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    floorConcrete: {
      src: "/images/editorial/floor-concrete.webp",
      alt: "Finished smooth concrete floor surface in a bright interior",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exteriorPrimerLadder: {
      src: "/images/editorial/ext-primer-ladder.webp",
      alt: "Painter on a ladder refreshing an exterior building wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exteriorPrimerScaffold: {
      src: "/images/editorial/ext-primer-scaffold.webp",
      alt: "Painter on scaffolding applying a fresh coat to an exterior wall",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
    exteriorPrimerHouse: {
      src: "/images/editorial/ext-primer-house.webp",
      alt: "Painter applying a fresh coat to the exterior of a house",
      licence: PEXELS_LICENCE,
      replaceWithCompanyPhoto: true,
    } satisfies SiteImage,
  },
} as const;

export type SiteImages = typeof siteImages;
