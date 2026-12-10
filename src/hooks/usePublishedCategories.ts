"use client";

import { useEffect, useState } from "react";
import { productCategories } from "@/data/products";

export interface NavCategory {
  slug: string;
  name: string;
}

const fallback: NavCategory[] = productCategories.map((category) => ({
  slug: category.slug,
  name: category.name,
}));

let cache: NavCategory[] | null = null;
let inflight: Promise<NavCategory[]> | null = null;

async function load(): Promise<NavCategory[]> {
  if (cache) return cache;
  if (!inflight) {
    inflight = fetch("/api/categories")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { categories?: NavCategory[] } | null) => {
        const list = Array.isArray(data?.categories) && data.categories.length ? data.categories : fallback;
        cache = list;
        return list;
      })
      .catch(() => fallback)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/**
 * Published categories for navigation, loaded from the database via the public
 * API. Falls back to the static list while loading so the header never flashes
 * empty.
 */
export function usePublishedCategories(): NavCategory[] {
  const [categories, setCategories] = useState<NavCategory[]>(fallback);

  useEffect(() => {
    let active = true;
    load().then((list) => {
      if (active) setCategories(list);
    });
    return () => {
      active = false;
    };
  }, []);

  return categories;
}
