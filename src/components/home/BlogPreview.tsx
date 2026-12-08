import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";

export function BlogPreview() {
  const posts = blogPosts.filter((post) => post.featured).slice(0, 3);

  return (
    <section className="section bg-white">
      <Container>
        <SectionHeading
          eyebrow="Paint guides & blog"
          title={
            <>
              Practical reading before you{" "}
              <span className="text-brand-600">choose a colour.</span>
            </>
          }
          description="Simple guides on paint selection, surface preparation, colour and the business side of paint — written for customers, painters and retailers."
          action={
            <Button href="/blog" variant="secondary" size="md">
              Visit the blog
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
            >
              <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden">
                <SafeImage
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                  {post.category}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(post.date)} · {post.readingTime}
                </p>
                <h3 className="mt-2 text-base font-bold leading-snug text-ink">
                  <Link href={`/blog/${post.slug}`} className="hover:text-brand-700">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-brand-700"
                >
                  Read the guide
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
