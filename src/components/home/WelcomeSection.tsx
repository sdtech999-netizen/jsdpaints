import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Handshake,
  Palette,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";
import { siteImages } from "@/data/siteImages";

const features = [
  {
    icon: Palette,
    title: "Decorative paint range",
    text: "Interior, exterior, primers, damp proof, ceiling, base and speciality categories.",
  },
  {
    icon: BadgeCheck,
    title: "Economy & premium",
    text: "Two clearly separated product ranges for different customer requirements.",
  },
  {
    icon: Handshake,
    title: "Business support",
    text: "Dealer, distribution, own-brand and manufacturing plan guidance.",
  },
  {
    icon: Users,
    title: "Customer-first enquiries",
    text: "A simple route to ask about products, pricing and availability.",
  },
];

export function WelcomeSection() {
  return (
    <section className="ed-section overflow-hidden bg-paper">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <div className="reveal-ed relative mx-auto w-full max-w-[540px] lg:max-w-none">
          <div className="ed-parallax relative aspect-[4/5] overflow-hidden rounded-[2.2rem] border border-ink/8 bg-cloud shadow-editorial" data-parallax="0.035">
            <SafeImage
              src={siteImages.welcome.main.src}
              alt={siteImages.welcome.main.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/35 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink backdrop-blur">
              <Palette className="h-3.5 w-3.5 text-cobalt" aria-hidden="true" />
              Professional application
            </span>
          </div>

          <div className="absolute -bottom-7 -right-2 w-[46%] max-w-[230px] overflow-hidden rounded-[1.5rem] border-[5px] border-paper bg-white shadow-editorial sm:-right-6">
            <div className="relative aspect-[4/3.4]">
              <SafeImage
                src={siteImages.welcome.overlay.src}
                alt={siteImages.welcome.overlay.alt}
                fill
                sizes="230px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute -left-3 top-6 rounded-2xl border border-ink/8 bg-sun-400 px-4 py-3 text-navy shadow-editorial sm:-left-5">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-navy/70">
              Established
            </p>
            <p className="mt-0.5 font-display text-[1.55rem] font-extrabold leading-none tracking-[-0.04em]">
              2013
            </p>
            <p className="mt-1 text-[9px] font-semibold text-navy/70">
              Chennai, Tamil Nadu
            </p>
          </div>

          <div className="absolute -right-1 top-1/2 hidden -translate-y-1/2 flex-col gap-2 rounded-full border border-ink/8 bg-paper p-2 shadow-soft sm:flex">
            {["#1673B9", "#F6B943", "#E2725B", "#2E8B8B", "#7B4E8C"].map((color) => (
              <span
                key={color}
                className="h-4 w-4 rounded-full ring-2 ring-white"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <div className="reveal-ed reveal-d1">
          <SectionHeading
            eyebrow="Welcome to JSD Paints"
            title={
              <>
                A paint brand built around{" "}
                <span className="text-cobalt">colour, capability</span> and
                business support.
              </>
            }
            description="JSD Paints is the decorative paint brand of Jaskan SD Technologies India Pvt Ltd. We offer paint products across economy and premium ranges, along with clear routes for dealers, distributors and own-brand entrepreneurs."
          />

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
            <p>
              Jaskan SD Technologies was originally established as SD
              Technologies in Chennai in 2013 and formally incorporated under its
              current name in October 2020. The company&apos;s broader portfolio
              includes industrial inks, coding printers and chemicals, with
              decorative paints forming a growing customer-facing category.
            </p>
            <p>
              For customers, the focus is straightforward: a readable product
              range, pack sizes that suit real projects, and a team that can
              answer product and availability questions. For entrepreneurs, the
              focus is on transparent plan information, documented scope and a
              written quotation.
            </p>
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream text-cobalt">
                  <feature.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[13px] font-extrabold tracking-[-0.01em] text-ink">
                    {feature.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    {feature.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/about" variant="primary" size="md">
              About JSD Paints
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-cobalt hover:underline"
            >
              Talk to our team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
