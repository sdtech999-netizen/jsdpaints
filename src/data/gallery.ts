import { siteImages } from "./siteImages";

export type GalleryCategory =
  | "Products"
  | "Manufacturing"
  | "Retail"
  | "Brand";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  authentic: boolean;
}

/**
 * Genuine JSD company photographs only. Do not pad the gallery by repeating
 * the same image; add new company photographs as they become available.
 */
export const galleryItems: GalleryItem[] = [
  {
    src: siteImages.products.royalMatte.src,
    alt: siteImages.products.royalMatte.alt,
    caption: "JSD Royal Maxima – matte finish",
    category: "Products",
    authentic: true,
  },
  {
    src: siteImages.products.royalGlossy.src,
    alt: siteImages.products.royalGlossy.alt,
    caption: "JSD Royal Maxima – glossy finish",
    category: "Products",
    authentic: true,
  },
  {
    src: siteImages.products.hydrolock.src,
    alt: siteImages.products.hydrolock.alt,
    caption: "HydroLock 301 waterproofing",
    category: "Products",
    authentic: true,
  },
  {
    src: siteImages.products.dampProof.src,
    alt: siteImages.products.dampProof.alt,
    caption: "Damp proof / terrace cooling paint",
    category: "Products",
    authentic: true,
  },
  {
    src: siteImages.manufacturing.machinery.src,
    alt: siteImages.manufacturing.machinery.alt,
    caption: "Paint mixing machinery",
    category: "Manufacturing",
    authentic: true,
  },
  {
    src: siteImages.about.team.src,
    alt: siteImages.about.team.alt,
    caption: "Production and material preparation",
    category: "Manufacturing",
    authentic: true,
  },
  {
    src: siteImages.gallery.shop.src,
    alt: siteImages.gallery.shop.alt,
    caption: "JSD Paints retail presence, Vyasarpadi",
    category: "Retail",
    authentic: true,
  },
  {
    src: siteImages.gallery.brand.src,
    alt: siteImages.gallery.brand.alt,
    caption: "Colour work from JSD company material",
    category: "Brand",
    authentic: true,
  },
];

export const galleryDisclaimer =
  "All images in this gallery are genuine JSD Paints company photographs. More company photographs will be added as they become available.";
