import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-40 hidden flex-col items-end gap-2.5 sm:flex sm:bottom-6 sm:right-6">
      <a
        href={`tel:${site.phones[0].tel}`}
        aria-label={`Call JSD Paints on ${site.phones[0].display}`}
        className="group hidden h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-brand-700 shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brand-50 sm:inline-flex"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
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
        className="group relative inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full bg-emerald-600 text-white shadow-lift transition-transform hover:-translate-y-0.5 hover:bg-emerald-700 sm:h-14 sm:w-auto sm:px-4"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500 opacity-20" aria-hidden="true" />
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
