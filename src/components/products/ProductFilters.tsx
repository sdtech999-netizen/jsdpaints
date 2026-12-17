"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CategoryView, ProductListView } from "@/lib/catalog/types";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export function ProductFilters({
  products,
  categories,
  initialCategory = "all",
  initialRange = "all",
}: {
  products: ProductListView[];
  categories: CategoryView[];
  initialCategory?: string;
  initialRange?: string;
}) {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(initialCategory);
  const [range, setRange] = useState(initialRange);
  const [type, setType] = useState("all");
  const [pack, setPack] = useState<string>("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    setCategory(searchParams.get("category") ?? "all");
    setRange(searchParams.get("range") ?? "all");
  }, [searchParams]);

  const typeOptions = useMemo(() => Array.from(new Set(products.map((product) => product.type))).sort(), [products]);
  const packOptions = useMemo(() => {
    const order = ["1L", "4L", "5L", "10L", "20L", "20KG"];
    const set = new Set<string>();
    products.forEach((product) => product.packSizes.forEach((size) => set.add(size)));
    return Array.from(set).sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
    });
  }, [products]);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== "all" && !product.categorySlugs.includes(category)) return false;
      if (range !== "all" && product.range !== range) return false;
      if (type !== "all" && product.type !== type) return false;
      if (pack !== "all" && !product.packSizes.includes(pack)) return false;
      if (term) {
        const haystack = [product.name, product.type, product.summary, product.categoryName].join(" ").toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [products, category, range, type, pack, deferredQuery]);

  const hasFilters = category !== "all" || range !== "all" || type !== "all" || pack !== "all" || query.trim() !== "";

  const reset = () => {
    setCategory("all");
    setRange("all");
    setType("all");
    setPack("all");
    setQuery("");
  };

  return (
    <div>
      <div className="ed-toolbar">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <label htmlFor="product-search" className="sr-only">Search products</label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, e.g. primer or Royal Matte"
              className="ed-input ed-input--search"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:text-ink"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-auto">
            <div>
              <label htmlFor="filter-range" className="sr-only">Filter by range</label>
              <select
                id="filter-range"
                value={range}
                onChange={(event) => setRange(event.target.value)}
                className="ed-input ed-input--range"
              >
                <option value="all">All ranges</option>
                <option value="economy">Economy</option>
                <option value="premium">Premium</option>
                <option value="none">Enquire only</option>
              </select>
            </div>
            <div>
              <label htmlFor="filter-type" className="sr-only">Filter by product type</label>
              <select
                id="filter-type"
                value={type}
                onChange={(event) => setType(event.target.value)}
                className="ed-input ed-input--type"
              >
                <option value="all">All types</option>
                {typeOptions.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filter-pack" className="sr-only">Filter by pack size</label>
              <select
                id="filter-pack"
                value={pack}
                onChange={(event) => setPack(event.target.value)}
                className="ed-input ed-input--pack"
              >
                <option value="all">All packs</option>
                {packOptions.map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-ink/10 pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Category
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className="ed-filter-chip"
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(item.slug)}
              aria-pressed={category === item.slug}
              className="ed-filter-chip"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft" aria-live="polite">
          Showing <strong className="font-extrabold text-ink">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {category !== "all" ? ` in ${categories.find((item) => item.slug === category)?.name ?? ""}` : ""}.
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-[11px] font-extrabold text-cobalt hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[1.75rem] border border-dashed border-ink/15 bg-cream px-6 py-16 text-center">
          <p className="font-display text-xl font-extrabold tracking-[-0.03em] text-ink">No products match those filters.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Try a different category or pack size, or clear the filters to see the full catalogue.
          </p>
          <button
            type="button"
            onClick={reset}
            className="ed-btn ed-btn--primary ed-btn--md mt-5"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
