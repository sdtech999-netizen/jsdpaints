/**
 * Idempotent seed for the JSD Paints CMS.
 *
 * Source of truth: src/data/products.ts (24 products, 8 categories).
 *
 * Safety:
 * - Reads the connection string ONLY from STAGING_DATABASE_URL (falls back to
 *   DATABASE_URL for convenience) and refuses to run unless the database name
 *   is exactly "u941747235_jsd_staging".
 * - Never prints the password or the full connection string.
 * - Idempotent: upserts by slug; owned child rows (packs/images/specs/benefits/
 *   category links) are replaced inside a per-product transaction, so repeated
 *   runs do not create duplicates.
 *
 * Usage:
 *   npx tsx prisma/seed.ts               # migrate data, then verify
 *   npx tsx prisma/seed.ts --verify-only # only run the comparison report
 */
import { PrismaClient } from "@prisma/client";
import {
  productCategories,
  products,
  productSpecs,
} from "../src/data/products";
import { siteImages } from "../src/data/siteImages";

const STAGING_DB_NAME = "u941747235_jsd_staging";
const PRODUCTION_DB_NAME = "u941747235_jsd_paints";
const EXPECTED_CATEGORY_COUNT = 8;
const EXPECTED_PRODUCT_COUNT = 24;

function fail(message: string): never {
  console.error(`\n[seed] ERROR: ${message}`);
  process.exit(1);
}

/** Redact any `scheme://user:password@` credentials from free text. */
function redact(text: string): string {
  return text.replace(/(:\/\/[^/\s:@]+:)[^@\s]+@/g, "$1***@");
}

function resolveStagingUrl(): string {
  const raw = process.env.STAGING_DATABASE_URL?.trim() || process.env.DATABASE_URL?.trim();
  if (!raw) {
    fail(
      "No staging connection string found. Set STAGING_DATABASE_URL in your local " +
        "environment (or an ignored .env.staging loaded into the shell). Never commit it.",
    );
  }
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    fail("STAGING_DATABASE_URL is not a valid connection URL.");
  }
  const dbName = decodeURIComponent(parsed.pathname.replace(/^\//, ""));
  console.log(
    `[seed] target host=${parsed.hostname} port=${parsed.port || "3306"} database=${dbName}`,
  );
  if (dbName !== STAGING_DB_NAME) {
    const productionAllowed =
      process.env.SEED_ALLOW_PRODUCTION === "true" && dbName === PRODUCTION_DB_NAME;
    if (productionAllowed) {
      console.warn("[seed] WARNING: production database seeding explicitly allowed (SEED_ALLOW_PRODUCTION=true).");
    } else {
      fail(
        `Refusing to run: database "${dbName}" is not "${STAGING_DB_NAME}". ` +
          `To seed the production database intentionally, set SEED_ALLOW_PRODUCTION=true.`,
      );
    }
  }
  return raw;
}

const productImageAlt = new Map<string, string>();
for (const image of Object.values(siteImages.products)) {
  if (image?.src && image.alt) productImageAlt.set(image.src, image.alt);
}

async function seedCategories(prisma: PrismaClient): Promise<Map<string, string>> {
  const idBySlug = new Map<string, string>();
  for (let index = 0; index < productCategories.length; index += 1) {
    const category = productCategories[index];
    const record = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        short: category.short,
        description: category.description,
        imageUrl: category.image,
        imageAlt: category.imageAlt,
        accent: category.accent,
        icon: category.icon,
        status: "PUBLISHED",
        sortOrder: index,
      },
      create: {
        slug: category.slug,
        name: category.name,
        short: category.short,
        description: category.description,
        imageUrl: category.image,
        imageAlt: category.imageAlt,
        accent: category.accent,
        icon: category.icon,
        status: "PUBLISHED",
        sortOrder: index,
      },
    });
    idBySlug.set(category.slug, record.id);
  }
  return idBySlug;
}

function specRowsFor(slug: string): Array<{ label: string; value: string }> {
  const product = products.find((item) => item.slug === slug);
  if (!product) return [];
  const specs = productSpecs(product);
  return [
    { label: "Suitability", value: specs.suitability },
    { label: "Finishes", value: specs.finishes },
    { label: "Coverage", value: specs.coverage },
    { label: "Drying time", value: specs.dryingTime },
    { label: "Technical data", value: specs.technicalData },
    { label: "Application note", value: specs.applicationNote },
  ];
}

