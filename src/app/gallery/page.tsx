import type { Metadata } from "next";
import { ArrowRight, Camera, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryDisclaimer } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery — Products, Production and Retail",
  description:
    "View genuine JSD Paints product packs, production imagery, team photographs and retail presence in Chennai.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "JSD Paints gallery",
    description:
      "Product, manufacturing and retail imagery from JSD Paints.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-sun-200/30 blur-3xl" />
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Gallery" }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Gallery
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Products, production and retail presence.
            </h1>
            <p className="mt-3 text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
              Genuine JSD company photographs covering product packs, production,
              the team and our retail presence. Use the filters to explore the
              collection.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <GalleryGrid />

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">
              {galleryDisclaimer}
            </p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-[#F7FAFD] to-white px-6 py-7 sm:flex-row">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Want to see a product in person?
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                Visit the JSD Paints shop or ask the team for current product
                images and pack details. More company photographs are added as
                they become available.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button href="/contact" variant="primary" size="md">
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/products" variant="secondary" size="md">
                Browse products
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
