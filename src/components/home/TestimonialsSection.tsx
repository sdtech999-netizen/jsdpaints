import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { verifiedTestimonials } from "@/data/testimonials";

/**
 * Shows verified customer testimonials only. With none on file, the section is
 * omitted so the page never presents invented feedback as real.
 */
export function TestimonialsSection() {
  const hasVerified = verifiedTestimonials.length > 0;
  if (!hasVerified) return null;

  return (
    <section className="section bg-[#F7FAFD]">
      <Container>
        <SectionHeading
          eyebrow="Customer feedback"
          title={
            <>
              What customers say about{" "}
              <span className="text-brand-600">working with JSD.</span>
            </>
          }
          description="We publish feedback only from customers who have agreed in writing to share it."
          align="center"
          className="mx-auto max-w-2xl"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {verifiedTestimonials.map((item) => (
            <figure key={item.name} className="rounded-3xl border border-line bg-white p-6 shadow-sm">
              <Quote className="h-7 w-7 text-brand-200" aria-hidden="true" />
              <blockquote className="mt-3 text-sm leading-relaxed text-ink">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-xs">
                <span className="font-bold text-ink">{item.name}</span>
                <span className="text-ink-muted"> &ndash; {item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
