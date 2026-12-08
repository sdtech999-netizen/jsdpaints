"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  const go = (direction: 1 | -1) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section bg-[#F7FAFD]">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Customer testimonials"
            title={
              <>
                Real feedback belongs here —{" "}
                <span className="text-brand-600">verified, not invented.</span>
              </>
            }
            description="The cards below are clearly marked sample content. Replace them with consented, verified customer feedback before launch."
          />

          <div className="mt-7 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-brand-50 hover:text-brand-700"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-brand-50 hover:text-brand-700"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="ml-2 flex items-center gap-1.5" role="tablist" aria-label="Choose testimonial">
              {testimonials.map((item, itemIndex) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-label={`Show testimonial ${itemIndex + 1}`}
                  aria-selected={itemIndex === index}
                  role="tab"
                  className={cn(
                    "h-2 rounded-full transition-all",
                    itemIndex === index ? "w-7 bg-brand-600" : "w-2 bg-brand-200 hover:bg-brand-300",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-sun-200 bg-sun-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-900">
            Sample content — replace before launch
          </div>
        </div>

        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
        >
          <div className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 rounded-full bg-sun-200/50 blur-2xl" aria-hidden="true" />
          <figure className="relative rounded-[2rem] border border-line bg-white p-6 shadow-card sm:p-8">
            <Quote className="h-9 w-9 text-brand-200" aria-hidden="true" />
            <blockquote className="mt-4 text-pretty text-lg font-medium leading-relaxed text-ink sm:text-xl">
              “{active.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-extrabold text-white">
                  {active.name.replace(/[^0-9]/g, "").slice(0, 2) || "JS"}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{active.name}</p>
                  <p className="text-xs text-ink-muted">{active.role}</p>
                </div>
              </div>
              <span className="rounded-full bg-mist px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                Placeholder
              </span>
            </figcaption>
          </figure>


        </div>
      </Container>
    </section>
  );
}
