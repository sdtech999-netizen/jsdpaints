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
    <section id="contact" className="scroll-mt-28 bg-cloud pb-16 pt-14 sm:pb-20 sm:pt-16">
      <Container className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sun-400" aria-hidden="true" />
            Talk to the JSD team
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Tell us what you need, and we will guide you to the right product or plan.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
            Share the surface, the room or the business plan you are considering. Our team will reply with current
            pricing, pack sizes and the next step.
          </p>

          <ul className="mt-7 space-y-3 text-sm text-ink-soft">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span>
                {site.phones.slice(0, 2).map((phone) => (
                  <a key={phone.tel} href={`tel:${phone.tel}`} className="mr-4 font-semibold text-ink hover:text-brand-700">
                    {phone.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-emerald-700">
                Chat on WhatsApp: {site.whatsapp.display}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{addressLines.slice(0, 3).join(", ")}</span>
            </li>
          </ul>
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
