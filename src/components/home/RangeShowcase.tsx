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
    <section className="ed-section relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-50" />
      <div aria-hidden="true" className="ed-dab -right-24 top-10 h-96 w-96 bg-ocean/35 blur-3xl" />
      <div aria-hidden="true" className="ed-dab -bottom-28 left-0 h-80 w-80 bg-sun-400/20 blur-3xl" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Two ranges, one standard"
          tone="light"
          align="center"
          className="mx-auto max-w-3xl"
          title={
            <>
              Choose the range that fits the{" "}
              <span className="text-sun-400">customer and the budget.</span>
            </>
          }
          description="JSD keeps the range simple. Economy products serve value-focused customers; premium products give customers a different finish and product option."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Economy */}
          <article className="reveal-ed group flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#fbf5e9] text-ink shadow-editorial">
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/8]">
              <SafeImage
                src={siteImages.ranges.economy.src}
                alt={siteImages.ranges.economy.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102536]/55 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-sun-400 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Economy range
              </span>
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                <p className="font-display text-[1.9rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[2.25rem]">
                  Value without
                  <br />
                  the guesswork.
                </p>
                <span className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur sm:inline-flex">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
                Affordable paint solutions for customers looking for value.
                The economy range covers the essentials — primers, interior
                and exterior paints, damp proof options and finishes.
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {economyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#b27a18]" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <Button href="/products?range=economy" variant="primary" size="md">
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
          <article className="reveal-ed reveal-d1 group flex h-full flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#0e5a96] via-[#0c4877] to-[#0b3c64] text-white shadow-editorial">
            <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[16/8]">
              <SafeImage
                src={siteImages.ranges.premium.src}
                alt={siteImages.ranges.premium.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/75 via-[#071c2f]/10 to-transparent" aria-hidden="true" />
              <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/14 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white ring-1 ring-white/20 backdrop-blur">
                <Crown className="h-3.5 w-3.5 text-sun-300" aria-hidden="true" />
                Premium range
              </span>
              <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                <p className="font-display text-[1.9rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[2.25rem]">
                  A different finish.
                  <br />
                  A different feel.
                </p>
                <span className="hidden h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur sm:inline-flex">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">
                Premium product options for customers looking for a
                different finish and product range, including Royal Matte and
                Royal Glossy finishes.
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {premiumPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[13px] leading-relaxed text-white/82">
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

        <p className="mt-6 text-center text-[11px] leading-relaxed text-white/45">
          Range names follow the supplied JSD price list. Product availability may
          vary — confirm current stock and pricing with the team.
        </p>
      </Container>
    </section>
  );
}
