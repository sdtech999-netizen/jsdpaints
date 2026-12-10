/** Hand-rolled validation for admin inputs (matches existing project conventions). */
import { cleanText } from "@/lib/leads/schema";
import { isValidSlug, slugify } from "./slug";
import { normalizeBlocks, type PageBlock } from "@/lib/content/blocks";

export const PRODUCT_RANGES = ["economy", "premium", "none"] as const;
export const PUBLISH_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export type PublishStatusValue = (typeof PUBLISH_STATUSES)[number];

export interface ProductPayload {
  name: string;
  slug: string;
  summary: string;
  description: string;
  application: string;
  range: (typeof PRODUCT_RANGES)[number];
  type: string;
  accent: string;
  status: PublishStatusValue;
  isFeatured: boolean;
  priceOnRequest: boolean;
  sortOrder: number;
  primaryCategorySlug: string | null;
  categorySlugs: string[];
  packs: { size: string; label: string | null; price: number | null }[];
  benefits: string[];
  specs: { label: string; value: string }[];
  images: { url: string; alt: string | null }[];
  seoTitle: string;
  seoDescription: string;
}

export interface CategoryPayload {
  name: string;
  slug: string;
  short: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string | null;
  accent: string;
  icon: string;
  status: PublishStatusValue;
  sortOrder: number;
  parentId: string | null;
  seoTitle: string;
  seoDescription: string;
}

export type ParseResult<T> = { ok: true; data: T } | { ok: false; errors: Record<string, string> };

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : {};
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function toBool(value: unknown): boolean {
  return value === true || value === "true" || value === "on" || value === 1;
}

function toInt(value: unknown, fallback = 0): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : fallback;
}

function toPrice(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : null;
}

function isImageUrl(url: string): boolean {
  return url.startsWith("/") || /^https?:\/\//i.test(url);
}

function text(value: unknown, max: number, multiline = false): string {
  return cleanText(value, max, { multiline });
}

function oneOf<T extends readonly string[]>(list: T, value: unknown): value is T[number] {
  return typeof value === "string" && (list as readonly string[]).includes(value);
}

export function parseProductPayload(raw: unknown): ParseResult<ProductPayload> {
  const input = asRecord(raw);
  const errors: Record<string, string> = {};

  const name = text(input.name, 120);
  if (name.length < 2) errors.name = "Enter a product name.";

  const slugInput = text(input.slug, 120) || slugify(name);
  const slug = isValidSlug(slugInput) ? slugInput : slugify(slugInput);
  if (!isValidSlug(slug)) errors.slug = "Use a valid slug (a-z, 0-9, hyphens).";

  const summary = text(input.summary, 600, true);
  if (summary.length < 5) errors.summary = "Enter a short summary.";

  const description = text(input.description, 20000, true);
  const application = text(input.application, 4000, true);
  const type = text(input.type, 80);
  if (!type) errors.type = "Enter a product type.";
  const accent = text(input.accent, 32);

  const range = oneOf(PRODUCT_RANGES, input.range) ? input.range : "economy";
  const status = oneOf(PUBLISH_STATUSES, input.status) ? input.status : "DRAFT";
  const seoTitle = text(input.seoTitle, 120);
  const seoDescription = text(input.seoDescription, 320, true);
  const primaryCategorySlug = text(input.primaryCategorySlug, 120) || null;

  const categorySlugs = Array.from(
    new Set(
      asArray(input.categorySlugs)
        .map((value) => text(value, 120))
        .filter((value) => isValidSlug(value)),
    ),
  );

  const packs = asArray(input.packs)
    .map((pack) => {
      const record = asRecord(pack);
      return { size: text(record.size, 32), label: text(record.label, 64) || null, price: toPrice(record.price) };
    })
    .filter((pack) => pack.size.length > 0);
  if (packs.length === 0) errors.packs = "Add at least one pack size.";

  const benefits = asArray(input.benefits)
    .map((value) => text(value, 500, true))
    .filter(Boolean)
    .slice(0, 30);

  const specs = asArray(input.specs)
    .map((spec) => {
      const record = asRecord(spec);
      return { label: text(record.label, 80), value: text(record.value, 2000, true) };
    })
    .filter((spec) => spec.label && spec.value);

  const images = asArray(input.images)
    .map((image) => {
      const record = asRecord(image);
      const url = text(record.url, 500);
      return { url, alt: text(record.alt, 200) || null };
    })
    .filter((image) => image.url && isImageUrl(image.url))
    .slice(0, 12);

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      slug,
      summary,
      description,
      application,
      range,
      type,
      accent,
      status,
      isFeatured: toBool(input.isFeatured),
      priceOnRequest: toBool(input.priceOnRequest),
      sortOrder: toInt(input.sortOrder, 0),
      primaryCategorySlug,
      categorySlugs,
      packs,
      benefits,
      specs,
      images,
      seoTitle,
      seoDescription,
    },
  };
}

