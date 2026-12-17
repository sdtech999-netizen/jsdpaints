import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export interface FaqItem {
  question: string;
  answer: ReactNode;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <details
          key={item.question}
          className="ed-faq-item group px-5 sm:px-6"
          {...(index === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-bold leading-snug text-ink marker:content-none sm:py-5 sm:text-base">
            {item.question}
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream text-cobalt transition-colors group-open:bg-cobalt group-open:text-white">
              <ChevronDown
                className="h-4 w-4 transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="pb-5 pr-8 text-sm leading-relaxed text-ink-soft sm:pb-6 sm:text-[0.95rem]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
