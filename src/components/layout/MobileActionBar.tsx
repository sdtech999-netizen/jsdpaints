import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

/**
 * Sticky contact bar for small screens. Three equal targets, 48px tall, and
 * the page gets matching bottom padding in the root layout so content is never
 * hidden behind it. Hidden from 640px upward, where FloatingContact takes over.
 */
export function MobileActionBar() {
  const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
    "Hello JSD Paints, I would like to enquire about your paints and business opportunities.",
  )}`;

  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-paper/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-20px_rgba(11,42,69,0.45)] backdrop-blur sm:hidden"
    >
      <ul className="grid grid-cols-3 gap-2 px-3 py-2">
        <li>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-ink/10 bg-white text-[11px] font-bold text-ink transition-colors active:bg-cream"
          >
            <Phone className="h-4 w-4 text-cobalt" aria-hidden="true" />
            Call
          </a>
        </li>
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-[#237575] text-[11px] font-bold text-white transition-colors active:bg-[#1c6060]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </li>
        <li>
          <a
            href="/contact"
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-cobalt text-[11px] font-bold text-white transition-colors active:bg-[#0a4a7d]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Enquire
          </a>
        </li>
      </ul>
    </nav>
  );
}
