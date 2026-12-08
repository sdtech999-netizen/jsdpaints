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
      <LogoMark className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:-rotate-3" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.35rem] font-extrabold tracking-tight",
            tone === "dark" ? "text-ink" : "text-white",
          )}
        >
          JSD <span className="text-brand-600">Paints</span>
        </span>
        {withTagline ? (
          <span
            className={cn(
              "mt-1 text-[9px] font-semibold uppercase tracking-[0.24em]",
              tone === "dark" ? "text-ink-muted" : "text-white/70",
            )}
          >
            &amp; Technologies
          </span>
        ) : null}
      </span>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="JSD Paints crown emblem"
      className={className}
    >
      <defs>
        <linearGradient id="jsd-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#105E9A" />
          <stop offset="100%" stopColor="#0A304F" />
        </linearGradient>
        <linearGradient id="jsd-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FBD98D" />
          <stop offset="100%" stopColor="#E9A62B" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#jsd-mark)" />
      <path
        d="M18 20.5l5.2 4.2L32 14l8.8 10.7 5.2-4.2-2.4 14.2H20.4L18 20.5z"
        fill="url(#jsd-gold)"
      />
      <rect x="20.4" y="36.2" width="23.2" height="3.6" rx="1.8" fill="url(#jsd-gold)" />
      <text
        x="32"
        y="52.5"
        textAnchor="middle"
        fontFamily="Segoe UI, Arial, sans-serif"
        fontSize="12.5"
        fontWeight="800"
        letterSpacing="1"
        fill="#FFFFFF"
      >
        JSD
      </text>
      <circle cx="51" cy="13" r="2" fill="#F6B943" opacity="0.9" />
      <circle cx="13" cy="13" r="1.4" fill="#F6B943" opacity="0.65" />
    </svg>
  );
}
