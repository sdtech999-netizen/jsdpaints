import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Info } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { blogDisclaimer } from "@/data/blog";
import { getPublishedPosts } from "@/lib/catalog/blog";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paint Guides & Blog",
  description:
    "Practical paint guides from JSD Paints: interior vs exterior paint, choosing a primer, colour combinations, dampness and waterproofing, starting a paint business and paint shop tips.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "JSD Paints – Paint Guides & Blog",
    description: "Practical reading on paint selection, surface preparation, colour and the paint business.",
    url: "/blog",
  },
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  if (!posts.length) {
    return (
      <section className="ed-section bg-paper">
        <Container>
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="ed-title text-ink">Paint Guides &amp; Blog</h1>
          <p className="mt-3 text-sm text-ink-soft">No articles have been published yet.</p>
        </Container>
      </section>
    );
  }

  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured.slug);
  const collage = [featured, ...rest.slice(0, 2)];

  return (
    <>
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -left-20 top-20 h-72 w-72 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="ed-eyebrow ed-eyebrow--coral text-coral">Paint guides &amp; blog</span>
              <h1 className="ed-title mt-5 text-ink">
                Practical reading before you{" "}
                <span className="text-cobalt">choose a colour.</span>
              </h1>
              <p className="ed-lead mt-4 max-w-xl">
                Short, useful guides for homeowners, painters and retailers — from primers and dampness to the business side of paint.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="ed-hero__chip">
                  <BookIcon />
                  {posts.length} guides
                </span>
                <span className="ed-hero__chip">Colour &amp; finishes</span>
                <span className="ed-hero__chip">Paint business</span>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 mx-auto w-full max-w-[520px] lg:max-w-none">
              <div className="relative grid grid-cols-2 gap-3 pb-4 pl-4 sm:gap-4 sm:pb-8 sm:pl-8">
                <div className="relative col-span-2 aspect-[16/9.4] overflow-hidden rounded-[1.75rem] border border-ink/8 bg-cloud shadow-editorial">
                  <SafeImage src={collage[0].image} alt={collage[0].imageAlt} fill priority sizes="(max-width: 1024px) 90vw, 42vw" className="object-cover" />
                  <span className="ed-tag-on-image">Featured guide</span>
                </div>
                {collage.slice(1).map((post, index) => (
                  <div
                    key={post.slug}
                    className={`relative aspect-[4/3.3] overflow-hidden rounded-[1.3rem] border-[4px] border-paper bg-cloud shadow-editorial ${index === 0 ? "-ml-5 sm:-ml-9" : "-mt-5 sm:-mt-7"}`}
                  >
                    <SafeImage src={post.image} alt={post.imageAlt} fill sizes="(max-width: 1024px) 44vw, 20vw" className="object-cover" />
                  </div>
                ))}
                <span className="absolute -left-1 top-6 hidden h-14 w-14 -rotate-6 items-center justify-center rounded-full border-[3px] border-navy bg-sun-400 text-center font-display text-[9px] font-extrabold uppercase leading-[1.05] text-navy shadow-editorial sm:flex">
                  Paint
                  <br />
                  notes
                </span>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <article className="group grid overflow-hidden rounded-[2rem] border border-ink/8 bg-white shadow-editorial lg:grid-cols-[1.08fr_0.92fr]">
            <Link href={`/blog/${featured.slug}`} className="relative block min-h-[280px] overflow-hidden" aria-label={`Read ${featured.title}`}>
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/45 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute left-4 top-4 rounded-full bg-sun-400 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-navy">
                Featured guide
              </span>
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-9">
              <span className="ed-eyebrow text-[10px] text-cobalt">{featured.category}</span>
              <h2 className="mt-3 font-display text-[1.8rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-ink sm:text-[2.15rem]">
                <Link href={`/blog/${featured.slug}`} className="transition-colors hover:text-cobalt">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">{featured.excerpt}</p>
              <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                {formatDate(featured.date)} · {featured.readingTime}
              </p>
              <Link href={`/blog/${featured.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-cobalt">
                Read the guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <article key={post.slug} className="ed-blog-card group">
                <Link href={`/blog/${post.slug}`} className="ed-blog-card__media" aria-label={`Read ${post.title}`}>
                  <SafeImage
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="ed-tag-on-image">{post.category}</span>
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDate(post.date)} · {post.readingTime}
                  </p>
                  <h2 className="mt-2.5 font-display text-[1.12rem] font-extrabold leading-[1.18] tracking-[-0.025em] text-ink">
                    <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-cobalt">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink-soft">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[11px] font-extrabold text-cobalt"
                  >
                    Read more<span className="sr-only"> about {post.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-ink/8 bg-cream p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" aria-hidden="true" />
            <p className="text-[11px] leading-relaxed text-ink-soft">{blogDisclaimer}</p>
          </div>

          <div className="relative mt-9 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-cobalt via-[#0c4f85] to-[#0b3b62] px-6 py-8 text-white shadow-editorial sm:px-9 sm:py-10 lg:flex-row lg:items-center">
            <div aria-hidden="true" className="ed-dab -right-14 -top-16 h-56 w-56 bg-sun-400/25 blur-2xl" />
            <div className="relative">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/70">Still wondering?</span>
              <h2 className="mt-2 font-display text-[1.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[2.2rem]">
                Have a product question?
              </h2>
              <p className="mt-1.5 text-sm text-white/70">The team can help you choose the right product and pack size.</p>
            </div>
            <div className="relative shrink-0">
              <Button href="/contact" variant="accent" size="md">
                Ask the JSD team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
