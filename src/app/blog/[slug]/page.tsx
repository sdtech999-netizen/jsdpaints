import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { blogDisclaimer, blogPosts, getPost } from "@/data/blog";
import { getProduct } from "@/data/products";
import { getPlan } from "@/data/plans";
import { site } from "@/data/site";
import { formatDate, whatsappLink } from "@/lib/utils";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { MessageCircle, Phone } from "lucide-react";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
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

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Related articles: same category first, then the rest, newest first.
  const related = blogPosts
    .filter((item) => item.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, 3);

  const products = (post.productLinks ?? []).map((slug) => getProduct(slug)).filter((item) => item !== undefined);
  const plans = (post.planLinks ?? []).map((slug) => getPlan(slug)).filter((item) => item !== undefined);

  const faqSchema = post.faqs?.length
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
    image: `${site.url}${post.image}`,
    articleSection: post.category,
    author: { "@type": "Organization", name: "JSD Paints", url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.legalName,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-cloud to-white">
        <Container className="py-8 sm:py-10">
          <Breadcrumbs
            items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
          />
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
              {post.category}
            </span>
            <h1 className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {post.title}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-ink-soft">
              {post.excerpt}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-ink-muted">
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

          <div className="relative mx-auto mt-8 aspect-[16/9] max-w-4xl overflow-hidden rounded-[2rem] border border-line bg-cloud shadow-card">
            <SafeImage
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 95vw, 900px"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container className="grid gap-10 lg:grid-cols-[1fr_300px]">
          <article className="prose-jsd max-w-3xl">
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

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4 not-prose">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
              <p className="text-[11px] leading-relaxed text-ink-soft">
                {blogDisclaimer}
              </p>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">Need advice?</p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-ink">Ask the JSD team</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Tell us your surface, room or project and we will recommend the product or plan to look at.
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <Button href="/contact#enquire-form" variant="primary" size="md" className="w-full">
                  Send an enquiry
                </Button>
                <a
                  href={whatsappLink(site.whatsapp.number, `Hello JSD Paints, I read "${post.title}" and have a question.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={`tel:${site.phones[0].tel}`}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold text-brand-700 hover:underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.phones[0].display}
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
                Need a product?
              </p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
                Browse the JSD catalogue
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Interior, exterior, primers, damp proof and more, with listed pack
                sizes and prices.
              </p>
              <Button href="/products" variant="primary" size="md" className="mt-3 w-full">
                View products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="rounded-2xl border border-line bg-gradient-to-br from-[#FFF9EC] to-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
                Business plans
              </p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
                Own-brand opportunities
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Compare four routes from a starter model to manufacturing.
              </p>
              <Link
                href="/business-opportunities"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700"
              >
                Explore plans
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </Container>
      </section>

      {post.faqs?.length || products.length || plans.length ? (
        <section className="section-tight bg-white">
          <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div className="min-w-0">
              {post.faqs?.length ? (
                <>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Questions</p>
                  <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
                    Frequently asked questions
                  </h2>
                  <div className="mt-6">
                    <FaqAccordion items={post.faqs} />
                  </div>
                </>
              ) : null}
            </div>
            <div className="min-w-0 space-y-5">
              {products.length ? (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Products mentioned</p>
                  <ul className="mt-3 space-y-3">
                    {products.map((product) => (
                      <li key={product.slug} className="rounded-2xl border border-line bg-white p-3 shadow-sm">
                        <p className="text-sm font-bold text-ink">{product.name}</p>
                        <p className="mt-1 text-xs text-ink-soft">{product.summary}</p>
                        <Link
                          href={`/products/${product.slug}`}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
                        >
                          View details and pack sizes
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {plans.length ? (
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">Business plans mentioned</p>
                  <ul className="mt-3 space-y-2">
                    {plans.map((plan) => (
                      <li key={plan.slug}>
                        <Link
                          href={`/business-opportunities/${plan.slug}`}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-3 text-sm font-semibold text-ink shadow-sm hover:border-brand-200"
                        >
                          <span>
                            {plan.code} · {plan.name}
                          </span>
                          <ArrowRight className="h-4 w-4 text-brand-600" aria-hidden="true" />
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

      <section className="section-tight bg-[#F7FAFD]">
        <Container>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
                Keep reading
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
                More paint guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
            >
              All articles
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <article
                key={item.slug}
                className="group overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <Link href={`/blog/${item.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug text-ink">
                    <Link href={`/blog/${item.slug}`} className="hover:text-brand-700">
                      {item.title}
                    </Link>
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
