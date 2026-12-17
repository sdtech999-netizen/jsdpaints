import type { Metadata } from "next";
import { ArrowRight, Camera, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryDisclaimer } from "@/data/gallery";
import { siteImages } from "@/data/siteImages";

export const metadata: Metadata = {
  title: "Gallery – Products, Production and Retail",
  description:
    "View genuine JSD Paints product packs, production imagery, team photographs and retail presence in Chennai.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "JSD Paints gallery",
    description: "Product, manufacturing and retail imagery from JSD Paints.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <section className="ed-hero ed-hero--dark overflow-hidden">
        <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="ed-dab -left-20 bottom-0 h-80 w-80 bg-ocean/35 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Gallery" }]} tone="light" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/85">
                <Camera className="h-3.5 w-3.5 text-sun-300" aria-hidden="true" />
                Gallery
              </span>
              <h1 className="ed-title mt-5 text-white">
                Products, production and{" "}
                <span className="text-sun-400">retail presence.</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-white/75 sm:text-[1.02rem]">
                Genuine JSD company photographs covering product packs, production,
                the team and our retail presence. Use the filters to explore the
                collection.
              </p>
              <div className="ed-swatch-row mt-6 gap-1.5">
                {["#1673B9", "#E2725B", "#7FA98E", "#7B4E8C", "#2E8B8B", "#F6B943"].map((color) => (
                  <span key={color} className="h-2.5 w-8 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                ))}
              </div>
            </div>

            <div className="reveal-ed reveal-d1 mx-auto w-full max-w-[500px] lg:max-w-none">
              <div className="ed-hero__collage">
                <div className="ed-hero__shot ed-hero__shot--main bg-[#f4f0e7] p-5 sm:p-8">
                  <div className="relative h-full w-full">
                    <SafeImage
                      src={siteImages.products.royalMatte.src}
                      alt={siteImages.products.royalMatte.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 80vw, 36vw"
                      className="object-contain"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                    JSD Royal Maxima · matte finish
                  </span>
                </div>
                <div className="ed-hero__shot ed-hero__shot--small bg-[#f4f0e7] p-3 sm:p-5">
                  <div className="relative h-full w-full">
                    <SafeImage
                      src={siteImages.products.royalGlossy.src}
                      alt={siteImages.products.royalGlossy.alt}
                      fill
                      sizes="(max-width: 1024px) 36vw, 18vw"
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="absolute bottom-9 right-0 z-[5] hidden w-[42%] overflow-hidden rounded-[1.25rem] border-[4px] border-white bg-white shadow-editorial sm:block">
                  <div className="relative aspect-[4/3]">
                    <SafeImage
                      src={siteImages.products.hydrolock.src}
                      alt={siteImages.products.hydrolock.alt}
                      fill
                      sizes="220px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <GalleryGrid />

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/8 bg-cream p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">{galleryDisclaimer}</p>
          </div>

          <div className="relative mt-9 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-cobalt via-[#0c4f85] to-[#0b3b62] px-6 py-8 text-white shadow-editorial sm:px-9 sm:py-10 lg:flex-row lg:items-center">
            <div aria-hidden="true" className="ed-dab -right-14 -top-16 h-56 w-56 bg-sun-400/25 blur-2xl" />
            <div className="relative">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/70">See it in person</span>
              <h2 className="mt-2 font-display text-[1.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.2rem]">
                Want to see a product in person?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/72">
                Visit the JSD Paints shop or ask the team for current product
                images and pack details. More company photographs are added as
                they become available.
              </p>
            </div>
            <div className="relative flex shrink-0 flex-col gap-2 sm:flex-row">
              <Button href="/contact" variant="accent" size="md">
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/products" variant="outline-white" size="md">
                Browse products
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
