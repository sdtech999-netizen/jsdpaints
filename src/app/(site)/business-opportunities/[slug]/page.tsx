import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Factory,
  Info,
  Laptop,
  MessageCircle,
  Palette,
  Phone,
  Pipette,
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

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plan = getPlan(slug);
  if (!plan) return { title: "Business plan not found" };

  return {
    title: `${plan.code} – ${plan.name}`,
    description: plan.summary,
    alternates: { canonical: `/business-opportunities/${plan.slug}` },
    openGraph: {
      title: `${plan.code} – ${plan.name} | JSD Paints`,
      description: plan.summary,
      url: `/business-opportunities/${plan.slug}`,
      images: [{ url: plan.image, alt: plan.imageAlt }],
    },
  };
}

export default async function PlanPage({ params }: { params: Promise<{ slug: string }> }) {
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
      <section className="ed-hero ed-hero--cream overflow-hidden">
        <div aria-hidden="true" className="ed-dab -right-24 top-10 h-80 w-80 bg-sun-400/20 blur-3xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs
            items={[
              { label: "Business Opportunities", href: "/business-opportunities" },
              { label: `${plan.code} – ${plan.name}` },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-navy shadow-soft ring-1 ring-ink/8">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: plan.accent }} aria-hidden="true" />
                {plan.code}
              </span>
              <h1 className="ed-title mt-5 max-w-2xl text-ink">{plan.name}</h1>
              <p className="ed-lead mt-4 max-w-xl">{plan.tagline}</p>

              <div className="mt-7 flex flex-wrap items-center gap-4 rounded-[1.5rem] border border-ink/8 bg-white p-5 shadow-editorial">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-cobalt">
                    Brochure headline investment
                  </p>
                  <p className="mt-1 font-display text-[2.35rem] font-extrabold leading-none tracking-[-0.045em] text-ink">
                    {formatINR(plan.headline)}{" "}
                    <span className="text-sm font-bold tracking-normal text-ink-muted">only*</span>
                  </p>
                </div>
                <p className="max-w-[190px] text-[10px] leading-relaxed text-ink-muted">
                  *Indicative headline figure. Final scope and cost are confirmed
                  only in a written quotation.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button href="#enquire" variant="primary" size="lg">
                  Enquire about this plan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <a
                  href={enquiryLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn ed-btn--whatsapp ed-btn--lg"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp the team
                </a>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 mx-auto w-full max-w-[540px] lg:max-w-none">
              <div className="relative">
                <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] border border-ink/8 bg-cloud shadow-editorial">
                  <SafeImage
                    src={plan.image}
                    alt={plan.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 44vw"
                    className="object-cover"
                    style={{ objectPosition: plan.imagePosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/55 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/92 px-3.5 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-ink backdrop-blur">
                    {plan.code} · Own-brand route
                  </span>
                </div>
                <div className="absolute -bottom-6 -right-2 flex h-[6.2rem] w-[6.2rem] -rotate-3 flex-col items-center justify-center rounded-full border-[3px] border-navy bg-sun-400 text-center text-navy shadow-editorial sm:-right-4">
                  <span className="text-[8px] font-extrabold uppercase tracking-[0.14em]">Headline</span>
                  <strong className="font-display text-[1.05rem] font-extrabold leading-none">{formatINR(plan.headline)}</strong>
                  <span className="mt-0.5 text-[7px] font-bold uppercase tracking-[0.1em]">Brochure figure*</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.22fr_0.78fr]">
            <div className="min-w-0 space-y-6">
              <div className="ed-panel">
                <span className="ed-eyebrow text-[10px] text-cobalt">About this plan</span>
                <h2 className="mt-2 font-display text-[1.6rem] font-extrabold tracking-[-0.035em] text-ink">About {plan.code}</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{plan.description}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-paper p-4">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-muted">Plan code</p>
                    <p className="mt-1 font-display text-sm font-extrabold text-ink">{plan.code}</p>
                  </div>
                  <div className="rounded-2xl bg-paper p-4">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink-muted">Headline investment</p>
                    <p className="mt-1 font-display text-sm font-extrabold text-ink">{formatINR(plan.headline)}*</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="ed-panel">
                  <h2 className="flex items-center gap-2 font-display text-[1.2rem] font-extrabold tracking-[-0.025em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf4f2] text-teal">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    What the plan includes
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {plan.included.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ed-panel">
                  <h2 className="flex items-center gap-2 font-display text-[1.2rem] font-extrabold tracking-[-0.025em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf4f2] text-cobalt">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    Support provided
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {plan.support.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {plan.breakdown ? (
                <div className="ed-panel">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">Brochure investment breakdown</h2>
                    <span className="rounded-full bg-sun-100 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#8a5a10]">
                      Indicative
                    </span>
                  </div>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-ink/10 text-left text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
                          <th scope="col" className="py-2.5 pr-4">Particulars</th>
                          <th scope="col" className="py-2.5 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {plan.breakdown.map((item) => (
                          <tr key={item.label} className="border-b border-ink/8">
                            <td className="py-3 pr-4 text-ink-soft">{item.label}</td>
                            <td className="py-3 text-right font-bold text-ink">{formatINR(item.amount)}</td>
                          </tr>
                        ))}
                        <tr className="bg-paper">
                          <td className="py-3 pr-4 font-extrabold text-ink">Breakdown total</td>
                          <td className="py-3 text-right font-display font-extrabold text-ink">{formatINR(plan.breakdownTotal ?? 0)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-sun-300/60 bg-sun-50/70 p-3 text-[11px] leading-relaxed text-ink-soft">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#a36a12]" aria-hidden="true" />
                    The brochure headline is {formatINR(plan.headline)}, but the itemised breakdown totals{" "}
                    {formatINR(plan.breakdownTotal ?? 0)}. Both figures are shown as printed. Confirm the final scope and cost in writing before making any payment.
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-b-own-brand-paint-shop" ? (
                <div className="ed-panel ed-panel--cream">
                  <h2 className="flex items-center gap-2 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sun-400 text-navy">
                      <Palette className="h-4 w-4" aria-hidden="true" />
                    </span>
                    The colour tinting setup
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Plan B is built around a customer-facing shop with in-store colour tinting. The brochure lists the following setup items. Exact machine model, capacity and installation requirements are confirmed in the quotation.
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {[
                      { icon: Laptop, label: "Tinting machine with laptop & UPS" },
                      { icon: Pipette, label: "Colorants — 15 colours, 3 each" },
                      { icon: BookOpen, label: "Colour book" },
                      { icon: Store, label: "Own-brand filled buckets" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2.5 rounded-xl border border-ink/8 bg-white px-3 py-2.5 text-[13px] text-ink-soft">
                        <item.icon className="h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-a-paint-manufacturing-unit" ? (
                <div className="ed-panel">
                  <h2 className="flex items-center gap-2 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf4f2] text-teal">
                      <Factory className="h-4 w-4" aria-hidden="true" />
                    </span>
                    Manufacturing at a glance
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    The production environment shown here is illustrative. Plan A is presented as a turnkey route covering technology, machinery guidance, formulations, training and quality-control assistance. Site readiness, utilities and statutory approvals must be confirmed separately.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cloud">
                      <SafeImage src={siteImages.business.planADetailOne.src} alt={siteImages.business.planADetailOne.alt} fill sizes="(max-width: 640px) 45vw, 240px" className="object-cover" />
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cloud">
                      <SafeImage src={siteImages.business.planADetailTwo.src} alt={siteImages.business.planADetailTwo.alt} fill sizes="(max-width: 640px) 45vw, 240px" className="object-cover" />
                    </div>
                  </div>
                  <p className="mt-3 text-[10px] leading-relaxed text-ink-muted">
                    These are representative stock photographs of industrial production environments. They do not depict JSD facilities or define the equipment included in a specific quotation.
                  </p>
                </div>
              ) : null}

              {plan.slug === "plan-c-paint-trading-business" ? (
                <div className="ed-panel ed-panel--cream">
                  <h2 className="flex items-center gap-2 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cobalt text-white">
                      <Store className="h-4 w-4" aria-hidden="true" />
                    </span>
                    Trading and ready-stock supply
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Plan C is for businesses that want to trade rather than manufacture. Own-brand buckets and ready-stock supply let you serve customers and dealers without running a production line.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {["Own brand", "Ready stock", "Dealer network"].map((label) => (
                      <div key={label} className="rounded-xl border border-ink/8 bg-white px-3 py-3 text-center text-xs font-extrabold text-ink-soft">
                        {label}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {plan.slug === "plan-d-paint-starter-business" ? (
                <div className="ed-panel ed-panel--cream">
                  <h2 className="flex items-center gap-2 font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#eaf4f2] text-teal">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    A smaller first step
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    Plan D is designed for a new entrant or an existing shop testing own-brand paint. It keeps the initial scope smaller and gives you a defined route to move to Plan C or B as demand grows.
                  </p>
                </div>
              ) : null}

              <div className="ed-panel">
                <span className="ed-eyebrow text-[10px] text-cobalt">Step by step</span>
                <h2 className="mt-2 font-display text-[1.5rem] font-extrabold tracking-[-0.035em] text-ink">Setup process</h2>
                <div className="mt-5 space-y-4">
                  {plan.setup.map((step) => (
                    <div key={step.title} className="flex gap-4">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cobalt font-display text-[11px] font-extrabold text-white">
                        {step.title.split(".")[0]}
                      </span>
                      <div>
                        <p className="font-display text-[14px] font-extrabold tracking-[-0.01em] text-ink">
                          {step.title.replace(/^\d+\.\s*/, "")}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">{step.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="ed-panel">
                <h2 className="font-display text-[1.2rem] font-extrabold tracking-[-0.025em] text-ink">Who this plan suits</h2>
                <ul className="mt-3 space-y-2.5">
                  {plan.suitableFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13px] leading-relaxed text-ink-soft">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded-xl bg-paper p-3.5 text-[11px] leading-relaxed text-ink-muted">
                  Suitability depends on your location, capital and experience. Discuss your situation with the team before committing.
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-sun-300/60 bg-sun-50/70 p-5">
                <div className="flex items-center gap-2 text-[#8a5a10]">
                  <Info className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-display text-[1.15rem] font-extrabold tracking-[-0.02em]">Before you commit</h2>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-soft">
                  <li>Ask for the final scope in writing.</li>
                  <li>Confirm every item included and excluded.</li>
                  <li>Check current prices, taxes and freight.</li>
                  <li>Confirm timelines and support responsibilities.</li>
                  <li>Do not rely on guaranteed profit or payback claims.</li>
                </ul>
              </div>

              <div className="ed-panel">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-cobalt">Prefer to talk?</p>
                <div className="mt-3 space-y-2.5">
                  <a href={`tel:${site.phones[2].tel}`} className="flex items-center gap-2.5 text-sm font-bold text-ink hover:text-cobalt">
                    <Phone className="h-4 w-4 text-cobalt" aria-hidden="true" />
                    {site.phones[2].display}
                    <span className="text-[10px] font-medium text-ink-muted">– business plans</span>
                  </a>
                  <a href={`tel:${site.phones[0].tel}`} className="flex items-center gap-2.5 text-sm font-bold text-ink hover:text-cobalt">
                    <Phone className="h-4 w-4 text-cobalt" aria-hidden="true" />
                    {site.phones[0].display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="ed-section bg-cream scroll-mt-24" id="enquire">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Plan enquiry"
              title={
                <>
                  Ask for the <span className="text-cobalt">current details.</span>
                </>
              }
              description="Submit your details to start a discussion about this plan. The team will respond with current scope, pricing and the next step."
            />
            <div className="mt-7 rounded-2xl border border-ink/8 bg-white p-4 text-[11px] leading-relaxed text-ink-muted">
              <p className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#a36a12]" aria-hidden="true" />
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

      <section className="ed-section-tight bg-paper">
        <Container>
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                {plan.code} <span className="text-cobalt">FAQ.</span>
              </>
            }
            description="Specific questions about this plan. For anything commercial, ask for a written answer from the team."
          />
          <div className="mt-7 max-w-3xl">
            <FaqAccordion items={plan.faqs} />
          </div>
        </Container>
      </section>

      <section className="ed-section-tight bg-white">
        <Container>
          <SectionHeading
            eyebrow="Other routes"
            title={
              <>
                Compare the <span className="text-cobalt">other plans.</span>
              </>
            }
            description="A different plan may fit your market, space or investment capacity better."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
