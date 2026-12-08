"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Image with a graceful branded fallback if a local asset is missing or fails
 * to load. Use `fill` inside a relatively-positioned container (the usual
 * pattern on this site) so the fallback fills the same area.
 */
export function SafeImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full items-center justify-center bg-gradient-to-br from-cloud via-white to-brand-50 p-4 text-center",
          props.fill && "absolute inset-0",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <span className="max-w-[85%] text-[11px] font-semibold leading-relaxed text-ink-muted">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
