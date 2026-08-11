"use client";

import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import LXLoader from "../ui/Loader";
import { fetchProducts, Product, ProductFilters } from "../../lib/services/productService";

// ─── Types ────────────────────────────────────────────────────────────────────

type SortKey = "priceLowHigh" | "priceHighLow" | "nameAZ" | "nameZA" | "";

interface FilterOption {
  label: string;
  value: string;
}

export interface CategoryConfig {
  /** The backend category string, e.g. "summer" */
  category: string;
  /** Display title shown at the top of the page */
  title: string;
  /** Groups of filters shown in the sidebar */
  filterGroups: FilterGroup[];
}

export interface FilterGroup {
  /** Backend query param name, e.g. "summerType" */
  key: keyof ProductFilters;
  /** Human-readable label shown in the sidebar */
  label: string;
  options: FilterOption[];
}

interface Props {
  config: CategoryConfig;
}

// ─── Component ───────────────────────────────────────────────────────────────

export default function CategoryPage({ config }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("");

  // Active filter state: a map of filterGroup.key → selected value | null
  const initialFilters = Object.fromEntries(
    config.filterGroups.map((g) => [g.key, null])
  ) as Record<keyof ProductFilters, string | null>;

  const [activeFilters, setActiveFilters] = useState<
    Record<keyof ProductFilters, string | null>
  >(initialFilters);

  // Build the filters object to pass to the service
  const buildFilters = (): ProductFilters => {
    const filters: ProductFilters = { category: config.category };
    for (const [key, value] of Object.entries(activeFilters)) {
      if (value) (filters as unknown as Record<string, string | null>)[key] = value;
    }
    return filters;
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchProducts(buildFilters());
        if (!cancelled) setProducts(data || []);
      } catch (err: unknown) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Error fetching products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [activeFilters]);

  // Client-side sort (filters are server-side)
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "priceLowHigh": return parseFloat(a.price) - parseFloat(b.price);
      case "priceHighLow": return parseFloat(b.price) - parseFloat(a.price);
      case "nameAZ":       return a.title.localeCompare(b.title);
      case "nameZA":       return b.title.localeCompare(a.title);
      default:             return 0;
    }
  });

  const setFilter = (key: keyof ProductFilters, value: string | null) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main className="min-h-screen pt-16 bg-white">
      {/* Page heading */}
      <div className="max-w-6xl mx-auto p-4">
        <section className="w-full py-16 px-4 text-center">
          <h2 className="text-black text-5xl md:text-6xl font-black font-mono mb-10">
            {config.title}
          </h2>
        </section>
      </div>

      <div className="max-w-6xl mx-auto flex gap-6 p-4">
        {/* Sidebar Filters */}
        <aside className="w-52 hidden md:block border-r pr-4 shrink-0">
          {config.filterGroups.map((group) => (
            <div key={group.key} className="mb-8">
              <h3 className="font-semibold mb-4 text-gray-700 font-mono">
                {group.label}
              </h3>
              <ul className="space-y-2">
                {group.options.map((option) => (
                  <li key={option.value}>
                    <label className="flex items-center cursor-pointer text-gray-700 font-mono">
                      <input
                        type="radio"
                        name={group.key}
                        className="accent-black mr-2"
                        checked={activeFilters[group.key] === option.value}
                        onChange={() => setFilter(group.key, option.value)}
                      />
                      {option.label}
                    </label>
                  </li>
                ))}
                <li>
                  <button
                    className={`mt-2 text-xs underline font-mono cursor-pointer ${
                      activeFilters[group.key]
                        ? "text-gray-700"
                        : "text-gray-400 cursor-not-allowed"
                    }`}
                    onClick={() => setFilter(group.key, null)}
                    disabled={!activeFilters[group.key]}
                  >
                    Clear {group.label}
                  </button>
                </li>
              </ul>
            </div>
          ))}
        </aside>

        {/* Product Grid */}
        <section className="flex-1 min-w-0">
          {/* Sort */}
          <div className="flex justify-end mb-4">
            <select
              className="border rounded px-2 py-1 text-sm font-mono text-gray-700 cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
            >
              <option value="">Sort By</option>
              <option value="priceLowHigh">Price: Low to High</option>
              <option value="priceHighLow">Price: High to Low</option>
              <option value="nameAZ">Name: A–Z</option>
              <option value="nameZA">Name: Z–A</option>
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <LXLoader size={72} />
            </div>
          ) : error ? (
            <p className="text-red-600 font-mono">{error}</p>
          ) : sortedProducts.length === 0 ? (
            <p className="text-gray-700 font-mono">
              No {config.category} products found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  _id={product._id}
                  image={product.image}
                  title={product.title}
                  price={product.price}
                  oldPrice={product.oldPrice}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
