import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";

export function FinalCta() {
  return (
    <section className="pb-16 pt-4 sm:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-brand-600 via-brand-700 to-[#0A304F] px-6 py-10 shadow-card sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-sun-400/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-sun-300" aria-hidden="true" />
                Start a conversation
              </span>
              <h2 className="mt-4 max-w-xl text-balance font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]">
                Let&apos;s build something colourful together.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Talk to the JSD team about products, pricing, dealer supply or an
                own-brand paint business. We will share the current details and a
                clear next step.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" variant="accent" size="lg">
                  Contact Our Team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/business-opportunities" variant="outline-white" size="lg">
                  Explore Business Opportunities
                </Button>
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-[340px] lg:block">
              <div className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-white/20">
                <SafeImage
                  src={siteImages.cta.src}
                  alt={siteImages.cta.alt}
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-6 rounded-2xl bg-white p-3 shadow-card">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-600">
                  Paint essentials
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-ink">
                  Economy + Premium
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
