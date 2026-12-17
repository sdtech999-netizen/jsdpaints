import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";
import { plans } from "@/data/plans";
import { formatINR } from "@/lib/utils";

const homeJourney = {
  index: "01",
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
  index: "02",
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
    <section className="ed-section-tight bg-paper">
      <Container>
        <SectionHeading
          eyebrow="Choose your journey"
          title={
            <>
              Are you buying paint, or{" "}
              <span className="text-cobalt">building a business?</span>
            </>
          }
          description="Two separate routes, so you get the information that matches your situation."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {[homeJourney, businessJourney].map((journey) => (
            <article
              key={journey.title}
              className="reveal-ed group relative flex min-h-[510px] flex-col justify-end overflow-hidden rounded-[2rem] bg-navy p-6 text-white shadow-editorial sm:p-8"
            >
              <SafeImage
                src={journey.image.src}
                alt={journey.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06192b] via-[#071c2f]/72 to-[#071c2f]/15"
              />
              <span
                aria-hidden="true"
                className="absolute right-6 top-2 font-display text-[6.5rem] font-extrabold leading-none tracking-[-0.08em] text-white/20 sm:right-8 sm:text-[8rem]"
              >
                {journey.index}
              </span>

              <div className="relative">
                <p className="ed-eyebrow text-[10px] text-sun-300">{journey.eyebrow}</p>
                <h3 className="mt-3 font-display text-[2rem] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[2.55rem]">
                  {journey.title}
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-[0.95rem]">
                  {journey.text}
                </p>
                <ul className="mt-5 space-y-2">
                  {journey.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[13px] leading-relaxed text-white/82">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Button href={journey.cta.href} variant="accent" size="md">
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
