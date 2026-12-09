import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { verifiedTestimonials } from "@/data/testimonials";

/**
 * Shows verified customer testimonials only. With none on file, displays a
 * neutral placeholder so the page never presents invented feedback as real.
 */
export function TestimonialsSection() {
  const hasVerified = verifiedTestimonials.length > 0;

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

        {hasVerified ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {verifiedTestimonials.map((item) => (
              <figure key={item.name} className="rounded-3xl border border-line bg-white p-6 shadow-sm">
                <Quote className="h-7 w-7 text-brand-200" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-ink">“{item.quote}”</blockquote>
                <figcaption className="mt-4 text-xs">
                  <span className="font-bold text-ink">{item.name}</span>
                  <span className="text-ink-muted"> · {item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-dashed border-brand-200 bg-white p-7 text-center sm:p-9">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <Quote className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-ink">Customer stories are coming soon.</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
              Feedback from homeowners, painters and business partners will appear here once it has been
              shared with written permission. In the meantime, you can talk to our team directly.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
