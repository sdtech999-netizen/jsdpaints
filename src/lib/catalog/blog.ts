/** Server-only blog data access. */
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/server/prisma";
import { safeDbRead } from "./errors";
import { staticBlogBySlug, staticBlogPosts, staticRelatedPosts } from "./fallback";

export interface BlogSectionView {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogFaqView {
  question: string;
  answer: string;
}

export interface BlogPostView {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: string;
  image: string;
  imageAlt: string;
  sections: BlogSectionView[];
  faqs: BlogFaqView[];
  productLinks: string[];
  planLinks: string[];
  featured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
}

function bulletsOf(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const list = value.filter((item): item is string => typeof item === "string");
  return list.length ? list : undefined;
}

function toView(row: {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  category: string | null;
  readingTime: string | null;
  isFeatured: boolean;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
  sections: { heading: string; body: string; bullets: unknown; sortOrder: number }[];
  faqs: { question: string; answer: string; sortOrder: number }[];
  relatedProducts: { slug: string }[];
  planSlugs: unknown;
}): BlogPostView {
  const date = row.publishedAt ? row.publishedAt.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category ?? "Paint Guides",
    date,
    readingTime: row.readingTime ?? "4 min read",
    image: row.coverImageUrl ?? "/images/blog-interior-exterior.jpg",
    imageAlt: row.coverImageAlt ?? row.title,
    sections: [...row.sections]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((section) => ({
        heading: section.heading || undefined,
        paragraphs: section.body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
        bullets: bulletsOf(section.bullets),
      })),
    faqs: [...row.faqs].sort((a, b) => a.sortOrder - b.sortOrder).map((faq) => ({ question: faq.question, answer: faq.answer })),
    productLinks: row.relatedProducts.map((product) => product.slug),
    planLinks: Array.isArray(row.planSlugs) ? row.planSlugs.filter((s): s is string => typeof s === "string") : [],
    featured: row.isFeatured,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

const baseInclude = {
  sections: true,
  faqs: true,
  relatedProducts: { select: { slug: true } },
} satisfies Prisma.BlogPostInclude;

type Row = Prisma.BlogPostGetPayload<{ include: typeof baseInclude }>;

export async function getPublishedPosts(): Promise<BlogPostView[]> {
  return safeDbRead(
    "blog.list",
    async () => {
      const rows = await prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        include: baseInclude,
        orderBy: [{ publishedAt: "desc" }, { title: "asc" }],
      });
      return rows.map((row) => toView(row as Row));
    },
    () => staticBlogPosts(),
  );
}

export async function getPublishedPostBySlug(slug: string): Promise<BlogPostView | null> {
  return safeDbRead(
    "blog.bySlug",
    async () => {
      const row = await prisma.blogPost.findFirst({ where: { slug, status: "PUBLISHED" }, include: baseInclude });
      return row ? toView(row as Row) : null;
    },
    () => staticBlogBySlug(slug),
  );
}

export async function getBlogSlugRedirect(slug: string) {
  return safeDbRead(
    "blog.redirect",
    () => prisma.slugRedirect.findUnique({ where: { oldSlug: slug } }),
    () => null,
  );
}

export async function getRelatedPosts(slug: string, category: string, limit = 3): Promise<BlogPostView[]> {
  return safeDbRead(
    "blog.related",
    async () => {
      const rows = await prisma.blogPost.findMany({
        where: { status: "PUBLISHED", slug: { not: slug } },
        include: baseInclude,
        orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }],
        take: limit * 2,
      });
      return rows
        .map((row) => toView(row as Row))
        .sort((a, b) => Number(b.category === category) - Number(a.category === category))
        .slice(0, limit);
    },
    () => staticRelatedPosts(slug, category, limit),
  );
}

// --------------------------------------------------------------- admin reads

export interface AdminBlogRow {
  id: string;
  slug: string;
  title: string;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  category: string | null;
  isFeatured: boolean;
  updatedAt: Date;
}

export async function getPostsForAdmin({ page, pageSize, q }: { page: number; pageSize: number; q?: string }) {
  const where: Prisma.BlogPostWhereInput = q
    ? { OR: [{ title: { contains: q } }, { slug: { contains: q } }, { category: { contains: q } }] }
    : {};
  const [rows, total] = await Promise.all([
    prisma.blogPost.findMany({
      where,
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: { id: true, slug: true, title: true, status: true, category: true, isFeatured: true, updatedAt: true },
    }),
    prisma.blogPost.count({ where }),
  ]);
  return { items: rows as AdminBlogRow[], total };
}

export async function getPostForAdmin(id: string) {
  const row = await prisma.blogPost.findUnique({ where: { id }, include: baseInclude });
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    coverImageUrl: row.coverImageUrl,
    coverImageAlt: row.coverImageAlt,
    author: row.author,
    category: row.category,
    readingTime: row.readingTime,
    isFeatured: row.isFeatured,
    status: row.status as "DRAFT" | "PUBLISHED" | "ARCHIVED",
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    sections: [...row.sections].sort((a, b) => a.sortOrder - b.sortOrder).map((s) => ({
      heading: s.heading,
      body: s.body,
      bullets: (bulletsOf(s.bullets) ?? []).join("\n"),
    })),
    faqs: [...row.faqs].sort((a, b) => a.sortOrder - b.sortOrder).map((f) => ({ question: f.question, answer: f.answer })),
    productSlugs: row.relatedProducts.map((p) => p.slug),
    planSlugs: Array.isArray(row.planSlugs) ? row.planSlugs.filter((s): s is string => typeof s === "string") : [],
  };
}

export async function getBlogCounts() {
  const [total, published, draft, archived] = await Promise.all([
    prisma.blogPost.count(),
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.blogPost.count({ where: { status: "DRAFT" } }),
    prisma.blogPost.count({ where: { status: "ARCHIVED" } }),
  ]);
  return { total, published, draft, archived };
}

export async function getPreviewPost(id: string) {
  const row = await prisma.blogPost.findUnique({ where: { id }, include: baseInclude });
  return row ? toView(row as Row) : null;
}
