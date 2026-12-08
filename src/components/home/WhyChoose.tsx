import {
  Headset,
  Handshake,
  Layers,
  MessageCircle,
  Palette,
  Store,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/Section";

const reasons = [
  {
    icon: Palette,
    title: "Multiple paint categories",
    text: "Interior, exterior, primers, damp proof, ceiling, base, glossy/matte and speciality coatings in one catalogue.",
    tint: "bg-brand-50 text-brand-600",
  },
  {
    icon: Layers,
    title: "Economy and premium ranges",
    text: "A clear choice between value-focused products and premium finishes, so customers can compare like for like.",
    tint: "bg-sun-50 text-amber-700",
  },
  {
    icon: Headset,
    title: "Product and business support",
    text: "Guidance on product selection, pack sizes, stock and the business plans described in the JSD brochure.",
    tint: "bg-[#EAF5F2] text-[#1F6F6F]",
  },
  {
    icon: Store,
    title: "Own-brand opportunities",
    text: "Filled buckets and own-brand routes for shops and entrepreneurs, with branding support described in the plans.",
    tint: "bg-[#F3EDF6] text-[#6B3F7D]",
  },
  {
    icon: Handshake,
    title: "Dealer & distribution enquiries",
    text: "A direct route for paint shops, dealers and distributors to discuss supply and territory requirements.",
    tint: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: MessageCircle,
    title: "Customer enquiry assistance",
    text: "Simple phone, WhatsApp and form routes for pricing, availability and project questions.",
    tint: "bg-orange-50 text-orange-700",
  },
];

export function WhyChoose() {
  return (
    <section className="section bg-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Why choose JSD Paints?"
              title={
                <>
                  A practical paint partner, not just a{" "}
                  <span className="text-brand-600">product list.</span>
                </>
              }
              description="The value of JSD is the combination: a readable product range, two clear price tiers, and a team that can talk about products and business plans in the same conversation."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl border border-line bg-cloud p-5">
                <p className="font-display text-3xl font-extrabold text-ink">8</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  product categories
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-cloud p-5">
                <p className="font-display text-3xl font-extrabold text-ink">4</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  business plans
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-cloud p-5">
                <p className="font-display text-3xl font-extrabold text-ink">2013</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  company origin
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-cloud p-5">
                <p className="font-display text-3xl font-extrabold text-ink">1L–20L</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  listed pack sizes
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="group rounded-2xl border border-line bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${reason.tint}`}
                >
                  <reason.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-bold text-ink">{reason.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {reason.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-8 rounded-2xl border border-line bg-[#F7FAFD] px-4 py-3 text-[11px] leading-relaxed text-ink-muted">
          The points above reflect the product categories, ranges and business
          plans stated in the company material supplied for this website. JSD
          does not guarantee profit, return on investment or a payback period.
        </p>
      </Container>
    </section>
  );
}
