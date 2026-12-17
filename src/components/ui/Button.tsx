import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "accent" | "ghost" | "white" | "outline-white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "ed-btn--primary",
  secondary: "ed-btn--secondary",
  accent: "ed-btn--accent",
  ghost: "ed-btn--ghost",
  white: "ed-btn--white",
  "outline-white": "ed-btn--outline-white",
};

const sizes: Record<Size, string> = {
  sm: "ed-btn--sm",
  md: "ed-btn--md",
  lg: "ed-btn--lg",
};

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
  const classes = cn("ed-btn", variants[variant], sizes[size], className);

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
      className={cn("ed-btn", variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
