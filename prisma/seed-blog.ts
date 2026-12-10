/**
 * Seed the existing static blog posts into the staging database.
 * Idempotent: upserts by slug and replaces sections/faqs/related links.
 * Staging-only (refuses any database other than u941747235_jsd_staging).
 */
import { Prisma, PrismaClient } from "@prisma/client";
import { blogPosts } from "../src/data/blog";

const STAGING_DB = "u941747235_jsd_staging";
const PRODUCTION_DB = "u941747235_jsd_paints";

async function main(): Promise<void> {
  const raw = process.env.STAGING_DATABASE_URL?.trim() || process.env.DATABASE_URL?.trim();
  if (!raw) {
    console.error("No staging connection string.");
    process.exit(1);
  }
  const parsedUrl = new URL(raw);
  const dbName = decodeURIComponent(parsedUrl.pathname.replace(/^\//, ""));
  console.log(`[blog-seed] target host=${parsedUrl.hostname} database=${dbName}`);
  if (dbName !== STAGING_DB) {
    const productionAllowed = process.env.SEED_ALLOW_PRODUCTION === "true" && dbName === PRODUCTION_DB;
    if (productionAllowed) {
      console.warn("[blog-seed] WARNING: production database seeding explicitly allowed (SEED_ALLOW_PRODUCTION=true).");
    } else {
      console.error(`Refusing: database "${dbName}" is not "${STAGING_DB}". Set SEED_ALLOW_PRODUCTION=true to allow production intentionally.`);
      process.exit(1);
    }
  }

  const prisma = new PrismaClient({ datasourceUrl: raw, log: ["error"] });
  try {
    const allProductSlugs = [...new Set(blogPosts.flatMap((post) => post.productLinks ?? []))];
    const products = allProductSlugs.length
      ? await prisma.product.findMany({ where: { slug: { in: allProductSlugs } }, select: { id: true, slug: true } })
      : [];
    const productIdBySlug = new Map(products.map((p) => [p.slug, p.id]));

    let processed = 0;
    for (const post of blogPosts) {
      const productIds = (post.productLinks ?? [])
        .map((slug) => productIdBySlug.get(slug))
        .filter((id): id is string => Boolean(id));

      const core = {
        title: post.title,
        excerpt: post.excerpt,
        coverImageUrl: post.image,
        coverImageAlt: post.imageAlt,
        author: "JSD Paints",
        category: post.category,
        readingTime: post.readingTime,
        isFeatured: Boolean(post.featured),
        planSlugs: post.planLinks ?? [],
        status: "PUBLISHED" as const,
        publishedAt: new Date(post.date),
        seoTitle: post.title,
        seoDescription: post.excerpt,
      };

      await prisma.$transaction(async (tx) => {
        const row = await tx.blogPost.upsert({
          where: { slug: post.slug },
          update: core,
          create: { ...core, slug: post.slug },
        });
        await tx.blogSection.deleteMany({ where: { postId: row.id } });
        await tx.blogFaq.deleteMany({ where: { postId: row.id } });
        if (post.sections.length) {
          await tx.blogSection.createMany({
            data: post.sections.map((section, index) => ({
              postId: row.id,
              heading: section.heading ?? "",
              body: section.paragraphs.join("\n\n"),
              bullets: section.bullets && section.bullets.length ? section.bullets : Prisma.JsonNull,
              sortOrder: index,
            })),
          });
        }
        if (post.faqs?.length) {
          await tx.blogFaq.createMany({
            data: post.faqs.map((faq, index) => ({
              postId: row.id,
              question: faq.question,
              answer: faq.answer,
              sortOrder: index,
            })),
          });
        }
        await tx.blogPost.update({
          where: { id: row.id },
          data: { relatedProducts: { set: productIds.map((id) => ({ id })) } },
        });
      });
      processed += 1;
    }

    const total = await prisma.blogPost.count();
    console.log(`[blog-seed] processed ${processed} posts; db total ${total}`);
    process.exitCode = total === blogPosts.length ? 0 : 1;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("[blog-seed] failed:", error instanceof Error ? error.name : "unknown");
  process.exit(1);
});
