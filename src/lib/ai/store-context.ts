/**
 * Server-only WooCommerce context reader.
 *
 * Fetches live product prices, pack sizes, stock status and the published
 * store policies from the custom WordPress catalog endpoint. Results are
 * cached briefly in memory; no product catalogue is hardcoded here.
 */
import { getAiConfig } from "./config";

export interface StorePack {
  size: string;
  price: number | null;
  inStock: boolean;
  purchasable: boolean;
  url: string;
}

export interface StoreProduct {
  id: number;
  name: string;
  slug: string;
  url: string;
  type: string;
  categories: string[];
  summary: string;
  inStock: boolean;
  purchasable: boolean;
  availability: string;
  packs: StorePack[];
}

export interface StoreLinks {
  shop?: string;
  cart?: string;
  checkout?: string;
  account?: string;
  tracking?: string;
  contact?: string;
  faqs?: string;
  shippingPolicy?: string;
  refundPolicy?: string;
  terms?: string;
  privacy?: string;
}

export interface StoreContext {
  storeUrl: string;
  currency: string;
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    phones: string[];
    address: string;
    hours: string;
  };
  policies: {
    shipping: string;
    refund: string;
    faqs: string;
    terms: string;
  };
  links: StoreLinks;
  categories: { slug: string; name: string }[];
  products: StoreProduct[];
  fetchedAt: number;
}

interface CacheSlot {
  value: StoreContext | null;
  expiresAt: number;
}

let cacheSlot: CacheSlot | null = null;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function cleanUrl(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    // Use fallback.
  }
  return fallback;
}

function cleanPrice(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) && number >= 0 ? Math.round(number * 100) / 100 : null;
}

function parseStoreContext(raw: unknown): StoreContext | null {
  if (!raw || typeof raw !== "object") return null;
  const input = raw as Record<string, unknown>;
  const config = getAiConfig();
  const storeBase = cleanUrl(input.storeUrl, config.storeUrl);
  const rawProducts = Array.isArray(input.products) ? input.products : [];
  if (!rawProducts.length) return null;

  const products: StoreProduct[] = [];
  for (const item of rawProducts.slice(0, 120)) {
    if (!item || typeof item !== "object") continue;
    const record = item as Record<string, unknown>;
    const name = clean(record.name, 160);
    const slug = clean(record.slug, 120);
    if (!name || !slug) continue;
    const packsRaw = Array.isArray(record.packs) ? record.packs : [];
    const packs: StorePack[] = packsRaw.slice(0, 12).map((packRaw) => {
      const pack = (packRaw && typeof packRaw === "object" ? packRaw : {}) as Record<string, unknown>;
      return {
        size: clean(pack.size, 40) || "Enquire",
        price: cleanPrice(pack.price),
        inStock: pack.inStock === true,
        purchasable: pack.purchasable === true,
        url: cleanUrl(pack.url, cleanUrl(record.url, storeBase)),
      };
    });
    products.push({
      id: typeof record.id === "number" ? record.id : Number(record.id) || 0,
      name,
      slug,
      url: cleanUrl(record.url, `${storeBase}/product/${slug}/`),
      type: clean(record.type, 30) || "simple",
      categories: Array.isArray(record.categories)
        ? record.categories.map((category) => clean(category, 80)).filter(Boolean).slice(0, 8)
        : [],
      summary: clean(record.summary, 420),
      inStock: record.inStock === true,
      purchasable: record.purchasable === true,
      availability: clean(record.availability, 180),
      packs,
    });
  }
  if (!products.length) return null;

  const contact = (input.contact && typeof input.contact === "object"
    ? input.contact
    : {}) as Record<string, unknown>;
  const policies = (input.policies && typeof input.policies === "object"
    ? input.policies
    : {}) as Record<string, unknown>;
  const linksRaw = (input.links && typeof input.links === "object" ? input.links : {}) as Record<
    string,
    unknown
  >;
  const links: StoreLinks = {};
  for (const key of [
    "shop",
    "cart",
    "checkout",
    "account",
    "tracking",
    "contact",
    "faqs",
    "shippingPolicy",
    "refundPolicy",
    "terms",
    "privacy",
  ] as const) {
    if (typeof linksRaw[key] === "string") {
      links[key] = cleanUrl(linksRaw[key], storeBase);
    }
  }

  return {
    storeUrl: storeBase,
    currency: clean(input.currency, 10) || "INR",
    contact: {
      whatsappNumber: clean(contact.whatsappNumber, 20).replace(/\D/g, ""),
      whatsappDisplay: clean(contact.whatsappDisplay, 40),
      phones: Array.isArray(contact.phones)
        ? contact.phones.map((phone) => clean(phone, 40)).filter(Boolean).slice(0, 6)
        : [],
      address: clean(contact.address, 300),
      hours: clean(contact.hours, 120),
    },
    policies: {
      shipping: clean(policies.shipping, 4000),
      refund: clean(policies.refund, 4000),
      faqs: clean(policies.faqs, 5000),
      terms: clean(policies.terms, 3000),
    },
    links,
    categories: Array.isArray(input.categories)
      ? input.categories
          .slice(0, 40)
          .map((category) => {
            const record = (category && typeof category === "object" ? category : {}) as Record<
              string,
              unknown
            >;
            return { slug: clean(record.slug, 80), name: clean(record.name, 120) };
          })
          .filter((category) => category.slug && category.name)
      : [],
    products,
    fetchedAt: Date.now(),
  };
}

