import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { site, addressLines } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export function FinalCta() {
  const whatsapp = whatsappLink(
    site.whatsapp.number,
    "Hello JSD Paints, I would like to talk to the team about products or a business plan.",
  );

  return (
    <section id="contact" className="ed-hero ed-hero--dark ed-section scroll-mt-24">
      <div aria-hidden="true" className="ed-pattern-grid pointer-events-none absolute inset-0 opacity-40" />
      <div aria-hidden="true" className="ed-dab -left-20 top-20 h-80 w-80 bg-sun-400/20 blur-3xl" />
      <div aria-hidden="true" className="ed-ring -bottom-36 right-20 h-[420px] w-[420px] text-white" />

      <Container className="relative z-10 grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <span className="ed-eyebrow ed-eyebrow--light text-[10px] text-white/80">
            Talk to the JSD team
          </span>
          <h2 className="ed-title mt-5 text-white">
            Tell us what you need, and we will guide you to the{" "}
            <span className="text-sun-400">right product or plan.</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-[0.95rem]">
            Share the surface, the room or the business plan you are considering. Our team will reply with current
            pricing, pack sizes and the next step.
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sun-400 text-navy">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/50">Call us</p>
                <p className="mt-1">
                  {site.phones.slice(0, 2).map((phone, index) => (
                    <span key={phone.tel}>
                      {index > 0 ? <span className="mx-2 text-white/25">/</span> : null}
                      <a href={`tel:${phone.tel}`} className="text-sm font-bold text-white transition-colors hover:text-sun-300">
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/50">WhatsApp</p>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-bold text-white transition-colors hover:text-sun-300"
                >
                  {site.whatsapp.display}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cobalt text-white ring-1 ring-white/20">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-white/50">Visit</p>
                <p className="mt-1 text-sm leading-relaxed text-white/80">{addressLines.slice(0, 3).join(", ")}</p>
              </div>
            </div>
          </div>
        </div>

        <EnquiryForm
          variant="general"
          title="Send an enquiry"
          description="Your enquiry is saved only after the form confirms it. You will receive a reference number."
        />
      </Container>
    </section>
  );
}
