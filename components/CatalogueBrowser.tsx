"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { ProductCard } from "@/components/ProductCard";
import { ProductFilters } from "@/components/ProductFilters";
import { buttonClass } from "@/components/ui";
import { applyFilters, initialFilters, type FilterState } from "@/lib/filters";
import type { Product } from "@/lib/types";

export type Crumb = { label: string; href?: string };

export function CatalogueBrowser({
  products,
  title,
  description,
  breadcrumbs,
  backHref = "/#categories",
  backLabel = "Back to categories",
  showQuotePanel = false,
  quoteHref = "/quote",
  emptyMessage = "No sample products in this subcategory yet.",
}: {
  products: Product[];
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  backHref?: string;
  backLabel?: string;
  showQuotePanel?: boolean;
  quoteHref?: string;
  emptyMessage?: string;
}) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [showFilters, setShowFilters] = useState(false);
  const visible = applyFilters(products, filters);

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            {breadcrumbs.map((crumb, index) => (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-1">
                {index > 0 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden /> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-navy">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-ink">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
            <p className="mt-2 text-sm font-medium text-navy">
              {products.length} sample product{products.length === 1 ? "" : "s"}
            </p>
          </div>
          <Link href={backHref} className="text-sm font-semibold text-navy hover:underline">
            {backLabel}
          </Link>
        </div>
        <div className="mt-4">
          <DemoNotice />
        </div>
        {showQuotePanel ? (
          <div className="mt-4 flex flex-col gap-3 rounded-lg bg-navy px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan">Request a quote</p>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-white/85">
                Tell us the section, size or quantity and the team can price it. This is especially
                useful for timber, aggregates and bulk materials.
              </p>
            </div>
            <Link href={quoteHref} className={buttonClass("primary")}>
              Request a quote
            </Link>
          </div>
        ) : null}
        <div className="mt-6 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-6">
          <div>
            <button
              type="button"
              className={`${buttonClass("ghost")} mb-3 w-full lg:hidden`}
              aria-expanded={showFilters}
              onClick={() => setShowFilters((open) => !open)}
            >
              {showFilters ? "Hide filters" : "Show filters"}
            </button>
            <div className={showFilters ? "block" : "hidden lg:block"}>
              <ProductFilters
                products={products}
                state={filters}
                onChange={setFilters}
                onReset={() => setFilters(initialFilters)}
              />
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">Showing {visible.length}</p>
            {visible.length === 0 ? (
              <div className="rounded-lg bg-white px-5 py-10 text-center ring-1 ring-line">
                <p className="text-ink">
                  {products.length === 0 ? emptyMessage : "No sample products match these filters."}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  {products.length > 0 ? (
                    <button type="button" className={buttonClass("ghost")} onClick={() => setFilters(initialFilters)}>
                      Reset filters
                    </button>
                  ) : null}
                  <Link href={quoteHref} className={buttonClass("primary")}>
                    Request a quote
                  </Link>
                  <Link href="/#categories" className={buttonClass("navy")}>
                    Back to categories
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
