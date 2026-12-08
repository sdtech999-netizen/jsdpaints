import type { Metadata } from "next";

import { ArrowRight, Info, Package, Palette } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ProductFilters } from "@/components/products/ProductFilters";
import {
  productCategories,
  productTypes,
  products,
} from "@/data/products";
import { site } from "@/data/site";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Products — Interior, Exterior, Primers & Waterproofing",
  description:
    "Browse the JSD Paints catalogue: interior and exterior paints, primers, damp proof and waterproofing, ceiling paints, glossy and matte finishes, base paints and speciality coatings. Economy and premium ranges with 1L, 4L, 10L and 20L packs.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "JSD Paints product catalogue",
    description:
      "Explore economy and premium paints, primers, damp proof options and speciality coatings from JSD Paints.",
    url: "/products",
  },
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; range?: string }>;
}) {
  const params = await searchParams;
  const validCategories = productCategories.map((item) => item.slug);
  const initialCategory =
    params.category && validCategories.includes(params.category)
      ? params.category
      : "all";
  const initialRange =
    params.range === "economy" || params.range === "premium" || params.range === "none"
      ? params.range
      : "all";

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-sun-200/30 blur-3xl"
        />
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Products" }]} />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                Product catalogue
              </span>
              <h1 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Paints for every surface.
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
                Browse by category, range, product type or pack size. Every listed
                product links to an enquiry route and a clear price table.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                <Palette className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {productCategories.length} categories
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                <Package className="h-4 w-4 text-brand-600" aria-hidden="true" />
                {products.length} products listed
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                {productTypes.length} product types
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <Suspense
            fallback={
              <div className="rounded-3xl border border-line bg-white p-6 text-sm text-ink-soft">
                Loading products…
              </div>
            }
          >
            <ProductFilters
              initialCategory={initialCategory}
              initialRange={initialRange}
            />
          </Suspense>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">
              <strong className="font-semibold text-ink">Price note:</strong>{" "}
              Prices are based on the supplied JSD price list dated{" "}
              {site.priceListDate}. They are indicative and may change without
              notice. Please contact JSD for current pricing and availability.
              Products marked “Price on request” do not have a confirmed listed
              price. GST, freight and minimum order conditions are confirmed at
              quotation stage.
            </p>
          </div>

          <div className="mt-10 rounded-3xl bg-gradient-to-br from-[#F7FAFD] to-white p-6 text-center sm:p-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
              Not sure which product fits?
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
              Tell us the surface, the room and the finish you have in mind. The
              JSD team will point you to the right category and pack size.
            </p>
            <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
              <Button href="/contact" variant="primary" size="md">
                Ask for a recommendation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/business-opportunities" variant="secondary" size="md">
                Explore business plans
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
