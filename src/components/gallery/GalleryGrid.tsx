"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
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
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter gallery">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setFilter(category);
              setActive(null);
            }}
            aria-pressed={filter === category}
            className="ed-filter-chip"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {filtered.map((item, index) => (
          <button
            key={`${item.src}-${item.caption}`}
            type="button"
            onClick={(event) => open(index, event.currentTarget)}
            className="group relative aspect-[4/3.35] overflow-hidden rounded-[1.35rem] border border-ink/8 bg-cloud text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-editorial focus-visible:ring-2 focus-visible:ring-cobalt"
            aria-label={`Open image: ${item.caption}`}
          >
            <SafeImage
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#06192b]/85 via-[#06192b]/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100"
              aria-hidden="true"
            />
            <span
              className={cn(
                "absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[8px] font-extrabold uppercase tracking-[0.08em] backdrop-blur",
                item.authentic ? "bg-sun-400 text-navy" : "bg-white/90 text-ink",
              )}
            >
              {item.authentic ? "JSD company photo" : "Representative"}
            </span>
            <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white opacity-0 ring-1 ring-white/25 backdrop-blur transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
            </span>
            <div className="absolute inset-x-3 bottom-3">
              <p className="text-[11px] font-bold leading-snug text-white">{item.caption}</p>
              <p className="mt-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-white/55">
                {item.authentic ? "JSD company photograph" : "Representative image"}
              </p>
            </div>
          </button>
        ))}
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#06192b]/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          onClick={close}
        >
          <div
            ref={dialogRef}
            className="relative w-full max-w-4xl rounded-[1.6rem] bg-paper p-3 shadow-editorial sm:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.2rem] bg-cloud sm:aspect-[16/10]">
              <SafeImage
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-4">
              <div>
                <p className="font-display text-sm font-extrabold tracking-[-0.01em] text-ink">{current.caption}</p>
                <p className="mt-0.5 text-[11px] text-ink-muted">
                  {current.authentic
                    ? "Photo from JSD company material."
                    : "Representative royalty-free image, not a JSD facility."}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-cream"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-cream"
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
              className="absolute -right-2 -top-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-sun-400 text-navy shadow-lg ring-2 ring-paper transition-transform hover:scale-105 sm:-right-3 sm:-top-3"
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