async function seedProducts(prisma: PrismaClient, categoryIdBySlug: Map<string, string>): Promise<void> {
  for (let index = 0; index < products.length; index += 1) {
    const product = products[index];
    const primaryCategoryId = categoryIdBySlug.get(product.category) ?? null;
    if (!primaryCategoryId) {
      console.warn(
        `[seed] WARN product "${product.slug}" has unknown primary category "${product.category}"`,
      );
    }

    const core = {
      name: product.name,
      status: "PUBLISHED" as const,
      range: product.range,
      type: product.type,
      summary: product.summary,
      application: product.application,
      accent: product.accent,
      priceOnRequest: product.priceOnRequest ?? false,
      isFeatured: product.featured ?? false,
      sortOrder: index,
      primaryCategoryId,
    };

    const specs = specRowsFor(product.slug);

    await prisma.$transaction(async (tx) => {
      const record = await tx.product.upsert({
        where: { slug: product.slug },
        update: core,
        create: { ...core, slug: product.slug, publishedAt: new Date() },
      });

      await tx.productPack.deleteMany({ where: { productId: record.id } });
      await tx.productImage.deleteMany({ where: { productId: record.id } });
      await tx.productSpec.deleteMany({ where: { productId: record.id } });
      await tx.productBenefit.deleteMany({ where: { productId: record.id } });
      await tx.productCategory.deleteMany({ where: { productId: record.id } });

      await tx.productPack.createMany({
        data: product.packs.map((pack, packIndex) => ({
          productId: record.id,
          size: pack.size,
          label: null,
          price: pack.price,
          sortOrder: packIndex,
        })),
      });

      if (product.image) {
        await tx.productImage.create({
          data: {
            productId: record.id,
            url: product.image,
            alt: productImageAlt.get(product.image) ?? product.name,
            sortOrder: 0,
            isPrimary: true,
          },
        });
      }

      await tx.productSpec.createMany({
        data: specs.map((spec, specIndex) => ({
          productId: record.id,
          label: spec.label,
          value: spec.value,
          sortOrder: specIndex,
        })),
      });

      await tx.productBenefit.createMany({
        data: product.benefits.map((text, benefitIndex) => ({
          productId: record.id,
          text,
          sortOrder: benefitIndex,
        })),
      });

      const seen = new Set<string>();
      const links: { productId: string; categoryId: string }[] = [];
      for (const slug of product.categories) {
        const categoryId = categoryIdBySlug.get(slug);
        if (!categoryId) {
          console.warn(`[seed] WARN product "${product.slug}" references unknown category "${slug}"`);
          continue;
        }
        if (seen.has(categoryId)) continue;
        seen.add(categoryId);
        links.push({ productId: record.id, categoryId });
      }
      if (links.length) await tx.productCategory.createMany({ data: links });
    });
  }
}

