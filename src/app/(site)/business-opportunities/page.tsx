import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  Factory,
  Handshake,
  Info,
  MessageCircle,
  Store,
  Truck,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PlanCard } from "@/components/business/PlanCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { plans, planDisclaimer } from "@/data/plans";
import { site } from "@/data/site";
import { siteImages } from "@/data/siteImages";
import { formatINR, whatsappLink } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";

const audiences = [
  {
    icon: UserRound,
    title: "Entrepreneurs",
    text: "Starting a paint business from scratch and want a clear, low-risk first step.",
    plan: "plan-d-paint-starter-business",
    planLabel: "Plan D — Starter Business",
    color: "#2E8B8B",
  },
  {
    icon: Handshake,
    title: "Paint dealers",
    text: "Already trading paint and want own-brand buckets with ready-stock supply.",
    plan: "plan-c-paint-trading-business",
    planLabel: "Plan C — Trading Business",
    color: "#0E5A96",
  },
  {
    icon: Truck,
    title: "Distributors",
    text: "Supply a local network of shops and contractors and need terms and territory discussed.",
    plan: "plan-c-paint-trading-business",
    planLabel: "Plan C — Trading Business",
    color: "#E2725B",
  },
  {
    icon: Store,
    title: "Retailers",
    text: "Run a hardware or general store and want to add an own-brand paint counter.",
    plan: "plan-d-paint-starter-business",
    planLabel: "Plan D — Starter Business",
    color: "#7B4E8C",
  },
  {
    icon: Building2,
    title: "Existing paint shop owners",
    text: "Want to upgrade to an own-brand shop with in-store colour tinting.",
    plan: "plan-b-own-brand-paint-shop",
    planLabel: "Plan B — Own Brand Paint Shop",
    color: "#B27A18",
  },
] as const;

export const metadata: Metadata = {
  title: "Business Opportunities – Paint Trading, Shop & Manufacturing",
  description:
    "Explore four JSD Paints business opportunities: paint starter business, paint trading, own-brand paint shop and a paint manufacturing unit. Compare headline investment, inclusions and support, then request a written quotation.",
  alternates: { canonical: "/business-opportunities" },
  openGraph: {
    title: "JSD Paints business opportunities",
    description:
      "Compare four own-brand paint business plans from JSD Paints, from a starter model to a manufacturing unit.",
    url: "/business-opportunities",
  },
};

const comparisonRows = [
  { label: "Own-brand buckets", values: ["Yes", "Yes", "Yes", "Yes"] },
  { label: "Ready-stock supply", values: ["Starter stock", "Yes", "Yes", "Produced in-house"] },
  { label: "Colour tinting setup", values: ["—", "—", "Yes", "—"] },
  { label: "Manufacturing unit", values: ["—", "—", "—", "Yes"] },
  { label: "Digital marketing support", values: ["1 month", "1 month", "1 month", "Business setup support"] },
  { label: "Typical starting point", values: ["New entrant", "Trader / distributor", "Retail shop", "Manufacturer"] },
];

