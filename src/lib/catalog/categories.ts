/** Server-only category data access. */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import type { CategoryView } from "./types";
import { safeDbRead } from "./errors";
import { staticCategories, staticCategoryBySlug } from "./fallback";

function toView(row: {
  slug: string;
  name: string;
  short: string;
  description: string;
  imageUrl: string | null;
  imageAlt: string | null;
  accent: string | null;
  icon: string | null;
  sortOrder: number;
}): CategoryView {
  return {
    slug: row.slug,
    name: row.name,
    short: row.short,
    description: row.description,
    image: row.imageUrl,
    imageAlt: row.imageAlt,
    accent: row.accent,
    icon: row.icon,
    sortOrder: row.sortOrder,
  };
}

const order: Prisma.CategoryOrderByWithRelationInput[] = [{ sortOrder: "asc" }, { name: "asc" }];

export async function getPublishedCategories(): Promise<CategoryView[]> {
  return safeDbRead(
    "categories.list",
    async () => {
      const rows = await prisma.category.findMany({ where: { status: "PUBLISHED" }, orderBy: order });
      return rows.map(toView);
    },
    () => staticCategories(),
  );
}

export async function getCategoryBySlug(slug: string): Promise<CategoryView | null> {
  return safeDbRead(
    "categories.bySlug",
    async () => {
      const row = await prisma.category.findFirst({ where: { slug, status: "PUBLISHED" } });
      return row ? toView(row) : null;
    },
    () => staticCategoryBySlug(slug),
  );
}

export interface AdminCategoryRow extends CategoryView {
  id: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  parentName: string | null;
  childCount: number;
  productCount: number;
}

export async function getAllCategories(): Promise<AdminCategoryRow[]> {
  const rows = await prisma.category.findMany({
    include: {
      parent: { select: { name: true } },
      _count: { select: { children: true, primaryProducts: true } },
    },
    orderBy: order,
  });
  return rows.map((row) => ({
    ...toView(row),
    id: row.id,
    status: row.status as AdminCategoryRow["status"],
    parentName: row.parent?.name ?? null,
    childCount: row._count.children,
    productCount: row._count.primaryProducts,
  }));
}

export async function getCategoryByIdForAdmin(id: string) {
  const row = await prisma.category.findUnique({ where: { id } });
  if (!row) return null;
  return {
    ...toView(row),
    id: row.id,
    status: row.status as "DRAFT" | "PUBLISHED" | "ARCHIVED",
    parentId: row.parentId,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

/** Simple {id,slug,name} list for select inputs. */
export async function getCategoryOptions() {
  return prisma.category.findMany({
    select: { id: true, slug: true, name: true },
    orderBy: order,
  });
}

/** Reasons a category cannot be deleted (children or products still linked). */
export async function getCategoryDeleteBlockers(id: string): Promise<string[]> {
  const [children, primaryProducts, linkedProducts] = await Promise.all([
    prisma.category.count({ where: { parentId: id } }),
    prisma.product.count({ where: { primaryCategoryId: id } }),
    prisma.productCategory.count({ where: { categoryId: id } }),
  ]);
  const blockers: string[] = [];
  if (children > 0) blockers.push(`${children} subcategor${children === 1 ? "y" : "ies"}`);
  if (primaryProducts > 0) blockers.push(`${primaryProducts} product${primaryProducts === 1 ? "" : "s"} (primary)`);
  if (linkedProducts > 0) blockers.push(`${linkedProducts} product link${linkedProducts === 1 ? "" : "s"}`);
  return blockers;
}
