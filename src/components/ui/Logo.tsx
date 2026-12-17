import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  tone = "dark",
  withTagline = true,
}: {
  className?: string;
  tone?: "dark" | "light";
  withTagline?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="JSD Paints & Technologies — home"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 transition-transform duration-300 group-hover:-rotate-1",
          tone === "dark" ? "shadow-[0_10px_22px_-16px_rgba(11,42,69,0.55)] ring-1 ring-ink/5" : "shadow-lg ring-1 ring-white/20",
        )}
      >
        <Image
          src="/images/jsd-logo.webp"
          alt="JSD Paints"
          width={140}
          height={100}
          priority
          className="h-11 w-auto sm:h-12"
        />
      </span>
      {withTagline ? (
        <span
          className={cn(
            "hidden flex-col border-l pl-3 leading-none sm:flex",
            tone === "dark" ? "border-ink/12" : "border-white/20",
          )}
        >
          <span
            className={cn(
              "font-display text-[10px] font-extrabold uppercase tracking-[0.13em]",
              tone === "dark" ? "text-ink" : "text-white",
            )}
          >
            Colour Your World.
          </span>
          <span
            className={cn(
              "mt-1.5 text-[9px] font-semibold uppercase tracking-[0.2em]",
              tone === "dark" ? "text-ink-muted" : "text-white/65",
            )}
          >
            &amp; Technologies
          </span>
        </span>
      ) : null}
    </Link>
  );
}

/** Kept for any compact brand marks inside editorial layouts. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/jsd-logo.webp"
      alt="JSD Paints logo"
      width={100}
      height={72}
      className={cn("h-auto w-auto", className)}
    />
  );
}