export function parseCategoryPayload(raw: unknown): ParseResult<CategoryPayload> {
  const input = asRecord(raw);
  const errors: Record<string, string> = {};

  const name = text(input.name, 120);
  if (name.length < 2) errors.name = "Enter a category name.";

  const slugInput = text(input.slug, 120) || slugify(name);
  const slug = isValidSlug(slugInput) ? slugInput : slugify(slugInput);
  if (!isValidSlug(slug)) errors.slug = "Use a valid slug (a-z, 0-9, hyphens).";

  const short = text(input.short, 200);
  if (!short) errors.short = "Enter a short tagline.";

  const description = text(input.description, 4000, true);
  const imageUrlRaw = text(input.imageUrl, 500);
  const imageUrl = imageUrlRaw && isImageUrl(imageUrlRaw) ? imageUrlRaw : null;
  const imageAlt = text(input.imageAlt, 200) || null;
  const accent = text(input.accent, 32);
  const icon = text(input.icon, 40);
  const status = oneOf(PUBLISH_STATUSES, input.status) ? input.status : "PUBLISHED";
  const seoTitle = text(input.seoTitle, 120);
  const seoDescription = text(input.seoDescription, 320, true);
  const parentId = text(input.parentId, 64) || null;

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      slug,
      short,
      description,
      imageUrl,
      imageAlt,
      accent,
      icon,
      status,
      sortOrder: toInt(input.sortOrder, 0),
      parentId,
      seoTitle,
      seoDescription,
    },
  };
}

export interface BlogSectionPayload {
  heading: string;
  body: string;
  bullets: string[];
}

export interface BlogPayload {
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  author: string;
  category: string;
  readingTime: string;
  status: PublishStatusValue;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
  sections: BlogSectionPayload[];
  faqs: { question: string; answer: string }[];
  productSlugs: string[];
  planSlugs: string[];
}

function toBullets(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => text(v, 500, true)).filter(Boolean);
  if (typeof value === "string") return value.split(/\r?\n/).map((v) => text(v, 500, true)).filter(Boolean);
  return [];
}

export function parseBlogPayload(raw: unknown): ParseResult<BlogPayload> {
  const input = asRecord(raw);
  const errors: Record<string, string> = {};

  const title = text(input.title, 200);
  if (title.length < 2) errors.title = "Enter a title.";

  const slugInput = text(input.slug, 120) || slugify(title);
  const slug = isValidSlug(slugInput) ? slugInput : slugify(slugInput);
  if (!isValidSlug(slug)) errors.slug = "Use a valid slug (a-z, 0-9, hyphens).";

  const excerpt = text(input.excerpt, 600, true);
  if (excerpt.length < 5) errors.excerpt = "Enter a short excerpt.";

  const coverRaw = text(input.coverImageUrl, 500);
  const coverImageUrl = coverRaw && isImageUrl(coverRaw) ? coverRaw : null;
  const coverImageAlt = text(input.coverImageAlt, 200) || null;
  const author = text(input.author, 120) || "JSD Paints";
  const category = text(input.category, 80) || "Paint Guides";
  const readingTime = text(input.readingTime, 40) || "4 min read";
  const status = oneOf(PUBLISH_STATUSES, input.status) ? input.status : "DRAFT";
  const isFeatured = toBool(input.isFeatured);
  const seoTitle = text(input.seoTitle, 120);
  const seoDescription = text(input.seoDescription, 320, true);

  const sections = asArray(input.sections)
    .map((section) => {
      const record = asRecord(section);
      return {
        heading: text(record.heading, 200),
        body: text(record.body, 20000, true),
        bullets: toBullets(record.bullets),
      };
    })
    .filter((section) => section.heading || section.body || section.bullets.length)
    .slice(0, 40);

  const faqs = asArray(input.faqs)
    .map((faq) => {
      const record = asRecord(faq);
      return { question: text(record.question, 300), answer: text(record.answer, 4000, true) };
    })
    .filter((faq) => faq.question && faq.answer)
    .slice(0, 40);

  const productSlugs = Array.from(
    new Set(asArray(input.productSlugs).map((v) => text(v, 120)).filter((v) => isValidSlug(v))),
  );
  const planSlugs = Array.from(
    new Set(asArray(input.planSlugs).map((v) => text(v, 120)).filter((v) => isValidSlug(v))),
  );

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    data: {
      title, slug, excerpt, coverImageUrl, coverImageAlt, author, category, readingTime,
      status, isFeatured, seoTitle, seoDescription, sections, faqs, productSlugs, planSlugs,
    },
  };
}

export interface PagePayload {
  title: string;
  slug: string;
  status: PublishStatusValue;
  seoTitle: string;
  seoDescription: string;
  blocks: PageBlock[];
}

export function parsePagePayload(raw: unknown): ParseResult<PagePayload> {
  const input = asRecord(raw);
  const errors: Record<string, string> = {};

  const title = text(input.title, 200);
  if (title.length < 2) errors.title = "Enter a page title.";

  const slugInput = text(input.slug, 120) || slugify(title);
  const slug = isValidSlug(slugInput) ? slugInput : slugify(slugInput);
  if (!isValidSlug(slug)) errors.slug = "Use a valid slug (a-z, 0-9, hyphens).";

  const status = oneOf(PUBLISH_STATUSES, input.status) ? input.status : "DRAFT";
  const seoTitle = text(input.seoTitle, 120);
  const seoDescription = text(input.seoDescription, 320, true);
  const blocks = normalizeBlocks(input.blocks);

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { title, slug, status, seoTitle, seoDescription, blocks } };
}
