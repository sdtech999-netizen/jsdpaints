import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import {
  getCategory,
  getProduct,
  lowestPrice,
  priceRange,
  products,
  rangeLabels,
  relatedProducts,
} from "@/data/products";
import { site } from "@/data/site";
import { siteImages } from "@/data/siteImages";
import { formatINR, whatsappLink } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };

  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | JSD Paints`,
      description: product.summary,
      url: `/products/${product.slug}`,
      images: product.image
        ? [{ url: product.image, alt: product.name }]
        : [{ url: siteImages.og.src, alt: siteImages.og.alt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const from = lowestPrice(product);
  const range = priceRange(product);
  const related = relatedProducts(product, 3);
  const enquiryLink = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I would like to enquire about ${product.name}. Please share current pricing and availability.`,
  );

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    category: category?.name,
    image: product.image ? `${site.url}${product.image}` : `${site.url}${siteImages.og.src}`,
    brand: { "@type": "Brand", name: "JSD Paints" },
    manufacturer: {
      "@type": "Organization",
      name: site.legalName,
      url: site.url,
    },
    url: `${site.url}/products/${product.slug}`,
    ...(from
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: range?.min,
            highPrice: range?.max,
            offerCount: product.packs.filter((pack) => pack.price !== null).length,
            url: `${site.url}/products/${product.slug}`,
          },
        }
      : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${site.url}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-cloud to-white">
        <Container className="py-8 sm:py-10">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              ...(category
                ? [{ label: category.name, href: `/products?category=${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div className="relative">
              <div className="sticky top-28">
                <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-white shadow-card">
                  {product.image ? (
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 40vw"
                      className="object-cover"
                    />
                  ) : (
                    <ProductVisual
                      label={product.name}
                      range={rangeLabels[product.range]}
                      accent={product.accent}
                    />
                  )}
                  <div className="absolute left-4 top-4 flex flex-col gap-1.5">
                    {product.range !== "none" ? (
                      <Badge tone={product.range === "premium" ? "premium" : "economy"}>
                        {rangeLabels[product.range]} range
                      </Badge>
                    ) : (
                      <Badge tone="request">Price on request</Badge>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-center text-[11px] text-ink-muted">
                  {product.image
                    ? "Product image from JSD company material."
                    : "Illustrative pack visual. The physical label may differ."}
                </p>
              </div>
            </div>

            <div>
              {category ? (
                <Link
                  href={`/products?category=${category.slug}`}
                  className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600 hover:underline"
                >
                  {category.name}
                </Link>
              ) : null}
              <h1 className="mt-2 text-balance font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                {product.name}
              </h1>
              <p className="mt-3 text-pretty text-base leading-relaxed text-ink-soft">
                {product.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-line bg-white px-4 py-3 shadow-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    {from ? "Starting from" : "Pricing"}
                  </p>
                  <p className="font-display text-2xl font-extrabold text-ink">
                    {from ? formatINR(from) : "On request"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.packs.map((pack) => (
                    <span
                      key={pack.size}
                      className="rounded-lg bg-mist px-2.5 py-1.5 text-xs font-semibold text-ink-soft"
                    >
                      {pack.size}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <a
                  href={enquiryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
                <Button href={`tel:${site.phones[0].tel}`} variant="secondary" size="md">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.phones[0].display}
                </Button>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-50/70 px-3 py-2.5 text-[11px] leading-relaxed text-brand-900">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                5-year company warranty as stated on the current JSD price list.
                Confirm product-wise coverage with the team.
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-4">
                  <h2 className="text-sm font-bold text-ink">Intended application</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {product.application}
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-4">
                  <h2 className="text-sm font-bold text-ink">Available packs</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {product.packs.map((pack) => pack.size).join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="min-w-0 space-y-6">
              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display text-xl font-bold text-ink">
                  Product overview
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {product.summary} This page presents the product as listed in
                  the JSD catalogue; it is not a substitute for the pack label or a
                  current technical data sheet.
                </p>

                <h3 className="mt-6 text-sm font-bold text-ink">Product benefits</h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-bold text-ink">
                    Pack sizes &amp; listed prices
                  </h2>
                  <Badge tone="neutral">Price list {site.priceListDate}</Badge>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-line text-left text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                        <th scope="col" className="py-2.5 pr-4">Pack size</th>
                        <th scope="col" className="py-2.5 pr-4">Listed price</th>
                        <th scope="col" className="py-2.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.packs.map((pack) => (
                        <tr key={pack.size} className="border-b border-line/70 last:border-0">
                          <td className="py-3 pr-4 font-semibold text-ink">{pack.size}</td>
                          <td className="py-3 pr-4 text-ink-soft">
                            {pack.price ? formatINR(pack.price) : "Price on request"}
                          </td>
                          <td className="py-3 text-right">
                            <a
                              href={whatsappLink(
                                site.whatsapp.number,
                                `Hello JSD Paints, please share the current price and availability for ${product.name} (${pack.size}).`,
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                            >
                              Enquire
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Prices are based on the supplied JSD price list dated{" "}
                  {site.priceListDate}. They are indicative; contact JSD for
                  current pricing, GST, freight and availability.
                </p>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display text-xl font-bold text-ink">
                  Technical information
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Technical values are not published on this website because they
                  have not been verified for every pack and batch. Please request
                  the current technical data sheet before application.
                </p>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Coverage", "Refer to pack label"],
                    ["Drying time", "Refer to pack label"],
                    ["Application method", "Confirm with JSD"],
                    ["Warranty", "5-year company warranty*"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-[#F9FBFD] px-3.5 py-3">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                        {label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:sticky lg:top-28 lg:self-start">
              <EnquiryForm
                variant="product"
                defaultCategory={category?.name ?? ""}
                productName={product.name}
                title="Enquire about this product"
                description="Send your requirement for current pricing, pack sizes and availability."
              />
            </div>
          </div>
        </Container>
      </section>

      {related.length ? (
        <section className="section-tight bg-[#F7FAFD]">
          <Container>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
                  Related products
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
                  You may also need
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
              >
                All products
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
