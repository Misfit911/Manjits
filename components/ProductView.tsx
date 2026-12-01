"use client";

import { ChevronDown, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { QuantitySelector } from "@/components/QuantitySelector";
import { buttonClass } from "@/components/ui";
import { useCart } from "@/context/CartContext";
import { business, illustrativeDeliveryNote } from "@/lib/business";
import { availabilityLabel } from "@/lib/labels";
import { formatGbp, goodsTotals } from "@/lib/money";
import { useDialog } from "@/lib/useDialog";
import type { Product } from "@/lib/types";

export function ProductView({
  product,
  subcategoryDescription,
}: {
  product: Product;
  subcategoryDescription: string;
}) {
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const closeImage = useCallback(() => setImageOpen(false), []);
  const dialogRef = useDialog(imageOpen, closeImage);
  const priced = product.purchaseMode === "priced" && product.priceExVat !== null;
  const incVat = priced ? goodsTotals(product.priceExVat ?? 0).totalIncVat : null;

  function addToBasket() {
    addItem(product.id, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  const specs = [
    { label: "Code", value: product.sku },
    { label: "Brand", value: product.brand },
    { label: "Type", value: product.type },
    { label: "Sold", value: product.unit },
  ];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="lg:sticky lg:top-24">
        <button
          type="button"
          onClick={() => setImageOpen(true)}
          className="relative block aspect-square w-full bg-white ring-1 ring-line"
          aria-label={`Open image of ${product.name}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width:1024px) 560px, 100vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 bg-navy/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            Sample
          </span>
        </button>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{product.sku}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{product.name}</h1>
        {priced ? (
          <p className="mt-4 text-2xl font-semibold text-ink">
            {formatGbp(product.priceExVat ?? 0)}
            <span className="ml-2 text-sm font-medium text-muted">ex VAT · {product.unit}</span>
          </p>
        ) : (
          <p className="mt-4 text-2xl font-semibold text-ink">Price on enquiry</p>
        )}
        {incVat !== null ? (
          <p className="mt-1 text-sm text-muted">{formatGbp(incVat)} inc VAT, sample</p>
        ) : (
          <p className="mt-1 text-sm text-muted">Sold {product.unit}. Ask the branch for a price.</p>
        )}
        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-ink">
          <span
            className={`h-2 w-2 rounded-full ${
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

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          {priced ? (
            <>
              <QuantitySelector value={quantity} onChange={setQuantity} label={`Quantity for ${product.name}`} />
              <button type="button" onClick={addToBasket} className={`${buttonClass("primary")} sm:flex-1`}>
                {added ? "Added to basket" : "Add to basket"}
              </button>
            </>
          ) : (
            <Link href={`/quote?product=${product.id}`} className={`${buttonClass("primary")} sm:flex-1`}>
              Request a quote
            </Link>
          )}
        </div>
        {priced && added ? (
          <button type="button" onClick={openCart} className="mt-3 text-sm font-semibold text-navy hover:underline">
            View basket
          </button>
        ) : null}

        <div className="mt-8 border-t border-line">
          <details open className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xs font-semibold uppercase tracking-wide text-navy [&::-webkit-details-marker]:hidden">
              Overview
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-4 text-sm leading-6 text-ink">
              <p>
                {subcategoryDescription} {product.name} is a sample {product.type.toLowerCase()} from {product.brand}, sold{" "}
                {product.unit}.
              </p>
              <ul className="mt-3 space-y-1">
                {specs.map((spec) => (
                  <li key={spec.label}>
                    <span className="text-muted">{spec.label}: </span>
                    {spec.value}
                  </li>
                ))}
                {product.dimensionsRelevant ? (
                  <li>Size or quantity can be set when you request a quote.</li>
                ) : null}
              </ul>
            </div>
          </details>
          <details className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xs font-semibold uppercase tracking-wide text-navy [&::-webkit-details-marker]:hidden">
              Availability
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-4 text-sm leading-6 text-ink">
              <p>Sample status: {availabilityLabel[product.availability]}.</p>
              <p className="mt-2">
                This is not a live stock figure. Call{" "}
                <a href={`tel:${business.phoneTel}`} className="font-semibold text-navy hover:underline">
                  {business.phoneDisplay}
                </a>{" "}
                to check the Moseley branch before you rely on it.
              </p>
            </div>
          </details>
          <details className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-xs font-semibold uppercase tracking-wide text-navy [&::-webkit-details-marker]:hidden">
              Collection and delivery
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-4 text-sm leading-6 text-ink">
              <p>Collect from {business.addressSingle}.</p>
              <ul className="mt-2 space-y-1">
                {business.openingHours.map((row) => (
                  <li key={row.label}>
                    {row.label}: {row.value}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-muted">{business.hoursNote}</p>
              <p className="mt-2">{illustrativeDeliveryNote}</p>
            </div>
          </details>
        </div>
      </div>

      {imageOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeImage();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            tabIndex={-1}
            className="dialog-panel relative h-[min(80vh,720px)] w-full max-w-3xl bg-white outline-none"
          >
            <button
              type="button"
              onClick={closeImage}
              aria-label="Close image"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center bg-navy text-white"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <Image src={product.image} alt={product.name} fill sizes="720px" className="object-contain" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
