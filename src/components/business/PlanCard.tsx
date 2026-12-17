import { ArrowRight, Check } from "lucide-react";
import type { Plan } from "@/data/plans";
import { site } from "@/data/site";
import { formatINR, whatsappLink } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

export function PlanCard({ plan }: { plan: Plan }) {
  const enquiry = whatsappLink(
    site.whatsapp.number,
    `Hello JSD Paints, I am interested in ${plan.code} – ${plan.name} (headline investment ${formatINR(plan.headline)}). Please share the current details and quotation.`,
  );

  return (
    <article className="ed-plan-card group">
      <div className="ed-plan-card__media">
        <SafeImage
          src={plan.image}
          alt={plan.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover"
          style={{ objectPosition: plan.imagePosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071c2f]/85 via-[#071c2f]/15 to-transparent" aria-hidden="true" />
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-navy shadow-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: plan.accent }} aria-hidden="true" />
          {plan.code}
        </span>
        <div className="absolute inset-x-4 bottom-3.5">
          <p className="text-[8px] font-extrabold uppercase tracking-[0.16em] text-white/65">
            Headline investment
          </p>
          <p className="font-display text-[1.85rem] font-extrabold leading-none tracking-[-0.04em] text-white">
            {formatINR(plan.headline)}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.12rem] font-extrabold leading-tight tracking-[-0.02em] text-ink">
          {plan.name}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">{plan.tagline}</p>

        <p className="mt-4 text-[11px] leading-relaxed text-ink-muted">
          <span className="font-extrabold uppercase tracking-[0.1em] text-cobalt">Best for: </span>
          <span className="line-clamp-2">{plan.suitableFor[0]}</span>
        </p>

        <ul className="mt-4 space-y-2">
          {plan.support.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
              <span className="line-clamp-2">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-2 border-t border-ink/8 pt-5">
          <Button href={`/business-opportunities/${plan.slug}`} variant="primary" size="sm" className="w-full">
            View details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <a
            href={enquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-cream text-xs font-extrabold text-ink transition-colors hover:bg-sun-100"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </article>
  );
}
