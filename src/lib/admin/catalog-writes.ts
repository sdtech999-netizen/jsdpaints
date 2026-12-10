/** Catalog write operations with transactions and safety checks. */
import { prisma } from "@/lib/server/prisma";
import type { CategoryPayload, PagePayload, ProductPayload, PublishStatusValue } from "./validation";
import { getCategoryDeleteBlockers } from "@/lib/catalog/categories";

export class AdminConflictError extends Error {
  constructor(
    message: string,
    public readonly fields?: Record<string, string>,
  ) {
    super(message);
    this.name = "AdminConflictError";
  }
}

export interface SaveResult {
  id: string;
  slug: string;
}

export async function saveProduct(payload: ProductPayload, id?: string): Promise<SaveResult> {
  const existing = id ? await prisma.product.findUnique({ where: { id } }) : null;
  if (id && !existing) throw new AdminConflictError("Product not found.");

  const slugOwner = await prisma.product.findUnique({ where: { slug: payload.slug }, select: { id: true } });
  if (slugOwner && slugOwner.id !== id) {
    throw new AdminConflictError("Slug already in use.", {
      slug: "This slug is already used by another product.",
    });
  }

  const wanted = new Set<string>();
  if (payload.primaryCategorySlug) wanted.add(payload.primaryCategorySlug);
  for (const slug of payload.categorySlugs) wanted.add(slug);
  const categories = wanted.size
    ? await prisma.category.findMany({ where: { slug: { in: [...wanted] } }, select: { id: true } })
    : [];
  const linkIds = [...new Set(categories.map((category) => category.id))];
  const primaryCategoryId = payload.primaryCategorySlug
    ? (
        await prisma.category.findUnique({
          where: { slug: payload.primaryCategorySlug },
          select: { id: true },
        })
      )?.id ?? null
    : null;

  const publishedAt =
    payload.status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt ?? null;

  const core = {
    name: payload.name,
    slug: payload.slug,
    status: payload.status,
    range: payload.range,
    type: payload.type,
    summary: payload.summary,
    description: payload.description || null,
    application: payload.application || null,
    accent: payload.accent || null,
    priceOnRequest: payload.priceOnRequest,
    isFeatured: payload.isFeatured,
    sortOrder: payload.sortOrder,
    seoTitle: payload.seoTitle || null,
    seoDescription: payload.seoDescription || null,
    publishedAt,
    primaryCategoryId,
  };

  const product = await prisma.$transaction(async (tx) => {
    const row = id
      ? await tx.product.update({ where: { id }, data: core })
      : await tx.product.create({ data: core });

    if (id && existing && existing.slug !== payload.slug) {
      await tx.slugRedirect.upsert({
        where: { oldSlug: existing.slug },
        update: { newPath: `/products/${payload.slug}`, statusCode: 301 },
        create: { oldSlug: existing.slug, newPath: `/products/${payload.slug}`, statusCode: 301 },
      });
    }

    await tx.productPack.deleteMany({ where: { productId: row.id } });
    await tx.productImage.deleteMany({ where: { productId: row.id } });
    await tx.productSpec.deleteMany({ where: { productId: row.id } });
    await tx.productBenefit.deleteMany({ where: { productId: row.id } });
    await tx.productCategory.deleteMany({ where: { productId: row.id } });

    if (payload.packs.length) {
      await tx.productPack.createMany({
        data: payload.packs.map((pack, index) => ({
          productId: row.id,
          size: pack.size,
          label: pack.label,
          price: pack.price,
          sortOrder: index,
        })),
      });
    }
    if (payload.images.length) {
      await tx.productImage.createMany({
        data: payload.images.map((image, index) => ({
          productId: row.id,
          url: image.url,
          alt: image.alt,
          sortOrder: index,
          isPrimary: index === 0,
        })),
      });
    }
    if (payload.specs.length) {
      await tx.productSpec.createMany({
        data: payload.specs.map((spec, index) => ({
          productId: row.id,
          label: spec.label,
          value: spec.value,
          sortOrder: index,
        })),
      });
    }
    if (payload.benefits.length) {
      await tx.productBenefit.createMany({
        data: payload.benefits.map((text, index) => ({
          productId: row.id,
          text,
          sortOrder: index,
        })),
      });
    }
    if (linkIds.length) {
      await tx.productCategory.createMany({
        data: linkIds.map((categoryId) => ({ productId: row.id, categoryId })),
      });
    }

    return row;
  });

  return { id: product.id, slug: product.slug };
}

