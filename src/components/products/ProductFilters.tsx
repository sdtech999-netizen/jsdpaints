"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  packSizeOptions,
  productCategories,
  productTypes,
  products,
  type PackSize,
} from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export function ProductFilters({
  initialCategory = "all",
  initialRange = "all",
}: {
  initialCategory?: string;
  initialRange?: string;
}) {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(initialCategory);
  const [range, setRange] = useState(initialRange);
  const [type, setType] = useState("all");
  const [pack, setPack] = useState<PackSize | "all">("all");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    setCategory(searchParams.get("category") ?? "all");
    setRange(searchParams.get("range") ?? "all");
  }, [searchParams]);

  const filtered = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (category !== "all" && !product.categories.includes(category)) return false;
      if (range !== "all" && product.range !== range) return false;
      if (type !== "all" && product.type !== type) return false;
      if (pack !== "all" && !product.packs.some((item) => item.size === pack)) return false;
      if (term) {
        const haystack = [
          product.name,
          product.type,
          product.summary,
          productCategories.find((item) => item.slug === product.category)?.name ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });
  }, [category, range, type, pack, deferredQuery]);

  const hasFilters =
    category !== "all" ||
    range !== "all" ||
    type !== "all" ||
    pack !== "all" ||
    query.trim() !== "";

  const reset = () => {
    setCategory("all");
    setRange("all");
    setType("all");
    setPack("all");
    setQuery("");
  };

  return (
    <div>
      <div className="rounded-3xl border border-line bg-white p-4 shadow-soft sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, e.g. primer or Royal Matte"
              className="h-11 w-full rounded-xl border border-line bg-[#F9FBFD] pl-10 pr-10 text-sm text-ink outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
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
              <label htmlFor="filter-range" className="sr-only">
                Filter by range
              </label>
              <select
                id="filter-range"
                value={range}
                onChange={(event) => setRange(event.target.value)}
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-medium text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100 lg:w-[140px]"
              >
                <option value="all">All ranges</option>
                <option value="economy">Economy</option>
                <option value="premium">Premium</option>
                <option value="none">Enquire only</option>
              </select>
            </div>
            <div>
              <label htmlFor="filter-type" className="sr-only">
                Filter by product type
              </label>
              <select
                id="filter-type"
                value={type}
                onChange={(event) => setType(event.target.value)}
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-medium text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100 lg:w-[160px]"
              >
                <option value="all">All types</option>
                {productTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filter-pack" className="sr-only">
                Filter by pack size
              </label>
              <select
                id="filter-pack"
                value={pack}
                onChange={(event) => setPack(event.target.value as PackSize | "all")}
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-medium text-ink outline-none focus:border-brand-400 focus:ring-4 focus:ring-brand-100 lg:w-[130px]"
              >
                <option value="all">All packs</option>
                {packSizeOptions.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-muted">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Category
          </span>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
              category === "all"
                ? "bg-brand-600 text-white"
                : "bg-mist text-ink-soft hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            All
          </button>
          {productCategories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(item.slug)}
              aria-pressed={category === item.slug}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition-colors",
                category === item.slug
                  ? "bg-brand-600 text-white"
                  : "bg-mist text-ink-soft hover:bg-brand-50 hover:text-brand-700",
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft" aria-live="polite">
          Showing <strong className="font-bold text-ink">{filtered.length}</strong>{" "}
          {filtered.length === 1 ? "product" : "products"}
          {category !== "all"
            ? ` in ${productCategories.find((item) => item.slug === category)?.name}`
            : ""}
          .
        </p>
        {hasFilters ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:underline"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        ) : null}
      </div>

      {filtered.length ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-line bg-[#F9FBFD] px-6 py-14 text-center">
          <p className="font-display text-lg font-bold text-ink">
            No products match those filters.
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-ink-soft">
            Try a different category or pack size, or clear the filters to see the
            full catalogue.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
