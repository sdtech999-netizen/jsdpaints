import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { ProductCard } from "@/components/products/ProductCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { getProductBySlug, getRelatedProducts, getSlugRedirect } from "@/lib/catalog/products";
import { site } from "@/data/site";
import { getProductApplicationImage, getProductApplicationSrc, getProductPackOverlay } from "@/data/productImagery";
import { formatINR, whatsappLink } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { ViewContentTracker } from "@/components/analytics/ViewContentTracker";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const ogImage = getProductApplicationSrc(product);

  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | JSD Paints`,
      description: product.summary,
      url: `/products/${product.slug}`,
      images: [{ url: ogImage, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    const redirectRow = await getSlugRedirect(slug);
    if (redirectRow) permanentRedirect(redirectRow.newPath);
    notFound();
  }

  const related = await getRelatedProducts(slug, 3);
  const enquiryLink = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I would like to enquire about ${product.name}. Please share current pricing and availability.`,
  );

  const primaryCategorySlug = product.categorySlugs[0] ?? null;
  const application = getProductApplicationImage(product);
  const pack = getProductPackOverlay(product);
  const prices = product.packs.map((item) => item.price).filter((price): price is number => price !== null);
  const range = prices.length ? { min: Math.min(...prices), max: Math.max(...prices) } : null;
  const technicalData = product.specs.find((spec) => spec.label.toLowerCase() === "technical data")?.value;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    category: product.categoryName,
    image: application.src.startsWith("http") ? application.src : `${site.url}${application.src}`,
    brand: { "@type": "Brand", name: "JSD Paints" },
    manufacturer: { "@type": "Organization", name: site.legalName, url: site.url },
    url: `${site.url}/products/${product.slug}`,
    ...(product.fromPrice && range
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: range.min,
            highPrice: range.max,
            offerCount: prices.length,
            url: `${site.url}/products/${product.slug}`,
          },
        }
      : {}),
  };

  const specRows: [string, string][] = [
    ["Product type", product.type],
    ["Range", product.rangeLabel],
    ["Pack sizes", product.packs.map((item) => item.size).join(", ")],
    ...product.specs.map((spec) => [spec.label, spec.value] as [string, string]),
    ["Warranty", "5-year company warranty, as stated on the current JSD price list*"],
  ];

  return (
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -right-24 top-10 h-80 w-80 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              ...(primaryCategorySlug && product.categoryName
                ? [{ label: product.categoryName, href: `/products?category=${primaryCategorySlug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14">
            <div className="reveal-ed">
              <div className="lg:sticky lg:top-28">
                <div className="relative">
                  <div className="relative aspect-[4/3.55] overflow-hidden rounded-[2rem] border border-ink/8 bg-cloud shadow-editorial">
                    <SafeImage
                      src={application.src}
                      alt={application.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 44vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/35 via-transparent to-transparent" aria-hidden="true" />
                    <div className="absolute left-4 top-4 flex flex-col items-start gap-1.5">
                      {product.range !== "none" ? (
                        <Badge tone={product.range === "premium" ? "premium" : "economy"}>{product.rangeLabel} range</Badge>
                      ) : (
                        <Badge tone="request">Price on request</Badge>
                      )}
                      <span className="rounded-full bg-[#071c2f]/55 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur">
                        {product.categoryName}
                      </span>
                    </div>
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                      Application inspiration
                    </span>
                  </div>

                  {pack ? (
                    <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-ink/8 bg-white p-2.5 pr-4 shadow-editorial sm:right-6">
                      <span className="relative h-[4.6rem] w-[3.7rem] shrink-0 overflow-hidden rounded-xl bg-cream">
                        <SafeImage src={pack.src} alt={pack.alt} fill sizes="72px" className="object-contain p-1" />
                      </span>
                      <span>
                        <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
                          Company pack
                        </span>
                        <span className="mt-0.5 block font-display text-[13px] font-extrabold leading-tight text-ink">
                          Authentic JSD packaging
                        </span>
                        <span className="mt-0.5 block text-[10px] text-ink-muted">Subject to pack label</span>
                      </span>
                    </div>
                  ) : null}
                </div>
                <p className="mt-8 text-[10px] leading-relaxed text-ink-muted">
                  Application imagery is illustrative of the surface or room type and is not a specific pack photograph.{" "}
                  {pack
                    ? "The company pack shown is from JSD Paints material; confirm the physical label and product-wise coverage with the team."
                    : "Confirm current pack and label details with the JSD team."}
                </p>
              </div>
            </div>

            <div className="reveal-ed reveal-d1">
              {primaryCategorySlug ? (
                <Link
                  href={`/products?category=${primaryCategorySlug}`}
                  className="ed-eyebrow text-[10px] text-cobalt hover:underline"
                >
                  {product.categoryName}
                </Link>
              ) : null}
              <h1 className="ed-title mt-4 text-ink">{product.name}</h1>
              <p className="ed-lead mt-4 max-w-2xl">{product.summary}</p>

              <div className="mt-6 flex flex-wrap items-stretch gap-3">
                <div className="flex min-w-[175px] flex-col justify-center rounded-2xl border border-ink/8 bg-white px-5 py-4 shadow-soft">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-muted">
                    {product.fromPrice ? "Starting from" : "Pricing"}
                  </p>
                  <p className="mt-1 font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
                    {product.fromPrice ? formatINR(product.fromPrice) : "On request"}
                  </p>
                </div>
                <div className="flex max-w-[300px] flex-wrap content-center gap-1.5 rounded-2xl border border-ink/8 bg-white px-4 py-4 shadow-soft">
                  {product.packs.map((item) => (
                    <span key={item.size} className="rounded-lg bg-cream px-2.5 py-1.5 text-xs font-extrabold text-ink-soft">
                      {item.size}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={enquiryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn ed-btn--whatsapp ed-btn--md"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </a>
                <Button href={`tel:${site.phones[0].tel}`} variant="secondary" size="md">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.phones[0].display}
                </Button>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[#eaf4f2] px-4 py-3 text-[11px] leading-relaxed text-[#245b57]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                5-year company warranty as stated on the current JSD price list. Confirm product-wise coverage with the team.
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-ink/8 bg-white p-4 shadow-soft">
                  <h2 className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cobalt">Intended application</h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{product.application ?? "Confirm with JSD."}</p>
                </div>
                <div className="rounded-2xl border border-ink/8 bg-white p-4 shadow-soft">
                  <h2 className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-cobalt">Available packs</h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                    {product.packs.map((item) => item.size).join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="min-w-0 space-y-6">
              <div className="ed-panel">
                <span className="ed-eyebrow text-[10px] text-cobalt">The details</span>
                <h2 className="mt-2 font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">Product overview</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {product.summary}
                  {product.description ? ` ${product.description}` : ""} This page presents the product as listed in the JSD catalogue; it is not a substitute for the pack label or a current technical data sheet.
                </p>
                {product.benefits.length ? (
                  <>
                    <h3 className="mt-7 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cobalt">Product benefits</h3>
                    <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {product.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-sm text-ink-soft">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>

              <div className="ed-panel">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">Pack sizes &amp; listed prices</h2>
                  <Badge tone="neutral">Price list {site.priceListDate}</Badge>
                </div>
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[420px] border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-ink/10 text-left text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
                        <th scope="col" className="py-2.5 pr-4">Pack size</th>
                        <th scope="col" className="py-2.5 pr-4">Listed price</th>
                        <th scope="col" className="py-2.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.packs.map((item) => (
                        <tr key={item.size} className="border-b border-ink/8 last:border-0">
                          <td className="py-3.5 pr-4 font-extrabold text-ink">{item.size}</td>
                          <td className="py-3.5 pr-4 text-ink-soft">{item.price ? formatINR(item.price) : "Price on request"}</td>
                          <td className="py-3.5 text-right">
                            <a
                              href={whatsappLink(site.whatsapp.number, `Hello JSD Paints, please share the current price and availability for ${product.name} (${item.size}).`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1f6969] hover:underline"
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
                  Prices are based on the supplied JSD price list dated {site.priceListDate}. They are indicative; contact JSD for current pricing, GST, freight and availability.
                </p>
              </div>

              <div className="ed-panel" id="specifications">
                <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">Product specifications</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Values below come from the JSD catalogue. Coverage, drying time and technical values are not published here unless verified per pack and batch. Check the pack label or the current Technical Data Sheet before you start work.
                </p>
                <dl className="mt-5 divide-y divide-ink/8 overflow-hidden rounded-2xl border border-ink/8 bg-paper">
                  {specRows.map(([label, value]) => (
                    <div key={label} className="grid gap-1 px-4 py-3.5 sm:grid-cols-[210px_1fr] sm:gap-4">
                      <dt className="text-xs font-bold text-ink-muted">{label}</dt>
                      <dd className="text-sm font-semibold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">*Confirm product-wise warranty coverage and conditions with the JSD team.</p>
              </div>

              <div className="ed-panel" id="application">
                <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">Application instructions</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  <strong className="font-bold text-ink">Intended use: </strong>
                  {product.application ?? "Refer to the pack label."}
                </p>
                <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ink-soft marker:font-bold marker:text-cobalt">
                  <li>Read the pack label and the current Technical Data Sheet before you open the pack.</li>
                  <li>Prepare the surface: clean, repair cracks, and let it dry fully.</li>
                  <li>Apply a primer where the product or the job calls for one.</li>
                  <li>Stir thoroughly. Apply in thin, even coats and allow each coat to dry before the next.</li>
                  <li>Follow any dilution, recoating and ventilation instructions on the label.</li>
                </ol>
                <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">These are general painting steps, not product-specific instructions. The pack label and the TDS take priority.</p>
              </div>

              <div className="ed-panel ed-panel--cream" id="documents">
                <h2 className="font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">Technical and safety documents</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {technicalData ?? "Request the current Technical Data Sheet (TDS) before application. Values are confirmed per pack and batch."}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  A Safety Data Sheet (SDS) is available on request for products where one applies. Ask the team for the current document for {product.name}.
                </p>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <a
                    href={whatsappLink(site.whatsapp.number, `Hello JSD Paints, please send the current Technical Data Sheet (TDS) and Safety Data Sheet (SDS), if applicable, for ${product.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--secondary ed-btn--sm"
                  >
                    Request TDS / SDS on WhatsApp
                  </a>
                  <a href="#enquire-product" className="ed-btn ed-btn--primary ed-btn--sm">
                    Request by enquiry form
                  </a>
                </div>
              </div>
            </div>

            <div className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start" id="enquire-product">
              <EnquiryForm
                variant="product"
                productSlug={product.slug}
                productName={product.name}
                title="Enquire about this product"
                description="Send your requirement for current pricing, pack sizes and availability."
              />
            </div>
          </div>
        </Container>
      </section>

      {related.length ? (
        <section className="ed-section-tight bg-cream">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="ed-eyebrow text-[10px] text-cobalt">Related products</span>
                <h2 className="ed-title-sm mt-2 text-ink">You may also need.</h2>
              </div>
              <Link href="/products" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt hover:underline">
                All products
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <JsonLd data={productSchema} />
      <ViewContentTracker contentType="product" contentId={product.slug} contentName={product.name} />
    </>
  );
}
