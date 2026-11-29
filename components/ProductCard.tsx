"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { QuantitySelector } from "@/components/QuantitySelector";
import { buttonClass } from "@/components/ui";
import { useCart } from "@/context/CartContext";
import { availabilityLabel } from "@/lib/labels";
import { formatGbp } from "@/lib/money";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const priced = product.purchaseMode === "priced" && product.priceExVat !== null;

  function addToBasket() {
    addItem(product.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-line">
      <div className="relative aspect-[4/3] bg-canvas">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width:1280px) 25vw, (min-width:640px) 50vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded bg-navy/90 px-2 py-1 text-xs font-medium text-white">
          Sample
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold leading-6 text-ink">{product.name}</h3>
        <p className="mt-1 text-xs text-muted">SKU {product.sku}</p>
        {priced ? (
          <p className="mt-3 text-xl font-semibold text-ink">
            {formatGbp(product.priceExVat ?? 0)}
            <span className="ml-2 text-xs font-medium text-muted">EX VAT</span>
          </p>
        ) : (
          <p className="mt-3 text-lg font-semibold text-ink">Price on enquiry</p>
        )}
        <p className="mt-1 text-xs text-muted">
          {product.unit}
          {priced ? " · illustrative price" : " · the team confirms the price"}
        </p>
        <p className="mt-3">
          <span className="rounded-full bg-cyan/15 px-2 py-1 text-xs font-medium text-ink">
            Sample · {availabilityLabel[product.availability]}
          </span>
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          {priced ? (
            <>
              <QuantitySelector value={quantity} onChange={setQuantity} />
              <button type="button" onClick={addToBasket} className={`${buttonClass("primary")} flex-1`}>
                {added ? "Added" : "Add to basket"}
              </button>
            </>
          ) : (
            <Link href={`/quote?product=${product.id}`} className={`${buttonClass("primary")} w-full`}>
              Request a quote
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
