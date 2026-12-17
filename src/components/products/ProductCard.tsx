import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ProductListView } from "@/lib/catalog/types";
import { site } from "@/data/site";
import { getProductApplicationImage, getProductPackOverlay } from "@/data/productImagery";
import { formatINR, whatsappLink } from "@/lib/utils";
import { Badge } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";

export function ProductCard({ product }: { product: ProductListView }) {
  const enquiry = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I would like to enquire about ${product.name}. Please share current pricing and availability.`,
  );
  const application = getProductApplicationImage(product);
  const pack = getProductPackOverlay(product);

  return (
    <article className="ed-product-card group">
      <Link
        href={`/products/${product.slug}`}
        className="ed-product-card__media"
        aria-label={`View ${product.name}`}
      >
        <SafeImage
          src={application.src}
          alt={application.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <span className="ed-product-card__shade" aria-hidden="true" />
        <span className="ed-product-card__tags">
          {product.range !== "none" ? (
            <Badge tone={product.range === "premium" ? "premium" : "economy"}>{product.rangeLabel}</Badge>
          ) : (
            <Badge tone="request">Enquire</Badge>
          )}
          {product.featured ? <Badge tone="gold">Popular</Badge> : null}
        </span>
        {pack ? (
          <span className="ed-product-card__pack" aria-hidden="true">
            <SafeImage
              src={pack.src}
              alt=""
              fill
              sizes="80px"
              className="object-contain p-1.5"
            />
          </span>
        ) : null}
      </Link>

      <div className="ed-product-card__body">
        <p className="ed-product-card__cat">{product.categoryName}</p>
        <h2 className="ed-product-card__name">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h2>
        <p className="ed-product-card__summary">{product.summary}</p>

        <div className="ed-product-card__packs" aria-label="Available pack sizes">
          {product.packSizes.map((size) => (
            <span key={size} className="ed-product-card__pack-size">
              {size}
            </span>
          ))}
        </div>

        <div className="ed-product-card__footer">
          <div>
            <p className="ed-product-card__price-label">
              {product.fromPrice ? "Starting from" : "Pricing"}
            </p>
            <p className="ed-product-card__price">
              {product.fromPrice ? formatINR(product.fromPrice) : "On request"}
            </p>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="ed-product-card__cta"
            aria-label={`View details for ${product.name}`}
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <a
          href={enquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="ed-product-card__wa"
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
