import { Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

/**
 * Sticky contact bar for small screens. Three equal targets, 44px+ tall, and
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
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(38,54,72,0.35)] backdrop-blur sm:hidden"
    >
      <ul className="grid grid-cols-3 gap-2 px-3 py-2">
        <li>
          <a
            href={`tel:${site.phones[0].tel}`}
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-line text-[11px] font-semibold text-ink transition-colors active:bg-mist"
          >
            <Phone className="h-4 w-4 text-brand-600" aria-hidden="true" />
            Call
          </a>
        </li>
        <li>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-emerald-600 text-[11px] font-semibold text-white transition-colors active:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </li>
        <li>
          <a
            href="/contact"
            className="flex h-12 flex-col items-center justify-center gap-0.5 rounded-xl bg-brand-600 text-[11px] font-semibold text-white transition-colors active:bg-brand-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Enquire
          </a>
        </li>
      </ul>
    </nav>
  );
}
