import {
  ArrowRight,
  Boxes,
  FlaskConical,
  Package,
  BadgeCheck,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";

const steps = [
  {
    icon: FlaskConical,
    title: "Formulation",
    text: "Product formulations and know-how form the starting point, as described in the Plan A support list.",
  },
  {
    icon: Wrench,
    title: "Production",
    text: "Mixing machinery and material preparation turn raw materials into paint batches.",
  },
  {
    icon: Package,
    title: "Packaging",
    text: "Printed buckets and own-brand labels prepare the product for the market.",
  },
  {
    icon: Boxes,
    title: "Business support",
    text: "Training, quality control and go-to-market guidance support the launch.",
  },
];

export function ManufacturingSection() {
  return (
    <section className="ed-section overflow-hidden bg-cream">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div className="reveal-ed relative mx-auto grid w-full max-w-[580px] grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
            <div className="relative row-span-2 aspect-[3/4.15] overflow-hidden rounded-[1.8rem] bg-cloud shadow-editorial">
              <SafeImage
                src={siteImages.manufacturing.machinery.src}
                alt={siteImages.manufacturing.machinery.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 26vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/60 via-transparent to-transparent" aria-hidden="true" />
              <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                JSD mixing machinery
              </span>
            </div>
            <div className="relative aspect-[4/3.3] overflow-hidden rounded-[1.5rem] bg-cloud shadow-soft">
              <SafeImage
                src={siteImages.manufacturing.mixing.src}
                alt={siteImages.manufacturing.mixing.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                Paint mixing
              </span>
            </div>
            <div className="relative aspect-[4/3.3] overflow-hidden rounded-[1.5rem] bg-cloud shadow-soft">
              <SafeImage
                src={siteImages.manufacturing.production.src}
                alt={siteImages.manufacturing.production.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                Production floor
              </span>
            </div>
            <span className="absolute -right-3 -top-5 inline-flex h-16 w-16 -rotate-6 flex-col items-center justify-center rounded-full bg-sun-400 text-center font-display text-[10px] font-extrabold uppercase leading-[1.05] tracking-[0.06em] text-navy shadow-editorial sm:-right-5" aria-hidden="true">
              Inside
              <br />
              JSD
            </span>
          </div>

          <div className="reveal-ed reveal-d1">
            <SectionHeading
              eyebrow="Inside JSD"
              title={
                <>
                  From ideas to paint{" "}
                  <span className="text-cobalt">solutions.</span>
                </>
              }
              description="The JSD production photograph shows mixing machinery in operation. Representative stock images illustrate the wider paint-mixing and factory-floor environment. The manufacturing plan is built to help an entrepreneur take a product idea through formulation, production, packaging and market launch."
            />

            <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-cobalt shadow-soft ring-1 ring-ink/5">
                    <step.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-extrabold tracking-[-0.01em] text-ink">
                      <span className="mr-1.5 text-[10px] font-extrabold text-cobalt/60">
                        0{index + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/business-opportunities/plan-a-paint-manufacturing-unit" variant="primary" size="md">
                Explore the manufacturing plan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/gallery" variant="ghost" size="md">
                See the gallery
              </Button>
            </div>

            <p className="mt-6 flex items-start gap-2 text-[10px] leading-relaxed text-ink-muted">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              The JSD machinery photograph is from company material. The mixing
              and factory-floor images are representative stock photographs and
              do not depict JSD facilities. They illustrate operations and are
              not a guarantee of the scope included in any business plan.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
