import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  House,
  Layers,
  PaintRoller,
  ShieldCheck,
  Sparkles,
  Square,
  SwatchBook,
} from "lucide-react";
import type { CategoryView } from "@/lib/catalog/types";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils";

const iconMap = {
  "paint-roller": PaintRoller,
  house: House,
  primer: SwatchBook,
  droplets: Droplets,
  ceiling: Square,
  sparkles: Sparkles,
  layers: Layers,
  shield: ShieldCheck,
} as const;

export function CategoryCard({
  category,
  count,
  className,
}: {
  category: CategoryView;
  count: number;
  className?: string;
}) {
  const Icon = iconMap[(category.icon ?? "") as keyof typeof iconMap] ?? PaintRoller;

  return (
    <Link
      href={`/products?category=${category.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cloud">
        {category.image ? (
          <SafeImage
            src={category.image}
            alt={category.imageAlt ?? category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
        <span
          className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 shadow-sm backdrop-blur"
          style={{ color: category.accent ?? "#1673B9" }}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-ink backdrop-blur">
          {count} products
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-bold leading-snug text-ink sm:text-base">{category.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft sm:text-sm">{category.short}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
          Explore products
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
