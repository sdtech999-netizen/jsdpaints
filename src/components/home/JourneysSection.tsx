import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/Section";
import { siteImages } from "@/data/siteImages";
import { plans } from "@/data/plans";
import { formatINR } from "@/lib/utils";

const homeJourney = {
  eyebrow: "For homes, projects and painters",
  title: "Explore paint products",
  text: "Find the right paint, primer or waterproofing product for walls, ceilings and terraces. Economy and premium ranges, with pack sizes from 1L to 20L.",
  points: [
    "Interior, exterior, ceiling and damp-proof products",
    "Economy and premium options side by side",
    "Pack sizes and listed prices on every product page",
  ],
  cta: { label: "Explore paint products", href: "/products" },
  image: siteImages.categories.interior,
};

const businessJourney = {
  eyebrow: "For entrepreneurs, dealers and shops",
  title: "Start your paint business",
  text: "Choose an own-brand route, from a starter business to a paint manufacturing unit. Every plan is confirmed in a written quotation before you decide.",
  points: [
    `Four plans, with brochure headline investments from ${formatINR(Math.min(...plans.map((plan) => plan.headline)))}`,
    "Own-brand buckets, starter stock and marketing support as described per plan",
    "Dealer and distributor enquiries handled separately",
  ],
  cta: { label: "Explore business opportunities", href: "/business-opportunities" },
  image: siteImages.business.planD,
};

export function JourneysSection() {
  return (
    <section className="section-tight bg-white">
      <Container>
        <SectionHeading
          eyebrow="Choose your journey"
          title={
            <>
              Are you buying paint, or <span className="text-brand-600">building a business?</span>
            </>
          }
          description="Two separate routes, so you get the information that matches your situation."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {[homeJourney, businessJourney].map((journey, index) => (
            <article
              key={journey.title}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-[40%]">
                <SafeImage
                  src={journey.image.src}
                  alt={journey.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">
                  {journey.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink">
                  {journey.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{journey.text}</p>
                <ul className="mt-4 space-y-2">
                  {journey.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2
                        className={index === 0 ? "mt-0.5 h-4 w-4 shrink-0 text-brand-500" : "mt-0.5 h-4 w-4 shrink-0 text-amber-600"}
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Button href={journey.cta.href} variant={index === 0 ? "primary" : "accent"} size="md">
                    {journey.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
