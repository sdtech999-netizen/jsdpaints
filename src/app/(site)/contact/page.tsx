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
  title: "Contact Us – JSD Paints, Chennai",
  description:
    "Contact JSD Paints / Jaskan SD Technologies India Pvt Ltd in Vyasarpadi, Chennai. Call, WhatsApp or send a product, dealer or business plan enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us – JSD Paints, Chennai",
    description: "Call, WhatsApp or send an enquiry to the JSD Paints team in Chennai.",
    url: "/contact",
  },
};

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export default function ContactPage() {
  const whatsappHref = whatsappLink(site.whatsapp.number, "Hello JSD Paints, I would like to make an enquiry.");

  return (
    <>
      <section className="ed-hero ed-hero--cobalt overflow-hidden">
        <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="ed-dab -left-20 bottom-0 h-80 w-80 bg-sun-400/20 blur-2xl" />
        <Container className="ed-hero__inner relative z-10">
          <Breadcrumbs items={[{ label: "Contact Us" }]} tone="light" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
            <div className="reveal-ed">
              <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/85">Contact us</span>
              <h1 className="ed-title mt-5 text-white">
                Let&apos;s talk about colour, products and{" "}
                <span className="text-sun-400">business.</span>
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-white/78 sm:text-[1.02rem]">
                Call, WhatsApp or send an enquiry. Tell us the product, pack size or
                business plan you are considering, and the team will guide you to the
                next step.
              </p>
              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <a href={`tel:${site.phones[0].tel}`} className="ed-btn ed-btn--accent ed-btn--lg">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {site.phones[0].display}
                </a>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="ed-btn ed-btn--outline-white ed-btn--lg">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>

            <div className="reveal-ed reveal-d1 relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-white/[0.09] p-6 text-white shadow-editorial backdrop-blur-md sm:p-7">
              <div aria-hidden="true" className="ed-ring -right-16 -top-20 h-56 w-56 text-white" />
              <div className="relative">
                <span className="ed-eyebrow ed-eyebrow--light text-[9px] text-white/75">At a glance</span>
                <h2 className="mt-2 font-display text-[1.5rem] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
                  One team. Four easy ways to reach us.
                </h2>
                <dl className="mt-5 space-y-3.5 text-[13px]">
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 text-sun-300">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </dt>
                    <dd>
                      <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/45">Visit</span>
                      <span className="mt-0.5 block text-white/80">
                        {site.address.line1}, {site.address.line2}
                      </span>
                      <span className="block text-white/60">{site.address.city} – {site.address.pincode}, {site.address.state}</span>
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 text-sun-300">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </dt>
                    <dd>
                      <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/45">Call</span>
                      <a href={`tel:${site.phones[0].tel}`} className="mt-0.5 block font-bold text-white hover:text-sun-300">
                        {site.phones[0].display}
                      </a>
                      <span className="block text-white/55">Sales &amp; WhatsApp</span>
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 text-sun-300">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </dt>
                    <dd>
                      <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/45">WhatsApp</span>
                      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-0.5 block font-bold text-white hover:text-sun-300">
                        {site.whatsapp.display}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-start gap-3">
                    <dt className="mt-0.5 text-sun-300">
                      <Clock3 className="h-4 w-4" aria-hidden="true" />
                    </dt>
                    <dd>
                      <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/45">Hours</span>
                      <span className="mt-0.5 block text-white/80">Enquiries welcome during business hours</span>
                    </dd>
                  </div>
                </dl>
                <div className="ed-color-bar mt-5" aria-hidden="true">
                  <span style={{ backgroundColor: "#F6B943" }} />
                  <span style={{ backgroundColor: "#E2725B" }} />
                  <span style={{ backgroundColor: "#7FA98E" }} />
                  <span style={{ backgroundColor: "#7B4E8C" }} />
                  <span style={{ backgroundColor: "#2E8B8B" }} />
                </div>
              </div>
            </div>
          </div>
        </Container>
        <div className="ed-stripe relative z-10" aria-hidden="true" />
      </section>

      <section className="ed-section-tight bg-paper">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.5rem] border border-[#f0d6ce] bg-[#fdf1ed] p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">Visit the shop</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                {addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
              <p className="mt-2 text-[11px] text-ink-muted">{site.address.landmark}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold text-cobalt">
                Get directions
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-[1.5rem] border border-ink/8 bg-white p-6 shadow-soft">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf2f9] text-cobalt">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">Call us</h2>
              <div className="mt-2.5 space-y-2">
                {site.phones.map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="block text-[13px] font-bold text-ink-soft transition-colors hover:text-cobalt">
                    {phone.display}
                    <span className="ml-1.5 text-[10px] font-medium text-ink-muted">{phone.label}</span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[1.5rem] border border-[#cfe5e1] bg-[#eef7f5] p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-teal text-white">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">WhatsApp</h2>
              <p className="mt-2 text-[13px] font-extrabold text-[#1f6969]">{site.whatsapp.display}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                The fastest route for product and business plan enquiries.
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#1f6969]">
                Start a chat
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            <div className="rounded-[1.5rem] border border-ink/8 bg-white p-6 shadow-soft">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f1eaf5] text-orchid">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">Company details</h2>
              <dl className="mt-2.5 space-y-1.5 text-[11px] leading-relaxed text-ink-soft">
                <div>
                  <dt className="inline font-bold text-ink">GST: </dt>
                  <dd className="inline">{site.gst}</dd>
                </div>
                <div>
                  <dt className="inline font-bold text-ink">CIN: </dt>
                  <dd className="inline break-all">{site.cin}</dd>
                </div>
                <div>
                  <dt className="inline font-bold text-ink">Website: </dt>
                  <dd className="inline">
                    <a href={site.url} className="font-bold text-cobalt hover:underline">{siteDomain}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="ed-section-tight bg-paper pb-16 sm:pb-20">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <div className="overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white shadow-editorial">
              <div className="relative aspect-[4/3] w-full bg-cloud">
                <iframe
                  src={mapSrc}
                  title="Map showing JSD Paints in Vyasarpadi, Chennai"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                <div>
                  <p className="font-display text-sm font-extrabold text-ink">{site.legalName}</p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">{site.address.landmark}</p>
                </div>
                <Button href={googleMapsUrl} variant="secondary" size="sm">
                  Open in Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="mt-5 rounded-[1.5rem] border border-ink/8 bg-cream p-5 sm:p-6">
              <h2 className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-[-0.01em] text-ink">
                <CheckCircle2 className="h-4 w-4 text-cobalt" aria-hidden="true" />
                Before you enquire
              </h2>
              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-soft">
                <li>The surface (interior, exterior, terrace, floor or wet area)</li>
                <li>The product category or finish you have in mind</li>
                <li>Approximate quantity or pack size</li>
                <li>Your city and project timeline</li>
                <li>For business plans: your preferred plan and investment range</li>
              </ul>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-[1.3rem] bg-[#eaf2f9] p-4 text-[11px] leading-relaxed text-[#1d4665]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden="true" />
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

      <section className="ed-section-tight bg-cream">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: Clock3,
                title: "Enquiry response",
                text: "The team responds during business hours. WhatsApp is usually the quickest route.",
                color: "#0E5A96",
              },
              {
                icon: MapPin,
                title: "Location",
                text: fullAddress,
                color: "#E2725B",
              },
              {
                icon: MessageCircle,
                title: "Dealer & distribution",
                text: "Ask for the dealer and distribution discussion when you contact the team.",
                color: "#2E8B8B",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-[1.5rem] border border-ink/8 bg-white p-5 shadow-soft sm:p-6">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${item.color}16`, color: item.color }}
                >
                  <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <h2 className="mt-3.5 font-display text-[14px] font-extrabold tracking-[-0.01em] text-ink">{item.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
