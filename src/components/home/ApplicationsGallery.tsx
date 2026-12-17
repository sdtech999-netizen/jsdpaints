import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { galleryItems } from "@/data/gallery";

/**
 * Genuine JSD company photographs from the gallery data, arranged as an
 * asymmetric editorial strip.
 */
export function ApplicationsGallery() {
  const items = galleryItems.slice(0, 4);

  return (
    <section className="ed-section bg-white">
      <Container>
        <SectionHeading
          eyebrow="Products & operations"
          title={
            <>
              A closer look at{" "}
              <span className="text-cobalt">JSD products and production.</span>
            </>
          }
          description="Photographs from JSD company material: product packs, waterproofing, mixing machinery and our Chennai shop."
          action={
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt hover:underline"
            >
              Open the full gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          {items.map((item, index) => (
            <li
              key={item.src}
              className={
                index === 0
                  ? "reveal-ed group relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-cloud sm:aspect-[4/4.6] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[520px]"
                  : `reveal-ed group relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-cloud lg:aspect-auto lg:min-h-[250px] ${index === 1 ? "reveal-d1" : index === 2 ? "reveal-d2" : "reveal-d3"}`
              }
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                fill
                sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/85 via-[#071c2f]/10 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-white/92 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                JSD company photo
              </span>
              <Link href="/gallery" className="absolute inset-0" aria-label={`Open gallery: ${item.caption}`}>
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <span className="max-w-[80%] text-[13px] font-bold leading-snug text-white">
                    {item.caption}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
