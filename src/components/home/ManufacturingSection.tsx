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
    <section className="section overflow-hidden bg-white">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-line bg-cloud shadow-card">
              <SafeImage
                src={siteImages.manufacturing.machinery.src}
                alt={siteImages.manufacturing.machinery.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 26vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                Mixing machinery
              </span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-cloud shadow-sm">
              <SafeImage
                src={siteImages.manufacturing.mixing.src}
                alt={siteImages.manufacturing.mixing.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                Paint mixing
              </span>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-[#FBF7EF] shadow-sm">
              <SafeImage
                src={siteImages.manufacturing.production.src}
                alt={siteImages.manufacturing.production.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                Production floor
              </span>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Inside JSD"
              title={
                <>
                  From ideas to paint{" "}
                  <span className="text-brand-600">solutions.</span>
                </>
              }
              description="The JSD production photograph shows mixing machinery in operation. Representative stock images illustrate the wider paint-mixing and factory-floor environment. The manufacturing plan is built to help an entrepreneur take a product idea through formulation, production, packaging and market launch."
            />

            <div className="mt-7 space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <step.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink">
                      <span className="mr-1.5 text-xs font-extrabold text-brand-400">
                        0{index + 1}
                      </span>
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/business-opportunities/plan-a-paint-manufacturing-unit" variant="primary" size="md">
                Explore the manufacturing plan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/gallery" variant="ghost" size="md">
                See the gallery
              </Button>
            </div>

            <p className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted">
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