async function verify(prisma: PrismaClient): Promise<void> {
  const mismatches: string[] = [];

  const categoryCount = await prisma.category.count();
  const productCount = await prisma.product.count();
  if (categoryCount !== EXPECTED_CATEGORY_COUNT) {
    mismatches.push(`category count: db ${categoryCount}, expected ${EXPECTED_CATEGORY_COUNT}`);
  }
  if (productCount !== EXPECTED_PRODUCT_COUNT) {
    mismatches.push(`product count: db ${productCount}, expected ${EXPECTED_PRODUCT_COUNT}`);
  }

  const dbCategories = await prisma.category.findMany();
  const categoryBySlug = new Map(dbCategories.map((category) => [category.slug, category]));
  const slugById = new Map(dbCategories.map((category) => [category.id, category.slug]));

  for (const source of productCategories) {
    const db = categoryBySlug.get(source.slug);
    if (!db) {
      mismatches.push(`category "${source.slug}": missing`);
      continue;
    }
    if (db.name !== source.name) mismatches.push(`category "${source.slug}": name`);
    if (db.short !== source.short) mismatches.push(`category "${source.slug}": short`);
    if (db.description !== source.description) mismatches.push(`category "${source.slug}": description`);
    if ((db.imageUrl ?? "") !== source.image) mismatches.push(`category "${source.slug}": imageUrl`);
    if ((db.imageAlt ?? "") !== source.imageAlt) mismatches.push(`category "${source.slug}": imageAlt`);
    if ((db.accent ?? "") !== source.accent) mismatches.push(`category "${source.slug}": accent`);
    if ((db.icon ?? "") !== source.icon) mismatches.push(`category "${source.slug}": icon`);
  }

  for (const source of products) {
    const db = await prisma.product.findUnique({
      where: { slug: source.slug },
      include: {
        packs: true,
        images: true,
        specs: true,
        benefits: true,
        categories: true,
        primaryCategory: true,
      },
    });
    if (!db) {
      mismatches.push(`product "${source.slug}": missing`);
      continue;
    }

    const label = `product "${source.slug}"`;
    if (db.name !== source.name) mismatches.push(`${label}: name`);
    if (db.range !== source.range) mismatches.push(`${label}: range`);
    if (db.type !== source.type) mismatches.push(`${label}: type`);
    if (db.summary !== source.summary) mismatches.push(`${label}: summary`);
    if ((db.application ?? "") !== source.application) mismatches.push(`${label}: application`);
    if ((db.accent ?? "") !== source.accent) mismatches.push(`${label}: accent`);
    if (db.isFeatured !== Boolean(source.featured)) mismatches.push(`${label}: featured`);
    if (db.priceOnRequest !== Boolean(source.priceOnRequest)) mismatches.push(`${label}: priceOnRequest`);
    if ((db.primaryCategory?.slug ?? "") !== source.category) mismatches.push(`${label}: primaryCategory`);

    const dbPacks = [...db.packs].sort((a, b) => a.sortOrder - b.sortOrder);
    if (dbPacks.length !== source.packs.length) {
      mismatches.push(`${label}: pack count ${dbPacks.length} vs ${source.packs.length}`);
    } else {
      source.packs.forEach((pack, i) => {
        if (dbPacks[i].size !== pack.size) mismatches.push(`${label}: pack[${i}] size`);
        if (dbPacks[i].price !== pack.price) mismatches.push(`${label}: pack[${i}] price`);
      });
    }

    const dbBenefits = [...db.benefits].sort((a, b) => a.sortOrder - b.sortOrder).map((b) => b.text);
    if (dbBenefits.length !== source.benefits.length) {
      mismatches.push(`${label}: benefit count ${dbBenefits.length} vs ${source.benefits.length}`);
    } else {
      source.benefits.forEach((text, i) => {
        if (dbBenefits[i] !== text) mismatches.push(`${label}: benefit[${i}]`);
      });
    }

    const expectedSpecs = specRowsFor(source.slug);
    const dbSpecs = new Map([...db.specs].sort((a, b) => a.sortOrder - b.sortOrder).map((s) => [s.label, s.value]));
    for (const expected of expectedSpecs) {
      if (dbSpecs.get(expected.label) !== expected.value) {
        mismatches.push(`${label}: spec "${expected.label}"`);
      }
    }
    if (db.specs.length !== expectedSpecs.length) {
      mismatches.push(`${label}: spec count ${db.specs.length} vs ${expectedSpecs.length}`);
    }

    const dbCategorySlugs = db.categories
      .map((link) => slugById.get(link.categoryId) ?? "")
      .filter(Boolean)
      .sort();
    const sourceCategorySlugs = [...source.categories].sort();
    if (dbCategorySlugs.join(",") !== sourceCategorySlugs.join(",")) {
      mismatches.push(
        `${label}: categories [${dbCategorySlugs.join(",")}] vs [${sourceCategorySlugs.join(",")}]`,
      );
    }

    const dbImages = db.images;
    if (source.image) {
      if (dbImages.length !== 1) {
        mismatches.push(`${label}: image count ${dbImages.length} vs 1`);
      } else if (dbImages[0].url !== source.image) {
        mismatches.push(`${label}: image url`);
      }
    } else if (dbImages.length !== 0) {
      mismatches.push(`${label}: unexpected images ${dbImages.length}`);
    }
  }

  console.log("");
  console.log(`[verify] categories: source ${productCategories.length} / db ${categoryCount}`);
  console.log(`[verify] products:   source ${products.length} / db ${productCount}`);

  if (mismatches.length) {
    console.error(`[verify] FAILED — ${mismatches.length} mismatch(es):`);
    for (const mismatch of mismatches.slice(0, 100)) console.error(`  - ${mismatch}`);
    process.exitCode = 1;
  } else {
    console.log("[verify] OK — all values match the source data.");
  }
}

async function main(): Promise<void> {
  const url = resolveStagingUrl();
  const verifyOnly = process.argv.includes("--verify-only");
  const prisma = new PrismaClient({ datasourceUrl: url, log: ["error"] });
  try {
    if (!verifyOnly) {
      console.log("[seed] seeding categories…");
      const categoryIdBySlug = await seedCategories(prisma);
      console.log(`[seed] categories done (${categoryIdBySlug.size}).`);
      console.log("[seed] seeding products…");
      await seedProducts(prisma, categoryIdBySlug);
      console.log(`[seed] products done (${products.length}).`);
    }
    await verify(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  const name = error instanceof Error ? error.name : "Error";
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[seed] failed (${name}): ${redact(message)}`);
  process.exit(1);
});
