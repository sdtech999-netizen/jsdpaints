import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, Info, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { blogDisclaimer } from "@/data/blog";
import { getPlan } from "@/data/plans";
import { site } from "@/data/site";
import { getBlogSlugRedirect, getPublishedPostBySlug, getRelatedPosts } from "@/lib/catalog/blog";
import { getProductBySlug } from "@/lib/catalog/products";
import { formatDate, whatsappLink } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.imageAlt }],
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) {
    const redirectRow = await getBlogSlugRedirect(slug);
    if (redirectRow) permanentRedirect(redirectRow.newPath);
    notFound();
  }

  const related = await getRelatedPosts(slug, post.category, 3);
  const productList = (
    await Promise.all(post.productLinks.map((productSlug) => getProductBySlug(productSlug)))
  ).filter((product): product is NonNullable<typeof product> => Boolean(product));
  const planList = post.planLinks.map((planSlug) => getPlan(planSlug)).filter((plan): plan is NonNullable<typeof plan> => Boolean(plan));

  const faqSchema = post.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    image: post.image.startsWith("http") ? post.image : `${site.url}${post.image}`,
    articleSection: post.category,
    author: { "@type": "Organization", name: "JSD Paints", url: site.url },
    publisher: { "@type": "Organization", name: site.legalName, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -right-20 top-12 h-72 w-72 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
          <div className="grid items-end gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <span className="ed-eyebrow ed-eyebrow--coral text-coral">{post.category}</span>
              <h1 className="ed-display mt-5 max-w-4xl text-[clamp(2.3rem,4.6vw,4.25rem)] leading-[0.96] text-ink">
                {post.title}
              </h1>
            </div>
            <div className="lg:pb-1">
              <p className="max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-[1.05rem]">
                {post.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTime}
                </span>
                <span>By JSD Paints</span>
              </div>
            </div>
          </div>

          <div className="reveal-ed relative mt-9 aspect-[16/8.5] overflow-hidden rounded-[2rem] border border-ink/8 bg-cloud shadow-editorial">
            <SafeImage
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 96vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/30 via-transparent to-transparent" aria-hidden="true" />
            <span className="ed-tag-on-image">JSD paint guide</span>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container className="grid gap-10 lg:grid-cols-[1fr_310px] lg:gap-14">
          <article className="prose-editorial max-w-3xl">
            {post.sections.map((section, index) => (
              <section key={`${post.slug}-${index}`}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <div className="mt-9 flex items-start gap-3 rounded-2xl border border-ink/8 bg-cream p-4 not-prose sm:p-5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
              <p className="text-[11px] leading-relaxed text-ink-soft">{blogDisclaimer}</p>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="ed-quote-panel relative overflow-hidden rounded-[1.5rem] p-5 shadow-editorial sm:p-6">
              <div aria-hidden="true" className="ed-ring -right-16 -top-16 h-48 w-48 text-white" />
              <div className="relative">
                <span className="ed-eyebrow ed-eyebrow--light text-[9px] text-white/75">Need advice?</span>
                <h2 className="mt-2 font-display text-[1.25rem] font-extrabold tracking-[-0.025em] text-white">Ask the JSD team</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-white/72">
                  Tell us your surface, room or project and we will recommend the product or plan to look at.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Button href="/contact#enquire-form" variant="accent" size="md" className="w-full">
                    Send an enquiry
                  </Button>
                  <a
                    href={whatsappLink(site.whatsapp.number, `Hello JSD Paints, I read "${post.title}" and have a question.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--outline-white ed-btn--md w-full"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp us
                  </a>
                  <a
                    href={`tel:${site.phones[0].tel}`}
                    className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full text-xs font-bold text-white/85 hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call {site.phones[0].display}
                  </a>
                </div>
              </div>
            </div>

            <div className="ed-panel">
              <span className="ed-eyebrow text-[9px] text-cobalt">Need a product?</span>
              <h2 className="mt-2 font-display text-[1.15rem] font-extrabold tracking-[-0.02em] text-ink">Browse the JSD catalogue</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                Interior, exterior, primers, damp proof and more, with listed pack sizes and prices.
              </p>
              <Button href="/products" variant="primary" size="md" className="mt-4 w-full">
                View products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="rounded-[1.5rem] border border-sun-300/60 bg-sun-50/70 p-5">
              <span className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#8a5a10]">Business plans</span>
              <h2 className="mt-2 font-display text-[1.15rem] font-extrabold tracking-[-0.02em] text-ink">Own-brand opportunities</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                Compare four routes from a starter model to manufacturing.
              </p>
              <Link href="/business-opportunities" className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt">
                Explore plans
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </Container>
      </section>

      {post.faqs.length || productList.length || planList.length ? (
        <section className="ed-section-tight bg-cream">
          <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div className="min-w-0">
              {post.faqs.length ? (
                <>
                  <span className="ed-eyebrow text-[10px] text-cobalt">Questions</span>
                  <h2 className="ed-title-sm mt-2 text-ink">Frequently asked questions.</h2>
                  <div className="mt-6">
                    <FaqAccordion items={post.faqs} />
                  </div>
                </>
              ) : null}
            </div>
            <div className="min-w-0 space-y-6">
              {productList.length ? (
                <div>
                  <span className="ed-eyebrow text-[10px] text-cobalt">Products mentioned</span>
                  <ul className="mt-4 space-y-3">
                    {productList.map((product) => (
                      <li key={product.slug} className="ed-panel !p-4">
                        <p className="text-sm font-extrabold text-ink">{product.name}</p>
                        <p className="mt-1 text-xs leading-relaxed text-ink-soft">{product.summary}</p>
                        <Link href={`/products/${product.slug}`} className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-cobalt hover:underline">
                          View details and pack sizes
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {planList.length ? (
                <div>
                  <span className="ed-eyebrow text-[10px] text-cobalt">Business plans mentioned</span>
                  <ul className="mt-4 space-y-2.5">
                    {planList.map((plan) => (
                      <li key={plan.slug}>
                        <Link
                          href={`/business-opportunities/${plan.slug}`}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-ink/8 bg-white p-3.5 text-[13px] font-bold text-ink shadow-soft transition-colors hover:border-cobalt/30"
                        >
                          <span>{plan.code} – {plan.name}</span>
                          <ArrowRight className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="ed-section-tight bg-paper">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="ed-eyebrow text-[10px] text-cobalt">Keep reading</span>
              <h2 className="ed-title-sm mt-2 text-ink">More paint guides.</h2>
            </div>
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt hover:underline">
              All articles
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug} className="ed-blog-card group">
                <Link href={`/blog/${item.slug}`} className="ed-blog-card__media" aria-label={`Read ${item.title}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="ed-tag-on-image">{item.category}</span>
                </Link>
                <div className="p-5">
                  <h3 className="font-display text-[1.02rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                    <Link href={`/blog/${item.slug}`} className="transition-colors hover:text-cobalt">{item.title}</Link>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <JsonLd data={articleSchema} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
    </>
  );
}
