/**
 * Server-only product data access. The database is the source of truth for
 * public catalog reads and admin management. Never import this from a client
 * component.
 */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import {
  RANGE_LABELS,
  lowestPriceOf,
  type ProductDetailView,
  type ProductListView,
  type RangeKey,
} from "./types";
import { safeDbRead } from "./errors";
import {
  staticFeaturedProducts,
  staticProductBySlug,
  staticProductList,
  staticProductSlugs,
  staticProductsByCategory,
  staticRelatedProducts,
} from "./fallback";

const listInclude = {
  primaryCategory: { select: { slug: true, name: true } },
  categories: { include: { category: { select: { slug: true, name: true } } } },
  packs: { orderBy: { sortOrder: "asc" as const }, select: { size: true, price: true, label: true } },
  images: { orderBy: { sortOrder: "asc" as const }, select: { url: true, alt: true, isPrimary: true } },
} satisfies Prisma.ProductInclude;

const detailInclude = {
  ...listInclude,
  benefits: { orderBy: { sortOrder: "asc" as const }, select: { text: true } },
  specs: { orderBy: { sortOrder: "asc" as const }, select: { label: true, value: true } },
} satisfies Prisma.ProductInclude;

type ListPayload = Prisma.ProductGetPayload<{ include: typeof listInclude }>;
type DetailPayload = Prisma.ProductGetPayload<{ include: typeof detailInclude }>;

function primaryImage(images: { url: string; isPrimary: boolean }[]): string | null {
  if (!images.length) return null;
  return (images.find((image) => image.isPrimary) ?? images[0]).url;
}

function toList(p: ListPayload | DetailPayload): ProductListView {
  const range = p.range as RangeKey;
  const categoryLinks = p.categories.map((link) => link.category);
  return {
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    type: p.type,
    range,
    rangeLabel: RANGE_LABELS[range],
    featured: p.isFeatured,
    priceOnRequest: p.priceOnRequest,
    packSizes: p.packs.map((pack) => pack.size),
    fromPrice: lowestPriceOf(p.packs.map((pack) => ({ size: pack.size, label: pack.label, price: pack.price }))),
    categorySlugs: categoryLinks.map((category) => category.slug),
    categoryName: p.primaryCategory?.name ?? categoryLinks[0]?.name ?? "",
    image: primaryImage(p.images),
    accent: p.accent,
  };
}

function toDetail(p: DetailPayload): ProductDetailView {
  const base = toList(p);
  const categoryLinks = p.categories.map((link) => ({ slug: link.category.slug, name: link.category.name }));
  return {
    ...base,
    description: p.description,
    application: p.application,
    accent: p.accent,
    benefits: p.benefits.map((benefit) => benefit.text),
    packs: p.packs.map((pack) => ({ size: pack.size, label: pack.label, price: pack.price })),
    specs: p.specs.map((spec) => ({ label: spec.label, value: spec.value })),
    images: p.images.map((image) => ({ url: image.url, alt: image.alt, isPrimary: image.isPrimary })),
    categories: categoryLinks,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
  };
}

const publishOrder: Prisma.ProductOrderByWithRelationInput[] = [{ sortOrder: "asc" }, { name: "asc" }];

export async function getPublishedProducts(): Promise<ProductListView[]> {
  return safeDbRead(
    "products.list",
    async () => {
      const rows = await prisma.product.findMany({
        where: { status: "PUBLISHED" },
        include: listInclude,
        orderBy: publishOrder,
      });
      return rows.map(toList);
    },
    () => staticProductList(),
  );
}

export async function getFeaturedProducts(limit = 6): Promise<ProductListView[]> {
  return safeDbRead(
    "products.featured",
    async () => {
      const rows = await prisma.product.findMany({
        where: { status: "PUBLISHED", isFeatured: true },
        include: listInclude,
        orderBy: publishOrder,
        take: limit,
      });
      return rows.map(toList);
    },
    () => staticFeaturedProducts(limit),
  );
}

export async function getPublishedProductSlugs(): Promise<string[]> {
  return safeDbRead(
    "products.slugs",
    async () => {
      const rows = await prisma.product.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
      return rows.map((row) => row.slug);
    },
    () => staticProductSlugs(),
  );
}

export async function countPublishedProducts(): Promise<number> {
  return safeDbRead(
    "products.count",
    () => prisma.product.count({ where: { status: "PUBLISHED" } }),
    () => staticProductList().length,
  );
}

export async function getProductBySlug(slug: string): Promise<ProductDetailView | null> {
  return safeDbRead(
    "products.bySlug",
    async () => {
      const row = await prisma.product.findFirst({
        where: { slug, status: "PUBLISHED" },
        include: detailInclude,
      });
      return row ? toDetail(row) : null;
    },
    () => staticProductBySlug(slug),
  );
}

export async function getProductsByCategory(categorySlug: string): Promise<ProductListView[]> {
  return safeDbRead(
    "products.byCategory",
    async () => {
      const rows = await prisma.product.findMany({
        where: { status: "PUBLISHED", categories: { some: { category: { slug: categorySlug } } } },
        include: listInclude,
        orderBy: publishOrder,
      });
      return rows.map(toList);
    },
    () => staticProductsByCategory(categorySlug),
  );
}

