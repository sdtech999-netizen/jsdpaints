import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "brand",
}: {
  children: ReactNode;
  className?: string;
  tone?: "brand" | "light";
}) {
  return (
    <span
      className={cn(
        "ed-eyebrow",
        tone === "light" ? "ed-eyebrow--light" : "text-cobalt",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6",
        align === "center" ? "items-center text-center" : "items-start",
        action && "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className={cn("flex max-w-3xl flex-col gap-4", align === "center" && "items-center")}>
        {eyebrow ? (
          <Eyebrow
            tone={tone === "light" ? "light" : "brand"}
            className={tone === "dark" ? undefined : "text-white"}
          >
            {eyebrow}
          </Eyebrow>
        ) : null}
        <h2
          className={cn(
            "ed-title",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "text-pretty text-base leading-relaxed sm:text-[1.05rem]",
              tone === "light" ? "text-white/75" : "text-ink-soft",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "economy" | "premium" | "request" | "brand" | "gold" | "coral";
  className?: string;
}) {
  return (
    <span className={cn("ed-badge", `ed-badge--${tone}`, className)}>
      {children}
    </span>
  );
}
