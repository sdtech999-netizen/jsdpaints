import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Pipette,
  Factory,
  Info,
  Laptop,
  MessageCircle,
  Palette,
  Phone,
  Store,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Section";
import { SafeImage } from "@/components/ui/SafeImage";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PlanCard } from "@/components/business/PlanCard";
import { getPlan, plans, planDisclaimer } from "@/data/plans";
import { siteImages } from "@/data/siteImages";
import { site } from "@/data/site";
import { formatINR, whatsappLink } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { ViewContentTracker } from "@/components/analytics/ViewContentTracker";

export function generateStaticParams() {
  return plans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlan(slug);
  if (!plan) return { title: "Business plan not found" };

  return {
    title: `${plan.code} — ${plan.name}`,
    description: plan.summary,
    alternates: { canonical: `/business-opportunities/${plan.slug}` },
    openGraph: {
      title: `${plan.code} — ${plan.name} | JSD Paints`,
      description: plan.summary,
      url: `/business-opportunities/${plan.slug}`,
      images: [{ url: plan.image, alt: plan.imageAlt }],
    },
  };
}

export default async function PlanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const plan = getPlan(slug);
  if (!plan) notFound();

  const otherPlans = plans.filter((item) => item.slug !== plan.slug);
  const enquiryLink = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I am interested in ${plan.code} – ${plan.name} (headline investment ${formatINR(plan.headline)}). Please share the current details and quotation.`,
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: plan.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <section className="border-b border-line bg-gradient-to-b from-cloud to-white">
        <Container className="py-8 sm:py-12">
          <Breadcrumbs
            items={[
              {
                label: "Business Opportunities",
                href: "/business-opportunities",
              },
              { label: `${plan.code} — ${plan.name}` },
            ]}
          />

          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div>
              <span
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink"
                style={{ backgroundColor: plan.accent }}
              >
                {plan.code}
              </span>
              <h1 className="mt-3 max-w-xl text-balance font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
                {plan.name}
              </h1>
              <p className="mt-2 max-w-xl text-pretty text-base leading-relaxed text-ink-soft">
                {plan.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-end gap-4 rounded-2xl border border-line bg-white p-4 shadow-soft">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    Brochure headline investment
                  </p>
                  <p className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
                    {formatINR(plan.headline)}{" "}
                    <span className="text-sm font-semibold text-ink-muted">only*</span>
                  </p>
                </div>
                <p className="text-[11px] leading-relaxed text-ink-muted">
                  *Indicative headline figure. Final scope and cost are confirmed
                  only in a written quotation.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Button href="#enquire" variant="primary" size="lg">
                  Enquire about this plan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <a
                  href={enquiryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp the team
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-line bg-cloud shadow-card">
              <SafeImage
                src={plan.image}
                alt={plan.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 42vw"
                className="object-cover"
                style={{ objectPosition: plan.imagePosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur">
                {plan.code} · Own-brand route
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0 space-y-6">
              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display text-xl font-bold text-ink">
                  About this plan
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {plan.description}
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[#F9FBFD] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                      Plan code
                    </p>
                    <p className="mt-1 text-sm font-bold text-ink">{plan.code}</p>
                  </div>
                  <div className="rounded-2xl bg-[#F9FBFD] p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                      Headline investment
                    </p>
                    <p className="mt-1 text-sm font-bold text-ink">
                      {formatINR(plan.headline)}*
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                    <CheckCircle2 className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    What the plan includes
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {plan.included.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                    <Users className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    Support provided
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {plan.support.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {plan.breakdown ? (
                <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-ink">
                      Brochure investment breakdown
                    </h2>
                    <span className="rounded-full bg-sun-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      Indicative
                    </span>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-line text-left text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                          <th scope="col" className="py-2.5 pr-4">Particulars</th>
                          <th scope="col" className="py-2.5 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plan.breakdown.map((item) => (
                          <tr key={item.label} className="border-b border-line/70">
                            <td className="py-3 pr-4 text-ink-soft">{item.label}</td>
                            <td className="py-3 text-right font-semibold text-ink">
                              {formatINR(item.amount)}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-[#F9FBFD]">
                          <td className="py-3 pr-4 font-bold text-ink">
                            Breakdown total
                          </td>
                          <td className="py-3 text-right font-extrabold text-ink">
                            {formatINR(plan.breakdownTotal ?? 0)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-sun-200 bg-sun-50/60 p-3 text-[11px] leading-relaxed text-ink-soft">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    The brochure headline is {formatINR(plan.headline)}, but the
                    itemised breakdown totals{" "}
                    {formatINR(plan.breakdownTotal ?? 0)}. Both figures are shown
                    as printed. Confirm the final scope and cost in writing before
                    making any payment.
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-b-own-brand-paint-shop" ? (
                <div className="rounded-3xl border border-line bg-gradient-to-br from-[#FFF9EC] to-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <Palette className="h-5 w-5 text-amber-600" aria-hidden="true" />
                    The colour tinting setup
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Plan B is built around a customer-facing shop with in-store
                    colour tinting. The brochure lists the following setup items.
                    Exact machine model, capacity and installation requirements are
                    confirmed in the quotation.
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {[
                      { icon: Laptop, label: "Tinting machine with laptop & UPS" },
                      { icon: Pipette, label: "Colorants – 15 colours, 3 each" },
                      { icon: BookOpen, label: "Colour book" },
                      { icon: Store, label: "Own-brand filled buckets" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-white px-3 py-2.5 text-sm text-ink-soft"
                      >
                        <item.icon className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-a-paint-manufacturing-unit" ? (
                <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <Factory className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    Manufacturing at a glance
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    The production environment shown here is illustrative. Plan A
                    is presented as a turnkey route covering technology, machinery
                    guidance, formulations, training and quality-control
                    assistance. Site readiness, utilities and statutory approvals
                    must be confirmed separately.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <SafeImage
                        src={siteImages.business.planADetailOne.src}
                        alt={siteImages.business.planADetailOne.alt}
                        fill
                        sizes="(max-width: 640px) 45vw, 220px"
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <SafeImage
                        src={siteImages.business.planADetailTwo.src}
                        alt={siteImages.business.planADetailTwo.alt}
                        fill
                        sizes="(max-width: 640px) 45vw, 220px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-ink-muted">
                    These are representative stock photographs of industrial
                    production environments. They do not depict JSD facilities or
                    define the equipment included in a specific quotation.
                  </p>
                </div>
              ) : null}

              {plan.slug === "plan-c-paint-trading-business" ? (
                <div className="rounded-3xl border border-line bg-gradient-to-br from-[#EAF4FB] to-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <Store className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    Trading and ready-stock supply
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Plan C is for businesses that want to trade rather than
                    manufacture. Own-brand buckets and ready-stock supply let you
                    serve customers and dealers without running a production line.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {["Own brand", "Ready stock", "Dealer network"].map((label) => (
                      <div
                        key={label}
                        className="rounded-xl border border-line bg-white px-3 py-3 text-center text-xs font-semibold text-ink-soft"
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-d-paint-starter-business" ? (
                <div className="rounded-3xl border border-line bg-gradient-to-br from-[#EEF5F0] to-white p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                    A smaller first step
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Plan D is designed for a new entrant or an existing shop testing
                    own-brand paint. It keeps the initial scope smaller and gives
                    you a defined route to move to Plan C or B as demand grows.
                  </p>
                </div>
              ) : null}

              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display text-xl font-bold text-ink">
                  Setup process
                </h2>
                <div className="mt-4 space-y-4">
                  {plan.setup.map((step) => (
                    <div key={step.title} className="flex gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-extrabold text-white">
                        {step.title.split(".")[0]}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-ink">
                          {step.title.replace(/^\d+\.\s*/, "")}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-6">
              <div className="rounded-3xl border border-line bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display text-lg font-bold text-ink">
                  Who this plan suits
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {plan.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded-xl bg-[#F9FBFD] p-3.5 text-[11px] leading-relaxed text-ink-muted">
                  Suitability depends on your location, capital and experience.
                  Discuss your situation with the team before committing.
                </div>
              </div>

              <div className="rounded-3xl border border-sun-200 bg-sun-50/60 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-amber-800">
                  <Info className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">
                    Before you commit
                  </h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-soft">
                  <li>Ask for the final scope in writing.</li>
                  <li>Confirm every item included and excluded.</li>
                  <li>Check current prices, taxes and freight.</li>
                  <li>Confirm timelines and support responsibilities.</li>
                  <li>Do not rely on guaranteed profit or payback claims.</li>
                </ul>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  Prefer to talk?
                </p>
                <div className="mt-3 space-y-2">
                  <a
                    href={`tel:${site.phones[2].tel}`}
                    className="flex items-center gap-2.5 text-sm font-semibold text-ink hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    {site.phones[2].display}
                    <span className="text-[11px] font-normal text-ink-muted">
                      · business plans
                    </span>
                  </a>
                  <a
                    href={`tel:${site.phones[0].tel}`}
                    className="flex items-center gap-2.5 text-sm font-semibold text-ink hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    {site.phones[0].display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[#F7FAFD]" id="enquire">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading
              eyebrow="Plan enquiry"
              title="Ask for the current details."
              description="Submit your details to start a discussion about this plan. The team will respond with current scope, pricing and the next step."
            />
            <div className="mt-6 rounded-2xl border border-line bg-white p-4 text-[11px] leading-relaxed text-ink-muted">
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                {planDisclaimer}
              </p>
            </div>
          </div>
          <EnquiryForm
            variant="business"
            defaultPlanSlug={plan.slug}
            title={`Enquire about ${plan.code}`}
            description="The plan is pre-selected for this enquiry. You can change it before submitting."
          />
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <SectionHeading
            eyebrow="Questions"
            title={`${plan.code} FAQ`}
            description="Specific questions about this plan. For anything commercial, ask for a written answer from the team."
          />
          <div className="mt-6 max-w-3xl">
            <FaqAccordion items={plan.faqs} />
          </div>
        </Container>
      </section>

      <section className="section-tight bg-cloud">
        <Container>
          <SectionHeading
            eyebrow="Other routes"
            title="Compare the other plans"
            description="A different plan may fit your market, space or investment capacity better."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {otherPlans.map((item) => (
              <PlanCard key={item.slug} plan={item} />
            ))}
          </div>
        </Container>
      </section>

      <JsonLd data={faqSchema} />
      <ViewContentTracker contentType="business_plan" contentId={plan.slug} contentName={`${plan.code} ${plan.name}`} />
    </>
  );
}
