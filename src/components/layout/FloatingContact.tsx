import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-40 hidden flex-col items-end gap-2.5 sm:flex sm:bottom-[5.75rem] sm:right-6">
      <a
        href={`tel:${site.phones[0].tel}`}
        aria-label={`Call JSD Paints on ${site.phones[0].display}`}
        className="group relative hidden h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-white text-cobalt shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-cobalt/30 sm:inline-flex"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
          Call {site.phones[0].display}
        </span>
      </a>
      <a
        href={`https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
          "Hello JSD Paints, I would like to enquire about your paints and business opportunities.",
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with JSD Paints on WhatsApp"
        className="group inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full bg-[#237575] text-white shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1c6060] sm:h-14 sm:w-auto sm:px-4"
      >
        <MessageCircle className="h-5 w-5 sm:h-5 sm:w-5" aria-hidden="true" />
        <span className="hidden text-xs font-extrabold sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
