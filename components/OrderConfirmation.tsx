import Link from "next/link";
import { business } from "@/lib/business";
import { formatGbp } from "@/lib/money";
import type { Order } from "@/lib/types";
import { buttonClass } from "@/components/ui";

export function OrderConfirmation({
  order,
  onStartAgain,
}: {
  order: Order;
  onStartAgain: () => void;
}) {
  const delivery = order.fulfilment.method === "delivery";
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-navy">Demonstration only</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Order received in this demo</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        This order was not sent to Manjits and no payment was taken. Reference{" "}
        <strong className="text-ink">{order.reference}</strong>.
      </p>
      <div className="mt-6 rounded-lg bg-white p-5 ring-1 ring-line">
        <h2 className="font-semibold text-ink">Order summary</h2>
        <ul className="mt-4 divide-y divide-line">
          {order.lines.map((line) => (
            <li key={line.productId} className="flex justify-between gap-4 py-3 text-sm">
              <span>
                <span className="block font-medium text-ink">{line.name}</span>
                <span className="text-muted">
                  {line.sku} · Qty {line.quantity} · {formatGbp(line.unitPriceExVat)} ex VAT
                </span>
              </span>
              <span className="font-medium text-ink">{formatGbp(line.lineTotalExVat)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-1 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal (ex VAT)</dt><dd>{formatGbp(order.subtotalExVat)}</dd></div>
          <div className="flex justify-between">
            <dt className="text-muted">Illustrative delivery (ex VAT)</dt>
            <dd>{delivery ? formatGbp(order.deliveryExVat) : "None in this demo"}</dd>
          </div>
          <div className="flex justify-between"><dt className="text-muted">VAT (20%)</dt><dd>{formatGbp(order.vat)}</dd></div>
          <div className="flex justify-between text-base font-semibold text-ink">
            <dt>Total (inc VAT)</dt>
            <dd>{formatGbp(order.totalIncVat)}</dd>
          </div>
        </dl>
      </div>
      <div className="mt-4 rounded-lg bg-white p-5 ring-1 ring-line">
        <h2 className="font-semibold text-ink">{delivery ? "Delivery requested" : "Collection"}</h2>
        {delivery && order.fulfilment.method === "delivery" ? (
          <p className="mt-2 text-sm leading-6 text-ink">
            {order.fulfilment.address}
            <br />
            {order.fulfilment.city}
            <br />
            {order.fulfilment.postcode}
            {order.fulfilment.instructions ? (
              <>
                <br />
                <span className="text-muted">{order.fulfilment.instructions}</span>
              </>
            ) : null}
          </p>
        ) : (
          <p className="mt-2 text-sm leading-6 text-ink">
            {business.name}
            <br />
            {business.addressSingle}
          </p>
        )}
        <p className="mt-3 text-sm text-muted">
          {order.customer.name} · {order.customer.email} · {order.customer.telephone}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("primary")}>Back to the storefront</Link>
        <button type="button" onClick={onStartAgain} className={buttonClass("ghost")}>
          Start another demonstration order
        </button>
      </div>
    </div>
  );
}
