"use client";

import { Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { QuantitySelector } from "@/components/QuantitySelector";
import { buttonClass } from "@/components/ui";
import { useCart } from "@/context/CartContext";
import { formatGbp } from "@/lib/money";
import { useDialog } from "@/lib/useDialog";

export function ShoppingCartDrawer() {
  const {
    isOpen,
    closeCart,
    entries,
    setQuantity,
    removeItem,
    subtotalExVat,
    vat,
    totalIncVat,
  } = useCart();
  const pathname = usePathname();
  const ref = useDialog(isOpen, closeCart);

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-navy/50"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeCart();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="basket-title"
        tabIndex={-1}
        className="drawer-panel flex h-full w-full max-w-md flex-col bg-white shadow-xl outline-none"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-4">
          <h2 id="basket-title" className="text-lg font-semibold text-ink">
            Basket
          </h2>
          <button type="button" onClick={closeCart} className="rounded-md p-2 hover:bg-canvas" aria-label="Close basket">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <DemoNotice compact />
          {entries.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-ink">Your basket is empty.</p>
              <Link href="/#categories" className={`${buttonClass("primary")} mt-4`}>
                Browse categories
              </Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-4">
              {entries.map((entry) => (
                <li key={entry.product.id} className="flex gap-3 border-b border-line pb-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-canvas">
                    <Image src={entry.product.image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-5 text-ink">{entry.product.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {formatGbp(entry.product.priceExVat ?? 0)} ex VAT
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantitySelector
                        value={entry.quantity}
                        label={`Quantity for ${entry.product.name}`}
                        onChange={(quantity) => setQuantity(entry.product.id, quantity)}
                      />
                      <p className="text-sm font-semibold text-ink">{formatGbp(entry.lineTotalExVat)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(entry.product.id)}
                      className="mt-2 inline-flex items-center gap-1 text-sm text-navy hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {entries.length > 0 ? (
          <div className="border-t border-line px-4 py-4">
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal (ex VAT)</dt>
                <dd className="font-medium text-ink">{formatGbp(subtotalExVat)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">VAT (20%)</dt>
                <dd className="font-medium text-ink">{formatGbp(vat)}</dd>
              </div>
              <div className="flex justify-between text-base">
                <dt className="font-semibold text-ink">Total (inc VAT)</dt>
                <dd className="font-semibold text-ink">{formatGbp(totalIncVat)}</dd>
              </div>
            </dl>
            <p className="mt-2 text-xs leading-5 text-muted">
              VAT is on the goods only. Delivery is chosen at checkout.
            </p>
            <div className="mt-4 grid gap-2">
              <Link href="/checkout" className={buttonClass("primary")}>
                Proceed to checkout
              </Link>
              <button type="button" onClick={closeCart} className={buttonClass("ghost")}>
                Continue shopping
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
