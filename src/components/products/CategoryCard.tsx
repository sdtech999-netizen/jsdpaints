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
  emphasis = "default",
  className,
}: {
  category: CategoryView;
  count: number;
  emphasis?: "default" | "feature" | "wide";
  className?: string;
}) {
  const Icon = iconMap[(category.icon ?? "") as keyof typeof iconMap] ?? PaintRoller;

  return (
    <Link
      href={`/products?category=${category.slug}`}
      className={cn(
        "ed-cat-card group",
        emphasis === "feature" && "ed-cat-card--feature",
        emphasis === "wide" && "ed-cat-card--wide",
        className,
      )}
    >
      {category.image ? (
        <SafeImage
          src={category.image}
          alt={category.imageAlt ?? category.name}
          fill
          sizes="(max-width: 768px) 50vw, 30vw"
          className="object-cover"
        />
      ) : null}
      <span className="ed-cat-card__shade" aria-hidden="true" />
      <span
        className="ed-cat-card__icon"
        style={{ color: category.accent ?? "#1673B9" }}
        aria-hidden="true"
      >
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="ed-cat-card__count">{count} products</span>
      <span className="ed-cat-card__body">
        <span className="flex items-end justify-between gap-3">
          <span className="block max-w-[86%] font-display text-[1.05rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-[1.3rem]">
            {category.name}
          </span>
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur transition-all duration-300 group-hover:bg-sun-400 group-hover:text-ink">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </span>
        <span className="mt-2 line-clamp-2 block text-[11px] leading-relaxed text-white/75 sm:text-xs">
          {category.short}
        </span>
      </span>
    </Link>
  );
}
