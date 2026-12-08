import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { blogDisclaimer, blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Paint Guides & Blog",
  description:
    "Practical paint guides from JSD Paints: interior vs exterior paint, choosing a primer, colour combinations, dampness and waterproofing, starting a paint business and paint shop tips.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "JSD Paints — Paint Guides & Blog",
    description:
      "Practical reading on paint selection, surface preparation, colour and the paint business.",
    url: "/blog",
  },
};

export default function BlogPage() {
  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const rest = blogPosts.filter((post) => post.slug !== featured.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
              Paint guides &amp; blog
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Practical reading before you choose a colour.
            </h1>
            <p className="mt-3 text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
              Short, useful guides for homeowners, painters and retailers — from
              primers and dampness to the business side of paint.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <article className="group grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-card lg:grid-cols-[1.1fr_0.9fr]">
            <Link href={`/blog/${featured.slug}`} className="relative block min-h-[260px] overflow-hidden">
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                Featured guide
              </span>
            </Link>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">
                {featured.category}
              </p>
              <h2 className="mt-2 text-balance font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                <Link href={`/blog/${featured.slug}`} className="hover:text-brand-700">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {featured.excerpt}
              </p>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(featured.date)} · {featured.readingTime}
              </p>
              <Link
                href={`/blog/${featured.slug}`}
                className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-brand-700"
              >
                Read the guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article
                key={post.slug}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
              >
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                    {post.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-[11px] text-ink-muted">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDate(post.date)} · {post.readingTime}
                  </p>
                  <h2 className="mt-2 text-base font-bold leading-snug text-ink">
                    <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-brand-700"
                  >
                    Read more
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">{blogDisclaimer}</p>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-gradient-to-br from-brand-600 to-[#0A304F] px-6 py-7 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="font-display text-xl font-bold text-white">
                Have a product question?
              </h2>
              <p className="mt-1 text-sm text-white/75">
                The team can help you choose the right product and pack size.
              </p>
            </div>
            <Button href="/contact" variant="accent" size="md">
              Ask the JSD team
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