export async function setProductStatus(id: string, status: PublishStatusValue): Promise<void> {
  const existing = await prisma.product.findUnique({ where: { id }, select: { publishedAt: true } });
  if (!existing) throw new AdminConflictError("Product not found.");
  await prisma.product.update({
    where: { id },
    data: { status, publishedAt: status === "PUBLISHED" ? existing.publishedAt ?? new Date() : existing.publishedAt },
  });
}

export async function setProductFeatured(id: string, isFeatured: boolean): Promise<void> {
  await prisma.product.update({ where: { id }, data: { isFeatured } });
}

export async function deleteProduct(id: string): Promise<void> {
  await prisma.product.delete({ where: { id } });
}

export async function reorderProducts(ids: string[]): Promise<void> {
  await prisma.$transaction(
    ids.map((id, index) => prisma.product.update({ where: { id }, data: { sortOrder: index } })),
  );
}

export async function saveCategory(payload: CategoryPayload, id?: string): Promise<SaveResult> {
  const existing = id ? await prisma.category.findUnique({ where: { id } }) : null;
  if (id && !existing) throw new AdminConflictError("Category not found.");

  const slugOwner = await prisma.category.findUnique({ where: { slug: payload.slug }, select: { id: true } });
  if (slugOwner && slugOwner.id !== id) {
    throw new AdminConflictError("Slug already in use.", {
      slug: "This slug is already used by another category.",
    });
  }

  if (payload.parentId) {
    if (payload.parentId === id) throw new AdminConflictError("A category cannot be its own parent.");
    let cursor: string | null = payload.parentId;
    const seen = new Set<string>();
    while (cursor) {
      if (cursor === id) throw new AdminConflictError("That parent would create a cycle.");
      if (seen.has(cursor)) break;
      seen.add(cursor);
      const parent: { parentId: string | null } | null = await prisma.category.findUnique({
        where: { id: cursor },
        select: { parentId: true },
      });
      cursor = parent?.parentId ?? null;
    }
  }

  const core = {
    name: payload.name,
    slug: payload.slug,
    short: payload.short,
    description: payload.description,
    imageUrl: payload.imageUrl,
    imageAlt: payload.imageAlt,
    accent: payload.accent || null,
    icon: payload.icon || null,
    status: payload.status,
    sortOrder: payload.sortOrder,
    parentId: payload.parentId,
    seoTitle: payload.seoTitle || null,
    seoDescription: payload.seoDescription || null,
  };

  const row = id
    ? await prisma.category.update({ where: { id }, data: core })
    : await prisma.category.create({ data: core });

  if (id && existing && existing.slug !== payload.slug) {
    await prisma.slugRedirect.upsert({
      where: { oldSlug: existing.slug },
      update: { newPath: `/products?category=${payload.slug}`, statusCode: 301 },
      create: { oldSlug: existing.slug, newPath: `/products?category=${payload.slug}`, statusCode: 301 },
    });
  }

  return { id: row.id, slug: row.slug };
}

export async function setCategoryStatus(id: string, status: PublishStatusValue): Promise<void> {
  await prisma.category.update({ where: { id }, data: { status } });
}

export async function deleteCategory(id: string): Promise<void> {
  const blockers = await getCategoryDeleteBlockers(id);
  if (blockers.length) {
    throw new AdminConflictError(`Cannot delete: still referenced by ${blockers.join(", ")}.`);
  }
  await prisma.category.delete({ where: { id } });
}

// ---------------------------------------------------------------- blog writes

import type { BlogPayload } from "./validation";
import { Prisma } from "@prisma/client";

