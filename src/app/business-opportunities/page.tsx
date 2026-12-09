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
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { PlanCard } from "@/components/business/PlanCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { plans, planDisclaimer } from "@/data/plans";
import { site } from "@/data/site";
import { formatINR, whatsappLink } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";

const audiences = [
  {
    icon: UserRound,
    title: "Entrepreneurs",
    text: "Starting a paint business from scratch and want a clear, low-risk first step.",
    plan: "plan-d-paint-starter-business",
    planLabel: "Plan D · Starter Business",
  },
  {
    icon: Handshake,
    title: "Paint dealers",
    text: "Already trading paint and want own-brand buckets with ready-stock supply.",
    plan: "plan-c-paint-trading-business",
    planLabel: "Plan C · Trading Business",
  },
  {
    icon: Truck,
    title: "Distributors",
    text: "Supply a local network of shops and contractors and need terms and territory discussed.",
    plan: "plan-c-paint-trading-business",
    planLabel: "Plan C · Trading Business",
  },
  {
    icon: Store,
    title: "Retailers",
    text: "Run a hardware or general store and want to add an own-brand paint counter.",
    plan: "plan-d-paint-starter-business",
    planLabel: "Plan D · Starter Business",
  },
  {
    icon: Building2,
    title: "Existing paint shop owners",
    text: "Want to upgrade to an own-brand shop with in-store colour tinting.",
    plan: "plan-b-own-brand-paint-shop",
    planLabel: "Plan B · Own Brand Paint Shop",
  },
] as const;

export const metadata: Metadata = {
  title: "Business Opportunities — Paint Trading, Shop & Manufacturing",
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
  {
    label: "Own-brand buckets",
    values: ["Yes", "Yes", "Yes", "Yes"],
  },
  {
    label: "Ready-stock supply",
    values: ["Starter stock", "Yes", "Yes", "Produced in-house"],
  },
  {
    label: "Colour tinting setup",
    values: ["—", "—", "Yes", "—"],
  },
  {
    label: "Manufacturing unit",
    values: ["—", "—", "—", "Yes"],
  },
  {
    label: "Digital marketing support",
    values: ["1 month", "1 month", "1 month", "Business setup support"],
  },
  {
    label: "Typical starting point",
    values: ["New entrant", "Trader / distributor", "Retail shop", "Manufacturer"],
  },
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
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-sun-200/30 blur-3xl" />
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Business Opportunities" }]} />
          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                Business opportunities
              </span>
              <h1 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Build your own paint business.
              </h1>
              <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
                Four routes, one starting conversation. Compare a starter model,
                trading, a retail shop and a full manufacturing unit — then request
                a written quotation for the plan that fits.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <Store className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  Own-brand routes
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <Factory className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  Manufacturing support
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink-soft">
                  <TrendingUp className="h-4 w-4 text-brand-600" aria-hidden="true" />
                  From {formatINR(99000)}
                </span>
              </div>
              <div className="mt-7 flex flex-col gap-2 sm:flex-row">
                <Button href="#enquire" variant="primary" size="lg">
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
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 text-base font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-sun-200 bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2 text-amber-700">
                <Info className="h-4 w-4" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-wider">
                  Investment transparency
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Headline prices are printed brochure figures and are indicative
                only. Some brochure totals differ from the headline. No profit,
                ROI or payback is guaranteed. Final scope and cost are confirmed
                only in a written quotation.
              </p>
              <Link
                href="#disclaimer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
              >
                Read the full note
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white" aria-labelledby="audiences-heading">
        <Container>
          <SectionHeading
            eyebrow="Who it is for"
            title={
              <>
                <span id="audiences-heading">Choose the route that fits how you</span>{" "}
                <span className="text-brand-600">want to sell.</span>
              </>
            }
            description="Five typical starting points. Each one points to the plan most often considered for it. Suitability is confirmed in the discussion."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((audience) => (
              <li key={audience.title} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <audience.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-ink">{audience.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-soft">{audience.text}</p>
                <Link
                  href={`/business-opportunities/${audience.plan}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
                >
                  {audience.planLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <SectionHeading
            eyebrow="The four plans"
            title={
              <>
                Start where your business{" "}
                <span className="text-brand-600">actually is.</span>
              </>
            }
            description="Each plan is a different model, not a bigger version of the same thing. Read the scope before comparing the headline figure."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <PlanCard key={plan.slug} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-tight bg-cloud">
        <Container>
          <SectionHeading
            eyebrow="Side by side"
            title="Compare the plan models"
            description="A simple view of what each route is designed for. Inclusions and equipment are confirmed in the written quotation."
          />
          <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-[#F9FBFD] text-left">
                  <th scope="col" className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.slug} scope="col" className="px-4 py-4">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-600">
                        {plan.code}
                      </span>
                      <span className="block text-sm font-bold text-ink">{plan.shortName}</span>
                      <span className="mt-0.5 block text-xs font-semibold text-ink-soft">
                        {formatINR(plan.headline)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-b border-line/70 last:border-0">
                    <th scope="row" className="px-5 py-3.5 text-left text-xs font-semibold text-ink-soft">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className="px-4 py-3.5 text-sm text-ink">
                        {value === "Yes" ? (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Included
                          </span>
                        ) : (
                          <span className={value === "—" ? "text-ink-muted" : "text-ink-soft"}>
                            {value}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-ink-muted">
            “Included” reflects the scope described in the current JSD brochure and
            plan pages. Equipment models, quantities and stock are confirmed in
            the quotation. Plan A&apos;s brochure breakdown totals ₹11,59,377 while
            the headline is ₹10,99,000 — both figures are shown transparently.
          </p>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading
                eyebrow="How the conversation works"
                title="A clear path from enquiry to quotation."
                description="No instant purchase and no guaranteed outcome. The process is designed to give you the information you need to make a commercial decision."
              />
              <div className="mt-6 space-y-4">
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
                  <div key={step.title} className="flex gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-extrabold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{step.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <EnquiryForm
              variant="business"
              title="Request a business plan discussion"
              description="Share a few details and the team will respond with current plan information and a written quotation."
            />
          </div>
        </Container>
      </section>

      <section className="section-tight bg-cloud" id="dealers">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <SectionHeading
              eyebrow="Dealers & distributors"
              title={
                <>
                  Supply paint to your <span className="text-brand-600">network.</span>
                </>
              }
              description="Already selling paint or supplying shops and contractors? Tell us about your business and the volume you handle. We will discuss dealer and distribution terms, territory and the products you want to stock."
            />
            <ul className="mt-6 space-y-2.5 text-sm text-ink-soft">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                Economy and premium ranges, with pack sizes from 1L to 20L
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                Own-brand options are available under Plan C and Plan B
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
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

      <section className="section-tight bg-[#F7FAFD]">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Questions before you commit"
              title="Business plan FAQ"
              description="Straight answers to the questions we expect before a commercial decision."
            />
            <div className="mt-6 rounded-2xl border border-sun-200 bg-white p-4">
              <p className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-soft">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                JSD does not guarantee profit, return on investment or payback.
                Any figures or timelines in brochure material are indicative and
                must be confirmed in writing.
              </p>
            </div>
          </div>
          <FaqAccordion items={generalFaqs} />
        </Container>
      </section>

      <section className="section-tight bg-white" id="disclaimer">
        <Container>
          <div className="rounded-3xl border border-line bg-cloud p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-brand-600" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-ink">
                Investment and pricing disclaimer
              </h2>
            </div>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-soft">
              {planDisclaimer}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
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
