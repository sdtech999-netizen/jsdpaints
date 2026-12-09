import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { galleryItems } from "@/data/gallery";

/**
 * Projects and applications strip. Uses only genuine JSD company photographs
 * from the gallery data, so captions stay accurate.
 */
export function ApplicationsGallery() {
  const items = galleryItems.slice(0, 4);

  return (
    <section className="section bg-cloud">
      <Container>
        <SectionHeading
          eyebrow="Products & operations"
          title={
            <>
              A closer look at <span className="text-brand-600">JSD products and production.</span>
            </>
          }
          description="Photographs from JSD company material: product packs, waterproofing, mixing machinery and our Chennai shop."
          action={
            <Link href="/gallery" className="inline-flex items-center gap-1 text-sm font-bold text-brand-700 hover:underline">
              Open the full gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <SafeImage
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10">
                <p className="text-xs font-semibold leading-snug text-white">{item.caption}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