export async function getRelatedProducts(productSlug: string, limit = 3): Promise<ProductListView[]> {
  return safeDbRead(
    "products.related",
    async () => {
      const row = await prisma.product.findFirst({
        where: { slug: productSlug },
        select: { primaryCategoryId: true, categories: { select: { categoryId: true } } },
      });
      if (!row) return [];
      const ids = new Set<string>(row.categories.map((link) => link.categoryId));
      if (row.primaryCategoryId) ids.add(row.primaryCategoryId);
      if (!ids.size) return [];
      const rows = await prisma.product.findMany({
        where: {
          status: "PUBLISHED",
          slug: { not: productSlug },
          categories: { some: { categoryId: { in: [...ids] } } },
        },
        include: listInclude,
        orderBy: publishOrder,
        take: limit,
      });
      return rows.map(toList);
    },
    () => staticRelatedProducts(productSlug, limit),
  );
}

/** Category ids for a product. Kept for compatibility; returns [] if unavailable. */
export async function getProductCategoryIds(slug: string): Promise<string[]> {
  return safeDbRead(
    "products.categoryIds",
    async () => {
      const row = await prisma.product.findFirst({
        where: { slug },
        select: { primaryCategoryId: true, categories: { select: { categoryId: true } } },
      });
      if (!row) return [];
      const ids = new Set<string>(row.categories.map((link) => link.categoryId));
      if (row.primaryCategoryId) ids.add(row.primaryCategoryId);
      return [...ids];
    },
    () => [],
  );
}

export async function getSlugRedirect(slug: string) {
  return safeDbRead(
    "slug.redirect",
    () => prisma.slugRedirect.findUnique({ where: { oldSlug: slug } }),
    () => null,
  );
}

// ---------------------------------------------------------------- admin reads

export interface AdminProductRow {
  id: string;
  slug: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  range: RangeKey;
  isFeatured: boolean;
  updatedAt: Date;
  categoryName: string;
  packCount: number;
}

export async function getAllProducts(): Promise<AdminProductRow[]> {
  const rows = await prisma.product.findMany({
    include: {
      primaryCategory: { select: { name: true } },
      _count: { select: { packs: true } },
    },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    status: row.status as AdminProductRow["status"],
    range: row.range as RangeKey,
    isFeatured: row.isFeatured,
    updatedAt: row.updatedAt,
    categoryName: row.primaryCategory?.name ?? "",
    packCount: row._count.packs,
  }));
}

export async function getProductByIdForAdmin(id: string) {
  const row = await prisma.product.findUnique({ where: { id }, include: detailInclude });
  return row ? toDetail(row) : null;
}

export async function getAdminProductCounts() {
  const [total, published, draft, archived] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { status: "PUBLISHED" } }),
    prisma.product.count({ where: { status: "DRAFT" } }),
    prisma.product.count({ where: { status: "ARCHIVED" } }),
  ]);
  return { total, published, draft, archived };
}

export interface AdminProductDetail {
  id: string;
  slug: string;
  name: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  range: RangeKey;
  type: string;
  summary: string;
  description: string | null;
  application: string | null;
  accent: string | null;
  isFeatured: boolean;
  priceOnRequest: boolean;
  sortOrder: number;
  seoTitle: string | null;
  seoDescription: string | null;
  primaryCategorySlug: string | null;
  categorySlugs: string[];
  packs: { size: string; label: string | null; price: number | null }[];
  benefits: string[];
  specs: { label: string; value: string }[];
  images: { url: string; alt: string | null }[];
}

export async function getProductForAdmin(id: string): Promise<AdminProductDetail | null> {
  const row = await prisma.product.findUnique({
    where: { id },
    include: {
      packs: { orderBy: { sortOrder: "asc" } },
      benefits: { orderBy: { sortOrder: "asc" } },
      specs: { orderBy: { sortOrder: "asc" } },
      images: { orderBy: { sortOrder: "asc" } },
      categories: { include: { category: { select: { slug: true } } } },
      primaryCategory: { select: { slug: true } },
    },
  });
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    status: row.status as AdminProductDetail["status"],
    range: row.range as RangeKey,
    type: row.type,
    summary: row.summary,
    description: row.description,
    application: row.application,
    accent: row.accent,
    isFeatured: row.isFeatured,
    priceOnRequest: row.priceOnRequest,
    sortOrder: row.sortOrder,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    primaryCategorySlug: row.primaryCategory?.slug ?? null,
    categorySlugs: row.categories.map((link) => link.category.slug),
    packs: row.packs.map((pack) => ({ size: pack.size, label: pack.label, price: pack.price })),
    benefits: row.benefits.map((benefit) => benefit.text),
    specs: row.specs.map((spec) => ({ label: spec.label, value: spec.value })),
    images: row.images.map((image) => ({ url: image.url, alt: image.alt })),
  };
}
