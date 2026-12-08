import { ArrowRight, CheckCircle2, Crown, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";

const economyPoints = [
  "Tractor & Ace quality range",
  "Interior and exterior primers and paints",
  "Damp proof, cooling and terrace options",
  "Pack sizes from 1L to 20L",
];

const premiumPoints = [
  "Royal Apcolite & Ultima Apex quality range",
  "Premium interior and exterior paints",
  "Royal Matte and Royal Glossy finishes",
  "Premium primer options in all listed packs",
];

export function RangeShowcase() {
  return (
    <section className="section bg-white">
      <Container>
        <SectionHeading
          eyebrow="Two ranges, one standard"
          title={
            <>
              Choose the range that fits the{" "}
              <span className="text-brand-600">customer and the budget.</span>
            </>
          }
          description="JSD keeps the range simple. Economy products serve value-focused customers; premium products give customers a different finish and product option."
          align="center"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {/* Economy */}
          <article className="group relative overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-[#FFF9EC] via-white to-[#F7FAFD] p-6 shadow-sm transition-all duration-300 hover:shadow-card sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sun-200/40 blur-2xl"
            />
            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-sun-100 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-amber-900">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Economy range
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    Value without the guesswork.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                    Affordable paint solutions for customers looking for value.
                    The economy range covers the essentials — primers, interior
                    and exterior paints, damp proof options and finishes.
                  </p>
                </div>
                <div className="relative hidden h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-white/70 shadow-sm sm:block">
                  <SafeImage
                    src={siteImages.ranges.economy.src}
                    alt={siteImages.ranges.economy.alt}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              </div>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {economyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <Button href="/products?range=economy" variant="accent" size="md">
                  Explore economy products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="ghost" size="md">
                  Ask about pricing
                </Button>
              </div>
            </div>
          </article>

          {/* Premium */}
          <article className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-700 to-[#0B3B61] p-6 text-white shadow-card transition-all duration-300 hover:shadow-lift sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-56 w-56 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 h-52 w-52 rounded-full bg-sun-400/15 blur-2xl"
            />
            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white">
                    <Crown className="h-3.5 w-3.5 text-sun-300" aria-hidden="true" />
                    Premium range
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    A different finish. A different feel.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
                    Premium product options for customers looking for a
                    different finish and product range, including Royal Matte and
                    Royal Glossy finishes.
                  </p>
                </div>
                <div className="relative hidden h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-white/10 shadow-sm sm:block">
                  <SafeImage
                    src={siteImages.ranges.premium.src}
                    alt={siteImages.ranges.premium.alt}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              </div>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {premiumPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-white/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <Button href="/products?range=premium" variant="accent" size="md">
                  Explore premium products
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/products/premium-royal-matte-finish" variant="outline-white" size="md">
                  See Royal Maxima
                </Button>
              </div>
            </div>
          </article>
        </div>

        <p className="mt-5 text-center text-[11px] leading-relaxed text-ink-muted">
          Range names follow the supplied JSD price list. Product availability may
          vary — confirm current stock and pricing with the team.
        </p>
      </Container>
    </section>
  );
}