export async function saveBlogPost(payload: BlogPayload, id?: string): Promise<SaveResult> {
  const existing = id ? await prisma.blogPost.findUnique({ where: { id } }) : null;
  if (id && !existing) throw new AdminConflictError("Post not found.");

  const slugOwner = await prisma.blogPost.findUnique({ where: { slug: payload.slug }, select: { id: true } });
  if (slugOwner && slugOwner.id !== id) {
    throw new AdminConflictError("Slug already in use.", { slug: "This slug is already used by another post." });
  }

  const products = payload.productSlugs.length
    ? await prisma.product.findMany({ where: { slug: { in: payload.productSlugs } }, select: { id: true } })
    : [];

  const publishedAt = payload.status === "PUBLISHED" ? existing?.publishedAt ?? new Date() : existing?.publishedAt ?? null;

  const core = {
    title: payload.title,
    slug: payload.slug,
    excerpt: payload.excerpt,
    coverImageUrl: payload.coverImageUrl,
    coverImageAlt: payload.coverImageAlt,
    author: payload.author,
    category: payload.category,
    readingTime: payload.readingTime,
    isFeatured: payload.isFeatured,
    status: payload.status,
    publishedAt,
    seoTitle: payload.seoTitle || null,
    seoDescription: payload.seoDescription || null,
    planSlugs: payload.planSlugs,
  };

  const post = await prisma.$transaction(async (tx) => {
    const row = id ? await tx.blogPost.update({ where: { id }, data: core }) : await tx.blogPost.create({ data: core });

    if (id && existing && existing.slug !== payload.slug) {
      await tx.slugRedirect.upsert({
        where: { oldSlug: existing.slug },
        update: { newPath: `/blog/${payload.slug}`, statusCode: 301 },
        create: { oldSlug: existing.slug, newPath: `/blog/${payload.slug}`, statusCode: 301 },
      });
    }

    await tx.blogSection.deleteMany({ where: { postId: row.id } });
    await tx.blogFaq.deleteMany({ where: { postId: row.id } });

    if (payload.sections.length) {
      await tx.blogSection.createMany({
        data: payload.sections.map((section, index) => ({
          postId: row.id,
          heading: section.heading,
          body: section.body,
          bullets: section.bullets.length ? section.bullets : Prisma.JsonNull,
          sortOrder: index,
        })),
      });
    }
    if (payload.faqs.length) {
      await tx.blogFaq.createMany({
        data: payload.faqs.map((faq, index) => ({
          postId: row.id,
          question: faq.question,
          answer: faq.answer,
          sortOrder: index,
        })),
      });
    }

    await tx.blogPost.update({
      where: { id: row.id },
      data: { relatedProducts: { set: products.map((product) => ({ id: product.id })) } },
    });

    return row;
  });

  return { id: post.id, slug: post.slug };
}

export async function setBlogStatus(id: string, status: PublishStatusValue): Promise<void> {
  const existing = await prisma.blogPost.findUnique({ where: { id }, select: { publishedAt: true } });
  if (!existing) throw new AdminConflictError("Post not found.");
  await prisma.blogPost.update({
    where: { id },
    data: { status, publishedAt: status === "PUBLISHED" ? existing.publishedAt ?? new Date() : existing.publishedAt },
  });
}

export async function deleteBlogPost(id: string): Promise<void> {
  await prisma.blogPost.delete({ where: { id } });
}

// ----------------------------------------------------------------- page writes

export async function savePage(payload: PagePayload, id?: string): Promise<SaveResult> {
  const existing = id ? await prisma.page.findUnique({ where: { id } }) : null;
  if (id && !existing) throw new AdminConflictError("Page not found.");

  const slugOwner = await prisma.page.findUnique({ where: { slug: payload.slug }, select: { id: true } });
  if (slugOwner && slugOwner.id !== id) {
    throw new AdminConflictError("Slug already in use.", { slug: "This slug is already used by another page." });
  }

  const core = {
    title: payload.title,
    slug: payload.slug,
    blocks: payload.blocks as unknown as Prisma.InputJsonValue,
    status: payload.status,
    seoTitle: payload.seoTitle || null,
    seoDescription: payload.seoDescription || null,
  };

  const row = id ? await prisma.page.update({ where: { id }, data: core }) : await prisma.page.create({ data: core });

  if (id && existing && existing.slug !== payload.slug) {
    await prisma.slugRedirect.upsert({
      where: { oldSlug: existing.slug },
      update: { newPath: `/pages/${payload.slug}`, statusCode: 301 },
      create: { oldSlug: existing.slug, newPath: `/pages/${payload.slug}`, statusCode: 301 },
    });
  }

  return { id: row.id, slug: row.slug };
}

export async function setPageStatus(id: string, status: PublishStatusValue): Promise<void> {
  await prisma.page.update({ where: { id }, data: { status } });
}

export async function deletePage(id: string): Promise<void> {
  await prisma.page.delete({ where: { id } });
}
