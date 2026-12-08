"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryItems } from "@/data/gallery";
import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils";

const categories = ["All", "Products", "Manufacturing", "Retail", "Brand"] as const;

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const filtered =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  const current = active !== null ? filtered[active] : null;

  function open(index: number, element: HTMLElement) {
    lastFocused.current = element;
    setActive(index);
  }

  function close() {
    setActive(null);
    lastFocused.current?.focus();
  }

  function move(direction: 1 | -1) {
    setActive((index) => {
      if (index === null) return index;
      return (index + direction + filtered.length) % filtered.length;
    });
  }

  useEffect(() => {
    if (active === null) return;
    closeRef.current?.focus();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Tab") {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, filtered.length]);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setFilter(category);
              setActive(null);
            }}
            aria-pressed={filter === category}
            className={cn(
              "rounded-full px-3.5 py-2 text-xs font-semibold transition-colors",
              filter === category
                ? "bg-brand-600 text-white"
                : "border border-line bg-white text-ink-soft hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item, index) => (
          <button
            key={`${item.src}-${item.caption}`}
            type="button"
            onClick={(event) => open(index, event.currentTarget)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-cloud text-left focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label={`Open image: ${item.caption}`}
          >
            <SafeImage
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
            <div className="absolute inset-x-3 bottom-3">
              <p className="text-[11px] font-semibold leading-snug text-white">
                {item.caption}
              </p>
              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-white/65">
                {item.authentic ? "JSD company photo" : "Representative image"}
              </p>
            </div>
            <span
              className={cn(
                "absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider",
                item.authentic
                  ? "bg-brand-600/90 text-white"
                  : "bg-white/90 text-ink",
              )}
            >
              {item.authentic ? "JSD" : "Stock"}
            </span>
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={close}
        >
          <div
            ref={dialogRef}
            className="relative w-full max-w-4xl rounded-3xl bg-white p-3 shadow-card sm:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cloud sm:aspect-[16/10]">
              <SafeImage
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-3">
              <div>
                <p className="text-sm font-bold text-ink">{current.caption}</p>
                <p className="text-[11px] text-ink-muted">
                  {current.authentic
                    ? "Photo from JSD company material."
                    : "Representative royalty-free image, not a JSD facility."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-cloud"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:bg-cloud"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="absolute -right-2 -top-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-lg ring-1 ring-line hover:bg-cloud sm:-right-3 sm:-top-3"
              aria-label="Close image viewer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
