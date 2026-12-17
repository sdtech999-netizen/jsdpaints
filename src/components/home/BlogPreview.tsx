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
    <section className="ed-section bg-paper">
      <Container>
        <SectionHeading
          eyebrow="Paint guides & blog"
          title={
            <>
              Practical reading before you{" "}
              <span className="text-cobalt">choose a colour.</span>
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

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <article
              key={post.slug}
              className={`ed-blog-card group reveal-ed ${["", "reveal-d1", "reveal-d2"][index % 3]}`}
            >
              <Link href={`/blog/${post.slug}`} className="ed-blog-card__media" aria-label={`Read ${post.title}`}>
                <SafeImage
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="ed-tag-on-image">{post.category}</span>
              </Link>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(post.date)} · {post.readingTime}
                </p>
                <h3 className="mt-2.5 font-display text-[1.15rem] font-extrabold leading-[1.16] tracking-[-0.025em] text-ink">
                  <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-cobalt">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[11px] font-extrabold text-cobalt"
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