export async function getStoreContext(): Promise<StoreContext | null> {
  const now = Date.now();
  if (cacheSlot && cacheSlot.expiresAt > now) return cacheSlot.value;

  const config = getAiConfig();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(config.storeCatalogUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) {
      console.warn(`[ai] store catalog returned ${response.status}`);
      cacheSlot = { value: null, expiresAt: now + 30_000 };
      return null;
    }
    const json: unknown = await response.json();
    const parsed = parseStoreContext(json);
    if (!parsed) console.warn("[ai] store catalog response could not be parsed");
    cacheSlot = { value: parsed, expiresAt: now + (parsed ? 60_000 : 30_000) };
    return parsed;
  } catch (error) {
    console.warn(`[ai] store catalog fetch failed (${error instanceof Error ? error.name : "error"})`);
    cacheSlot = { value: null, expiresAt: now + 30_000 };
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function inr(value: number): string {
  return `₹${new Intl.NumberFormat("en-IN").format(value)}`;
}

export function buildStoreKnowledge(context: StoreContext): string {
  const lines: string[] = [];
  lines.push("ONLINE STORE — LIVE WOOCOMMERCE DATA (retrieved just now; use this for store prices, packs and stock):");
  lines.push(`Store URL: ${context.storeUrl}`);

  const links = context.links;
  const linkParts = [
    links.shop ? `Shop: ${links.shop}` : "",
    links.cart ? `Cart: ${links.cart}` : "",
    links.checkout ? `Checkout: ${links.checkout}` : "",
    links.account ? `My Account: ${links.account}` : "",
    links.tracking ? `Order Tracking: ${links.tracking}` : "",
    links.faqs ? `FAQs: ${links.faqs}` : "",
    links.shippingPolicy ? `Shipping policy: ${links.shippingPolicy}` : "",
    links.refundPolicy ? `Return/refund policy: ${links.refundPolicy}` : "",
    links.contact ? `Contact: ${links.contact}` : "",
  ].filter(Boolean);
  if (linkParts.length) lines.push(`Store links: ${linkParts.join(" ; ")}`);

  if (context.contact.whatsappDisplay || context.contact.phones.length || context.contact.address) {
    lines.push(
      [
        "Store contact:",
        context.contact.whatsappDisplay ? `WhatsApp ${context.contact.whatsappDisplay}` : "",
        context.contact.phones.length ? `Phones: ${context.contact.phones.join(", ")}` : "",
        context.contact.address ? `Address: ${context.contact.address}` : "",
        context.contact.hours ? `Hours: ${context.contact.hours}` : "",
      ]
        .filter(Boolean)
        .join(" | "),
    );
  }

  if (context.categories.length) {
    lines.push(
      `Store categories: ${context.categories.map((category) => `${category.name} (${category.slug})`).join(", ")}`,
    );
  }

  lines.push("Live products:");
  for (const product of context.products) {
    const packText = product.packs
      .map((pack) => {
        const price = pack.price === null ? "price on request" : inr(pack.price);
        const stock = pack.inStock ? "in stock" : "out of stock";
        const buy = pack.purchasable ? "purchasable" : "enquiry only";
        return `${pack.size}: ${price}, ${stock}, ${buy}`;
      })
      .join(" | ");
    const stockText = product.inStock ? "store stock: in stock" : "store stock: out of stock";
    lines.push(
      `- ${product.name} | ${product.url} | ${product.categories.join(", ") || "uncategorised"} | ${stockText} | ${packText}${product.summary ? ` | ${product.summary}` : ""}`,
    );
  }

  if (context.policies.shipping) {
    lines.push(`Shipping and Delivery Policy (verified store page): ${context.policies.shipping}`);
  }
  if (context.policies.refund) {
    lines.push(`Return and Refund Policy (verified store page): ${context.policies.refund}`);
  }
  if (context.policies.faqs) {
    lines.push(`Store FAQs (verified store page): ${context.policies.faqs}`);
  }
  if (context.policies.terms) {
    lines.push(`Store Terms and Conditions (verified store page): ${context.policies.terms}`);
  }

  return lines.join("\n");
}
