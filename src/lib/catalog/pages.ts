/** Server-only managed page data access. */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import { normalizeBlocks, type PageBlock } from "@/lib/content/blocks";
import { safeDbRead } from "./errors";

export interface PageAdmin {
  id: string;
  slug: string;
  title: string;
  blocks: PageBlock[];
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  seoTitle: string | null;
  seoDescription: string | null;
  updatedAt: Date;
}

export interface PagePublic {
  slug: string;
  title: string;
  blocks: PageBlock[];
  seoTitle: string | null;
  seoDescription: string | null;
}

export async function getPagesForAdmin({ page, pageSize, q }: { page: number; pageSize: number; q?: string }) {
  const where: Prisma.PageWhereInput = q
    ? { OR: [{ title: { contains: q } }, { slug: { contains: q } }] }
    : {};
  const [rows, total] = await Promise.all([
    prisma.page.findMany({
      where,
      orderBy: [{ updatedAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: { id: true, slug: true, title: true, status: true, updatedAt: true },
    }),
    prisma.page.count({ where }),
  ]);
  return { items: rows, total };
}

export async function getPageForAdmin(id: string): Promise<PageAdmin | null> {
  const row = await prisma.page.findUnique({ where: { id } });
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    blocks: normalizeBlocks(row.blocks),
    status: row.status as PageAdmin["status"],
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    updatedAt: row.updatedAt,
  };
}

export async function getPublishedPageBySlug(slug: string): Promise<PagePublic | null> {
  return safeDbRead(
    "pages.bySlug",
    async () => {
      const row = await prisma.page.findFirst({ where: { slug, status: "PUBLISHED" } });
      if (!row) return null;
      return {
        slug: row.slug,
        title: row.title,
        blocks: normalizeBlocks(row.blocks),
        seoTitle: row.seoTitle,
        seoDescription: row.seoDescription,
      };
    },
    () => null,
  );
}

export async function getPageSlugRedirect(slug: string) {
  return safeDbRead(
    "pages.redirect",
    () => prisma.slugRedirect.findUnique({ where: { oldSlug: slug } }),
    () => null,
  );
}

export async function getPageCounts() {
  const [total, published, draft, archived] = await Promise.all([
    prisma.page.count(),
    prisma.page.count({ where: { status: "PUBLISHED" } }),
    prisma.page.count({ where: { status: "DRAFT" } }),
    prisma.page.count({ where: { status: "ARCHIVED" } }),
  ]);
  return { total, published, draft, archived };
}

export async function getPublishedPagesForSitemap(): Promise<{ slug: string; updatedAt: Date }[]> {
  return safeDbRead(
    "pages.sitemap",
    () => prisma.page.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    () => [],
  );
}
