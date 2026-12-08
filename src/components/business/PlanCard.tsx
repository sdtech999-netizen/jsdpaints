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
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <div className="relative aspect-[16/10] overflow-hidden">
        <SafeImage
          src={plan.image}
          alt={plan.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          style={{ objectPosition: plan.imagePosition }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <span
          className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink shadow-sm"
          style={{ backgroundColor: plan.accent }}
        >
          {plan.code}
        </span>
        <div className="absolute inset-x-4 bottom-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
            Headline investment
          </p>
          <p className="font-display text-2xl font-extrabold text-white">
            {formatINR(plan.headline)}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold leading-snug text-ink">{plan.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          {plan.tagline}
        </p>

        <p className="mt-2.5 text-[11px] leading-relaxed text-ink-muted">
          <span className="font-bold uppercase tracking-wider text-brand-600">
            Best for:{" "}
          </span>
          <span className="line-clamp-2">{plan.suitableFor[0]}</span>
        </p>

        <ul className="mt-3 space-y-1.5">
          {plan.support.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden="true" />
              <span className="line-clamp-2">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-2 pt-5">
          <Button href={`/business-opportunities/${plan.slug}`} variant="secondary" size="sm" className="w-full">
            View Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <a
            href={enquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-sun-400 text-xs font-semibold text-ink transition-colors hover:bg-sun-500"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </article>
  );
}
