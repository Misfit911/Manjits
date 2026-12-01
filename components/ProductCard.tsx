"use client";

import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { productPath } from "@/lib/catalog";
import { availabilityLabel } from "@/lib/labels";
import { formatGbp } from "@/lib/money";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const priced = product.purchaseMode === "priced" && product.priceExVat !== null;
  const href = productPath(product);

  function addToBasket() {
    addItem(product.id, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="flex aspect-[9/16] w-full flex-col overflow-hidden bg-white ">
      <Link href={href} aria-label={product.name} className="relative min-h-0 flex-1 bg-canvas">
        <Image
          src={product.image}
          alt=""
          fill
          sizes="(min-width:1280px) 220px, 45vw"
          className="object-cover"
        />
        <span className="absolute left-2 top-2 bg-navy/85 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
          Sample
        </span>
      </Link>
      <div className="p-2.5">
        <h3 className="line-clamp-2 text-sm font-semibold leading-4 text-ink">
          <Link href={href} className="hover:text-navy">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="min-w-0">
            {priced ? (
              <p className="truncate text-sm font-semibold text-ink">
                {formatGbp(product.priceExVat ?? 0)}
                <span className="ml-1 text-[10px] font-medium text-muted">ex VAT</span>
              </p>
            ) : (
              <p className="truncate text-xs font-semibold text-ink">Price on enquiry</p>
            )}
            <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-muted">
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                  product.availability === "in_stock"
                    ? "bg-teal"
                    : product.availability === "low_stock"
                      ? "bg-cyan"
                      : "bg-muted"
                }`}
                aria-hidden
              />
              Sample · {availabilityLabel[product.availability]}
            </p>
          </div>
          {priced ? (
            <button
              type="button"
              onClick={addToBasket}
              aria-label={added ? "Added to basket" : `Add ${product.name} to basket`}
              className="grid h-8 w-8 shrink-0 place-items-center bg-teal text-navy transition hover:bg-cyan"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden />
            </button>
          ) : (
            <Link
              href={`/quote?product=${product.id}`}
              aria-label={`Request a quote for ${product.name}`}
              className="grid h-8 w-8 shrink-0 place-items-center bg-teal text-navy transition hover:bg-cyan"
            >
              <ShoppingCart className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
