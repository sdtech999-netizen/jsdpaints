"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive scroll choreography for server-rendered sections.
 * Adds `.is-visible` to `.reveal-ed` elements and drives subtle `data-parallax`
 * offsets. Fully disabled when the visitor prefers reduced motion.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal-ed:not(.is-visible)"));

    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const nodes = Array.from(document.querySelectorAll<HTMLElement>(".ed-parallax[data-parallax]"));
      if (media.matches || window.innerWidth < 900) {
        nodes.forEach((node) => node.style.removeProperty("--parallax-y"));
        return;
      }
      const viewport = window.innerHeight;
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewport + 120) return;
        const speed = Number.parseFloat(node.dataset.parallax ?? "0.06") || 0.06;
        const centered = rect.top + rect.height / 2 - viewport / 2;
        const offset = Math.max(-22, Math.min(22, -centered * speed));
        node.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return null;
}
