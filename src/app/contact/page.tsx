import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site, siteDomain, addressLines, fullAddress, googleMapsUrl } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us — JSD Paints, Chennai",
  description:
    "Contact JSD Paints / Jaskan SD Technologies India Pvt Ltd in Vyasarpadi, Chennai. Call, WhatsApp or send a product, dealer or business plan enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us — JSD Paints, Chennai",
    description:
      "Call, WhatsApp or send an enquiry to the JSD Paints team in Chennai.",
    url: "/contact",
  },
};

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  site.address.mapQuery,
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cloud to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-sun-200/30 blur-3xl" />
        <Container className="relative py-10 sm:py-14">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-700">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Contact us
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Let&apos;s talk about colour, products and business.
            </h1>
            <p className="mt-3 text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">
              Call, WhatsApp or send an enquiry. Tell us the product, pack size or
              business plan you are considering, and the team will guide you to the
              next step.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-line bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-ink">Visit the shop</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-2 text-[11px] text-ink-muted">{site.address.landmark}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                Get directions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-ink">Call us</h2>
              <div className="mt-2 space-y-1.5">
                {site.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="block text-sm font-semibold text-ink-soft transition-colors hover:text-brand-700"
                  >
                    {phone.display}
                    <span className="ml-1.5 text-[10px] font-normal text-ink-muted">
                      {phone.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={whatsappLink(
                site.whatsapp.number,
                "Hello JSD Paints, I would like to make an enquiry.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-ink">WhatsApp</h2>
              <p className="mt-1.5 text-sm font-semibold text-emerald-800">
                {site.whatsapp.display}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                The fastest route for product and business plan enquiries.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-800">
                Start a chat
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-sm font-bold text-ink">Company details</h2>
              <dl className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-ink-soft">
                <div>
                  <dt className="inline font-semibold text-ink">GST: </dt>
                  <dd className="inline">{site.gst}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">CIN: </dt>
                  <dd className="inline break-all">{site.cin}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-ink">Website: </dt>
                  <dd className="inline">
                    <a
                      href={site.url}
                      className="font-semibold text-brand-700 hover:underline"
                    >
                      {siteDomain}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-tight bg-white pb-16">
        <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <div className="overflow-hidden rounded-3xl border border-line bg-cloud shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <iframe
                  src={mapSrc}
                  title="Map showing JSD Paints in Vyasarpadi, Chennai"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-bold text-ink">{site.legalName}</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{site.address.landmark}</p>
                </div>
                <Button href={googleMapsUrl} variant="secondary" size="sm">
                  Open in Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-cloud p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
                <CheckCircle2 className="h-4 w-4 text-brand-600" aria-hidden="true" />
                Before you enquire
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-sm text-ink-soft">
                <li>The surface (interior, exterior, terrace, floor or wet area)</li>
                <li>The product category or finish you have in mind</li>
                <li>Approximate quantity or pack size</li>
                <li>Your city and project timeline</li>
                <li>For business plans: your preferred plan and investment range</li>
              </ul>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-brand-50/70 p-4 text-[11px] leading-relaxed text-brand-900">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              Your enquiry is confirmed as received only when the form shows a
              reference number. WhatsApp and phone calls are separate options and
              are not counted as a submitted enquiry.
            </div>
          </div>

          <div id="enquire-form" className="scroll-mt-28">
            <EnquiryForm
              variant="general"
              title="Send an enquiry"
              description="Tell us what you need. The JSD team will follow up on the phone number you provide."
            />
          </div>
        </Container>
      </section>

      <section className="section-tight bg-[#F7FAFD]">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Clock3,
                title: "Enquiry response",
                text: "The team responds during business hours. WhatsApp is usually the quickest route.",
              },
              {
                icon: MapPin,
                title: "Location",
                text: fullAddress,
              },
              {
                icon: MessageCircle,
                title: "Dealer & distribution",
                text: "Ask for the dealer and distribution discussion when you contact the team.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-white p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-sm font-bold text-ink">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
