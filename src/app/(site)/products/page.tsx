import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Info, Package, Palette, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductFilters } from "@/components/products/ProductFilters";
import { getPublishedCategories } from "@/lib/catalog/categories";
import { getPublishedProducts } from "@/lib/catalog/products";
import { site } from "@/data/site";
import { siteImages } from "@/data/siteImages";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Products – Interior, Exterior, Primers & Waterproofing",
  description:
    "Browse the JSD Paints catalogue: interior and exterior paints, primers, damp proof and waterproofing, ceiling paints, glossy and matte finishes, base paints and speciality coatings. Economy and premium ranges with 1L, 4L, 10L and 20L packs.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "JSD Paints product catalogue",
    description: "Explore economy and premium paints, primers, damp proof options and speciality coatings from JSD Paints.",
    url: "/products",
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; range?: string }>;
}) {
  const [{ category, range }, products, categories] = await Promise.all([
    searchParams,
    getPublishedProducts(),
    getPublishedCategories(),
  ]);

  const validCategories = categories.map((item) => item.slug);
  const initialCategory = category && validCategories.includes(category) ? category : "all";
  const initialRange = range === "economy" || range === "premium" || range === "none" ? range : "all";
  const typeCount = new Set(products.map((product) => product.type)).size;

  return (
    <>
      <section className="ed-hero ed-hero--cobalt overflow-hidden">
        <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="ed-dab -left-24 bottom-0 h-80 w-80 bg-sun-400/20 blur-2xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Products" }]} tone="light" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/85">
                Product catalogue
              </span>
              <h1 className="ed-title mt-5 text-white">
                Paints for every <span className="text-sun-400">surface.</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-white/78 sm:text-[1.02rem]">
                Browse by category, range, product type or pack size. Every listed
                product links to an enquiry route and a clear price table.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="ed-hero__chip">
                  <Palette className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  {categories.length} categories
                </span>
                <span className="ed-hero__chip">
                  <Package className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  {products.length} products listed
                </span>
                <span className="ed-hero__chip">
                  <Sparkles className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  {typeCount} product types
                </span>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 mx-auto w-full max-w-[500px] lg:max-w-none">
              <div className="ed-hero__collage">
                <div className="ed-hero__shot ed-hero__shot--main">
                  <SafeImage
                    src={siteImages.applications.livingGreen.src}
                    alt={siteImages.applications.livingGreen.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5 text-sun-500" aria-hidden="true" />
                    Interior · exterior · terrace
                  </span>
                </div>
                <div className="ed-hero__shot ed-hero__shot--small">
                  <SafeImage
                    src={siteImages.applications.exteriorVilla.src}
                    alt={siteImages.applications.exteriorVilla.alt}
                    fill
                    sizes="(max-width: 1024px) 34vw, 16vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/92 px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                    Exterior inspiration
                  </span>
                </div>
                <div className="ed-hero__note flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun-400 text-navy">
                    <Package className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
                      From 1L to 20L
                    </span>
                    <span className="mt-0.5 block font-display text-[15px] font-extrabold leading-tight text-ink">
                      One catalogue. Every surface.
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <Suspense fallback={<div className="ed-toolbar text-sm text-ink-soft">Loading products…</div>}>
            <ProductFilters products={products} categories={categories} initialCategory={initialCategory} initialRange={initialRange} />
          </Suspense>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/8 bg-cream p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">
              <strong className="font-bold text-ink">Price note:</strong> Prices are based on the supplied JSD price list dated{" "}
              {site.priceListDate}. They are indicative and may change without notice. Please contact JSD for current pricing and availability.
              Products marked &ldquo;Price on request&rdquo; do not have a confirmed listed price. GST, freight and minimum order conditions are confirmed at quotation stage.
            </p>
          </div>

          <div className="relative mt-10 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-cobalt via-[#0c4f85] to-[#0b3b62] p-6 text-center text-white shadow-editorial sm:p-9">
            <div aria-hidden="true" className="ed-dab -right-16 -top-20 h-56 w-56 bg-sun-400/25 blur-2xl" />
            <div className="relative mx-auto max-w-2xl">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/75">Need a hand choosing?</span>
              <h2 className="mt-2 font-display text-[1.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.2rem]">
                Not sure which product fits?
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-white/72">
                Tell us the surface, the room and the finish you have in mind. The JSD team will point you to the right category and pack size.
              </p>
              <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
                <Button href="/contact" variant="accent" size="md">
                  Ask for a recommendation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/business-opportunities" variant="outline-white" size="md">
                  Explore business plans
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
