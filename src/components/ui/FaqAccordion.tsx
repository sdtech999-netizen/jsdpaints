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
          className="group rounded-2xl border border-line bg-white px-5 shadow-sm transition-colors open:border-brand-200 open:bg-brand-50/40"
          {...(index === 0 ? { open: true } : {})}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink marker:content-none sm:text-base">
            {item.question}
            <ChevronDown
              className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 text-sm leading-relaxed text-ink-soft sm:text-[0.95rem]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
