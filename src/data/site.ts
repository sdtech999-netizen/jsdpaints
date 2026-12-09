/**
 * CENTRAL COMPANY SETTINGS
 * ------------------------------------------------------------------
 * Update contact details, phone numbers and links in this one file.
 * Values below are taken from the company's current price list and
 * sales material supplied with this project. Confirm with management
 * before publishing any change.
 */

const envSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://jsdpaints.com";

/** Host name only, e.g. "jsdpaints.com". Used for display text. */
export const siteDomain = new URL(envSiteUrl).host.replace(/^www\./, "");

export const site = {
  name: "JSD Paints",
  legalName: "Jaskan SD Technologies India Pvt Ltd",
  shortLegalName: "Jaskan SD Technologies",
  tagline: "Colour Your World. Build Your Future.",
  description:
    "JSD Paints offers decorative paint products across economy and premium ranges, along with paint business and own-brand manufacturing opportunities through Jaskan SD Technologies India Pvt Ltd, Chennai.",
  url: envSiteUrl,
  established: 2013,
  incorporated: 2020,
  gst: "33AAECJ9946R1ZO",
  cin: "U24304TN2020PTC139081",
  priceListDate: "09-05-2026",
  productWarranty: "5-year company warranty as stated on the current price list",
  address: {
    line1: "No. 28, Ponappan Street",
    line2: "Vyasarpadi",
    landmark: "Opp. Vyasarpadi Fish Market",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600039",
    country: "India",
    mapQuery:
      "No. 28, Ponappan Street, Vyasarpadi, Chennai, Tamil Nadu 600039",
  },
  phones: [
    { label: "Sales & WhatsApp", display: "+91 73050 90651", tel: "+917305090651", whatsapp: true },
    { label: "Sales", display: "+91 91500 43873", tel: "+919150043873" },
    { label: "Business plans", display: "+91 73050 90650", tel: "+917305090650" },
    { label: "Office", display: "+91 80438 88113", tel: "+918043888113" },
  ],
  whatsapp: {
    number: "917305090651",
    display: "+91 73050 90651",
  },
  /**
   * No verified company email was supplied with the project material.
   * Leave as null rather than inventing an address. Add a verified
   * address here if management provides one.
   */
  email: null as string | null,
  /**
   * Only verified social profiles should be listed. Add e.g.
   * { label: "Instagram", href: "https://instagram.com/..." }
   * when management supplies the official handles.
   */
  social: [] as { label: string; href: string }[],
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Business Opportunities", href: "/business-opportunities" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

export const addressLines = [
  site.address.line1,
  site.address.line2,
  `${site.address.city} – ${site.address.pincode}, ${site.address.state}`,
  site.address.country,
];

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city} – ${site.address.pincode}, ${site.address.state}, ${site.address.country}`;

export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  site.address.mapQuery,
)}`;

export const telHref = (tel: string) => `tel:${tel.replace(/\s+/g, "")}`;
