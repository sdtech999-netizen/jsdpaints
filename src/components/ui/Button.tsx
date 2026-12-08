import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "accent" | "ghost" | "white" | "outline-white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white shadow-soft hover:bg-brand-700 focus-visible:ring-brand-600",
  secondary:
    "border border-brand-200 bg-white text-brand-700 shadow-sm hover:border-brand-300 hover:bg-brand-50 focus-visible:ring-brand-500",
  accent:
    "bg-sun-400 text-ink shadow-soft hover:bg-sun-500 focus-visible:ring-sun-500",
  ghost:
    "text-ink hover:bg-brand-50 hover:text-brand-700 focus-visible:ring-brand-500",
  white:
    "bg-white text-brand-700 shadow-soft hover:bg-brand-50 focus-visible:ring-white",
  "outline-white":
    "border border-white/50 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 focus-visible:ring-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

type ButtonAsLink = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "children" | "className">;

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonAsLink) {
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http")
          ? { target: props.target ?? "_blank", rel: props.rel ?? "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

type ButtonAsButton = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
} & ComponentPropsWithoutRef<"button">;

export function ButtonElement({
  children,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonAsButton) {
  return (
    <button
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
