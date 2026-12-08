import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import {
  getCategory,
  lowestPrice,
  rangeLabels,
  type Product,
} from "@/data/products";
import { site } from "@/data/site";
import { formatINR, whatsappLink } from "@/lib/utils";
import { Badge } from "@/components/ui/Section";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { SafeImage } from "@/components/ui/SafeImage";

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const from = lowestPrice(product);
  const enquiry = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I would like to enquire about ${product.name}. Please share current pricing and availability.`,
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-cloud"
        aria-label={`View ${product.name}`}
      >
        {product.image ? (
          <SafeImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <ProductVisual
            label={product.name}
            range={rangeLabels[product.range]}
            accent={product.accent}
            className="transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {product.range !== "none" ? (
            <Badge tone={product.range === "premium" ? "premium" : "economy"}>
              {rangeLabels[product.range]}
            </Badge>
          ) : (
            <Badge tone="request">Enquire</Badge>
          )}
          {product.featured ? <Badge tone="gold">Popular</Badge> : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
          {category?.name}
        </p>
        <h3 className="mt-1.5 text-base font-bold leading-snug text-ink">
          <Link href={`/products/${product.slug}`} className="hover:text-brand-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {product.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.packs.map((pack) => (
            <span
              key={pack.size}
              className="rounded-md bg-mist px-2 py-1 text-[11px] font-semibold text-ink-soft"
            >
              {pack.size}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
              {from ? "Starting from" : "Pricing"}
            </p>
            <p className="text-lg font-extrabold text-ink">
              {from ? formatINR(from) : "On request"}
            </p>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-brand-200 px-3 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <a
          href={enquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-emerald-50 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