const generalFaqs = [
  {
    question: "How do I choose between the four plans?",
    answer:
      "Start with how you want to sell. Plan D is the smallest starter route, Plan C is trading and distribution, Plan B is a retail shop with colour tinting, and Plan A is full manufacturing. Your investment capacity, space and experience determine which plan is realistic.",
  },
  {
    question: "Are the investment figures final?",
    answer:
      "No. The figures shown are headline prices printed in the current JSD brochure and are indicative only. Final scope and cost are confirmed in a written quotation. Some brochure totals differ from the headline figure.",
  },
  {
    question: "Do you guarantee profit or a payback period?",
    answer:
      "No. JSD does not guarantee profit, return on investment or a payback period. Business outcomes depend on market conditions, location, operating costs and how the business is run.",
  },
  {
    question: "Can I visit the JSD facility before deciding?",
    answer:
      "Ask the team about a visit or a detailed discussion. Any visit, demonstration or site assessment should be arranged directly with JSD and confirmed in writing.",
  },
  {
    question: "What happens after I submit an enquiry?",
    answer:
      "The form saves your enquiry and shows a reference number once it is confirmed. The JSD team then contacts you on the number you provided to discuss the plan, confirm current scope and share next steps. Nothing is purchased through this website.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: generalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function BusinessOpportunitiesPage() {
  return (
    <>
      <section className="ed-hero ed-hero--cobalt overflow-hidden">
        <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="ed-dab -left-24 top-16 h-80 w-80 bg-sun-400/20 blur-2xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Business Opportunities" }]} tone="light" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/85">
                Business opportunities
              </span>
              <h1 className="ed-title mt-5 text-white">
                Build your own{" "}
                <span className="text-sun-400">paint business.</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-white/78 sm:text-[1.02rem]">
                Four routes, one starting conversation. Compare a starter model,
                trading, a retail shop and a full manufacturing unit — then request
                a written quotation for the plan that fits.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="ed-hero__chip">
                  <Store className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  Own-brand routes
                </span>
                <span className="ed-hero__chip">
                  <Factory className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  Manufacturing support
                </span>
                <span className="ed-hero__chip">
                  <TrendingUp className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  From {formatINR(99000)}
                </span>
              </div>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Button href="#enquire" variant="accent" size="lg">
                  Request a plan discussion
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <a
                  href={whatsappLink(
                    site.whatsapp.number,
                    "Hello JSD Paints, I am interested in the paint business opportunities. Please share the current details.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn ed-btn--outline-white ed-btn--lg"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 mx-auto w-full max-w-[520px] lg:max-w-none">
              <div className="ed-hero__collage">
                <div className="ed-hero__shot ed-hero__shot--main">
                  <SafeImage
                    src={siteImages.business.planA.src}
                    alt={siteImages.business.planA.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 44vw"
                    className="object-cover"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/92 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                    Plan A · Paint Manufacturing Unit
                  </span>
                </div>
                <div className="ed-hero__shot ed-hero__shot--small">
                  <SafeImage
                    src={siteImages.business.planB.src}
                    alt={siteImages.business.planB.alt}
                    fill
                    sizes="(max-width: 1024px) 34vw, 16vw"
                    className="object-cover"
                    style={{ objectPosition: siteImages.business.planB.objectPosition }}
                  />
                </div>
                <div className="ed-hero__note">
                  <div className="flex items-center gap-2 text-[#a36a12]">
                    <Info className="h-4 w-4" aria-hidden="true" />
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]">
                      Investment transparency
                    </p>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
                    Headline prices are printed brochure figures and are indicative
                    only. Some brochure totals differ from the headline. No profit,
                    ROI or payback is guaranteed. Final scope and cost are confirmed
                    only in a written quotation.
                  </p>
                  <Link
                    href="#disclaimer"
                    className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-extrabold text-cobalt hover:underline"
                  >
                    Read the full note
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper" aria-labelledby="audiences-heading">
        <Container>
          <SectionHeading
            eyebrow="Who it is for"
            title={
              <>
                <span id="audiences-heading">Choose the route that fits how you</span>{" "}
                <span className="text-cobalt">want to sell.</span>
              </>
            }
            description="Five typical starting points. Each one points to the plan most often considered for it. Suitability is confirmed in the discussion."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {audiences.map((audience) => (
              <li
                key={audience.title}
                className="reveal-ed flex flex-col rounded-[1.5rem] border border-ink/8 bg-white p-5 shadow-soft"
              >
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: `${audience.color}16`, color: audience.color }}
                >
                  <audience.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">{audience.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-soft">{audience.text}</p>
                <Link
                  href={`/business-opportunities/${audience.plan}`}
                  className="mt-4 inline-flex items-center gap-1 text-[10px] font-extrabold text-cobalt hover:underline"
                >
                  {audience.planLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="ed-section bg-white">
        <Container>
          <SectionHeading
            eyebrow="The four plans"
            title={
              <>
                Start where your business{" "}
                <span className="text-cobalt">actually is.</span>
              </>
            }
            description="Each plan is a different model, not a bigger version of the same thing. Read the scope before comparing the headline figure."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <PlanCard key={plan.slug} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <section className="ed-section-tight bg-cream">
        <Container>
          <SectionHeading
            eyebrow="Side by side"
            title={
              <>
                Compare the <span className="text-cobalt">plan models.</span>
              </>
            }
            description="A simple view of what each route is designed for. Inclusions and equipment are confirmed in the written quotation."
          />
          <div className="ed-table-wrap mt-9 shadow-soft">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-ink/10 bg-paper text-left">
                  <th scope="col" className="px-5 py-4 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-muted">
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.slug} scope="col" className="px-4 py-4">
                      <span className="block text-[9px] font-extrabold uppercase tracking-[0.14em] text-cobalt">{plan.code}</span>
                      <span className="mt-0.5 block text-sm font-extrabold text-ink">{plan.shortName}</span>
                      <span className="mt-0.5 block text-xs font-semibold text-ink-soft">{formatINR(plan.headline)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-ink/8 last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left text-xs font-bold text-ink-soft">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className="px-4 py-3.5 text-sm text-ink">
                        {value === "Yes" ? (
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#1f6969]">
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Included
                          </span>
                        ) : (
                          <span className={value === "—" ? "text-ink-muted" : "text-ink-soft"}>{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
            &ldquo;Included&rdquo; reflects the scope described in the current JSD brochure and
            plan pages. Equipment models, quantities and stock are confirmed in
            the quotation. Plan A&apos;s brochure breakdown totals ₹11,59,377 while
            the headline is ₹10,99,000 — both figures are shown transparently.
          </p>
        </Container>
      </section>

      <section className="ed-section bg-paper">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="How the conversation works"
                title={
                  <>
                    A clear path from enquiry to{" "}
                    <span className="text-cobalt">quotation.</span>
                  </>
                }
                description="No instant purchase and no guaranteed outcome. The process is designed to give you the information you need to make a commercial decision."
              />
              <div className="mt-7 space-y-5">
                {[
                  {
                    title: "Share your requirement",
                    text: "Tell us your city, current business, investment range and the plan you are considering.",
                  },
                  {
                    title: "Plan discussion",
                    text: "The team explains what the plan includes, what is excluded and what needs to be confirmed.",
                  },
                  {
                    title: "Written quotation",
                    text: "Scope, equipment, stock, branding and current prices are put into a written quotation.",
                  },
                  {
                    title: "Your decision",
                    text: "Review the quotation with your own advisers before committing. Nothing is purchased through this website.",
                  },
                ].map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cobalt font-display text-[11px] font-extrabold text-white">
                      0{index + 1}
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-extrabold tracking-[-0.01em] text-ink">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div id="enquire" className="scroll-mt-28">
              <EnquiryForm
                variant="business"
                title="Request a business plan discussion"
                description="Share a few details and the team will respond with current plan information and a written quotation."
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="ed-hero ed-hero--dark ed-section scroll-mt-24" id="dealers">
        <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-35" />
        <div aria-hidden="true" className="ed-dab -left-16 bottom-0 h-72 w-72 bg-sun-400/20 blur-3xl" />
        <Container className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Dealers & distributors"
              tone="light"
              title={
                <>
                  Supply paint to your <span className="text-sun-400">network.</span>
                </>
              }
              description="Already selling paint or supplying shops and contractors? Tell us about your business and the volume you handle. We will discuss dealer and distribution terms, territory and the products you want to stock."
            />
            <ul className="mt-7 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                Economy and premium ranges, with pack sizes from 1L to 20L
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                Own-brand options are available under Plan C and Plan B
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sun-300" aria-hidden="true" />
                Terms, GST, freight and minimum order quantities are confirmed in writing
              </li>
            </ul>
          </div>
          <EnquiryForm
            variant="dealer"
            title="Dealer & distributor enquiry"
            description="Share your business details. The team will respond with dealer terms and a written quotation."
          />
        </Container>
      </section>

      <section className="ed-section bg-cream">
        <Container className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Questions before you commit"
              title={
                <>
                  Business <span className="text-cobalt">plan FAQ.</span>
                </>
              }
              description="Straight answers to the questions we expect before a commercial decision."
            />
            <div className="mt-7 rounded-2xl border border-sun-300/60 bg-sun-50/70 p-4">
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-soft">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#a36a12]" aria-hidden="true" />
                JSD does not guarantee profit, return on investment or payback.
                Any figures or timelines in brochure material are indicative and
                must be confirmed in writing.
              </p>
            </div>
          </div>
          <FaqAccordion items={generalFaqs} />
        </Container>
      </section>

      <section className="ed-section-tight bg-white" id="disclaimer">
        <Container>
          <div className="ed-panel ed-panel--cream">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-cobalt shadow-soft">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="ed-eyebrow text-[10px] text-cobalt">Please read</span>
                <h2 className="mt-1 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">
                  Investment and pricing disclaimer
                </h2>
              </div>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-ink-soft">{planDisclaimer}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary" size="md">
                Talk to the JSD team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href={`tel:${site.phones[0].tel}`} variant="secondary" size="md">
                Call {site.phones[0].display}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd data={faqSchema} />
    </>
  );
}
