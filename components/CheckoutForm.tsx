"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { OrderConfirmation } from "@/components/OrderConfirmation";
import { buttonClass, fieldClass, labelClass } from "@/components/ui";
import { useCart } from "@/context/CartContext";
import { business, illustrativeDeliveryNote } from "@/lib/business";
import { ORDER_STORAGE_KEY } from "@/lib/labels";
import { checkoutTotals, formatGbp, ILLUSTRATIVE_DELIVERY_EX_VAT } from "@/lib/money";
import type { Order } from "@/lib/types";
import { isValidEmail, isValidPhone, isValidPostcode, makeReference } from "@/lib/validation";

const steps = ["Your details", "Collection or delivery", "Review", "Complete"];

type FormState = {
  name: string;
  email: string;
  telephone: string;
  method: "collection" | "delivery";
  address: string;
  city: string;
  postcode: string;
  instructions: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  telephone: "",
  method: "collection",
  address: "",
  city: "",
  postcode: "",
  instructions: "",
};

function readOrder() {
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Order) : null;
  } catch {
    return null;
  }
}

export function CheckoutForm({ submitted }: { submitted: boolean }) {
  const router = useRouter();
  const cart = useCart();
  const [order, setOrder] = useState<Order | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setOrder(submitted ? readOrder() : null);
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  if (!cart.ready || !loaded) {
    return <p className="px-4 py-16 text-center text-muted">Loading checkout…</p>;
  }

  if (order) {
    return (
      <OrderConfirmation
        order={order}
        onStartAgain={() => {
          sessionStorage.removeItem(ORDER_STORAGE_KEY);
          setOrder(null);
          router.push("/checkout");
        }}
      />
    );
  }

  if (cart.entries.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-ink">Your basket is empty</h1>
        <p className="mt-2 text-sm text-muted">Add a priced sample before checkout.</p>
        <Link href="/#categories" className={`${buttonClass("primary")} mt-6`}>
          Browse categories
        </Link>
      </div>
    );
  }

  const totals = checkoutTotals(cart.subtotalExVat, form.method === "delivery");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validate(targetStep: number) {
    const next: Record<string, string> = {};
    if (targetStep >= 1) {
      if (form.name.trim().length < 2) next.name = "Enter your full name.";
      if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
      if (!isValidPhone(form.telephone)) next.telephone = "Enter a UK telephone number.";
    }
    if (targetStep >= 2 && form.method === "delivery") {
      if (form.address.trim().length < 5) next.address = "Enter the delivery address.";
      if (form.city.trim().length < 2) next.city = "Enter the town or city.";
      if (!isValidPostcode(form.postcode)) next.postcode = "Enter a UK postcode.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (!validate(step)) return;
    setStep((current) => Math.min(4, current + 1));
  }

  function complete() {
    if (!validate(1)) {
      setStep(1);
      return;
    }
    if (!validate(2)) {
      setStep(2);
      return;
    }
    const created: Order = {
      reference: makeReference("MJ"),
      createdAt: new Date().toISOString(),
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        telephone: form.telephone.trim(),
      },
      fulfilment:
        form.method === "delivery"
          ? {
              method: "delivery",
              address: form.address.trim(),
              city: form.city.trim(),
              postcode: form.postcode.trim().toUpperCase(),
              instructions: form.instructions.trim(),
            }
          : { method: "collection" },
      lines: cart.entries.map((entry) => ({
        productId: entry.product.id,
        name: entry.product.name,
        sku: entry.product.sku,
        quantity: entry.quantity,
        unitPriceExVat: entry.product.priceExVat ?? 0,
        lineTotalExVat: entry.lineTotalExVat,
      })),
      subtotalExVat: totals.subtotalExVat,
      deliveryExVat: totals.deliveryExVat,
      vat: totals.vat,
      totalIncVat: totals.totalIncVat,
      demonstration: true,
    };
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(created));
    cart.clear();
    setOrder(created);
    router.replace("/checkout?submitted=1");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-navy">Demonstration checkout</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Checkout</h1>
      <p className="mt-2 text-sm leading-6 text-muted">
        No payment is taken and nothing is sent to the store.
      </p>
      <div className="mt-4">
        <DemoNotice />
      </div>
      <ol className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {steps.map((label, index) => {
          const number = index + 1;
          const current = step === number;
          const done = step > number;
          return (
            <li key={label}>
              <button
                type="button"
                disabled={!done}
                onClick={() => setStep(number)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                  current ? "bg-navy text-white" : done ? "bg-white text-navy ring-1 ring-teal" : "bg-white text-muted ring-1 ring-line"
                }`}
              >
                <span className="font-semibold">{number}.</span> {label}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-6 rounded-lg bg-white p-5 ring-1 ring-line">
        {step === 1 ? (
          <div className="grid gap-4">
            <Field label="Full name" error={errors.name} id="name">
              <input id="name" value={form.name} onChange={(event) => update("name", event.target.value)} className={fieldClass} autoComplete="name" aria-invalid={Boolean(errors.name)} />
            </Field>
            <Field label="Email address" error={errors.email} id="email">
              <input id="email" type="email" value={form.email} onChange={(event) => update("email", event.target.value)} className={fieldClass} autoComplete="email" aria-invalid={Boolean(errors.email)} />
            </Field>
            <Field label="Telephone number" error={errors.telephone} id="telephone">
              <input id="telephone" type="tel" value={form.telephone} onChange={(event) => update("telephone", event.target.value)} className={fieldClass} autoComplete="tel" aria-invalid={Boolean(errors.telephone)} />
            </Field>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-4">
            <fieldset>
              <legend className={labelClass}>Fulfilment</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={`rounded-md border p-4 ${form.method === "collection" ? "border-teal bg-cyan/10" : "border-line"}`}>
                  <input type="radio" name="method" className="mr-2 accent-teal" checked={form.method === "collection"} onChange={() => update("method", "collection")} />
                  <span className="font-semibold text-ink">Collect from Manjits</span>
                  <span className="mt-2 block text-sm leading-6 text-muted">
                    {business.name}, {business.addressSingle}. No illustrative delivery charge is added.
                  </span>
                </label>
                <label className={`rounded-md border p-4 ${form.method === "delivery" ? "border-teal bg-cyan/10" : "border-line"}`}>
                  <input type="radio" name="method" className="mr-2 accent-teal" checked={form.method === "delivery"} onChange={() => update("method", "delivery")} />
                  <span className="font-semibold text-ink">Request delivery</span>
                  <span className="mt-2 block text-sm leading-6 text-muted">{illustrativeDeliveryNote}</span>
                </label>
              </div>
            </fieldset>
            {form.method === "delivery" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Address" error={errors.address} id="address">
                    <input id="address" value={form.address} onChange={(event) => update("address", event.target.value)} className={fieldClass} autoComplete="street-address" aria-invalid={Boolean(errors.address)} />
                  </Field>
                </div>
                <Field label="Town or city" error={errors.city} id="city">
                  <input id="city" value={form.city} onChange={(event) => update("city", event.target.value)} className={fieldClass} autoComplete="address-level2" aria-invalid={Boolean(errors.city)} />
                </Field>
                <Field label="Postcode" error={errors.postcode} id="postcode">
                  <input id="postcode" value={form.postcode} onChange={(event) => update("postcode", event.target.value)} className={fieldClass} autoComplete="postal-code" aria-invalid={Boolean(errors.postcode)} />
                </Field>
                <div className="sm:col-span-2">
                  <label htmlFor="instructions" className={labelClass}>Delivery instructions (optional)</label>
                  <textarea id="instructions" value={form.instructions} onChange={(event) => update("instructions", event.target.value)} className={fieldClass} rows={3} />
                </div>
              </div>
            ) : (
              <p className="text-sm leading-6 text-ink">
                {business.name}<br />{business.addressSingle}
              </p>
            )}
          </div>
        ) : null}

        {step === 3 || step === 4 ? (
          <div>
            <h2 className="font-semibold text-ink">{step === 4 ? "Complete the demonstration" : "Review your order"}</h2>
            <ul className="mt-4 divide-y divide-line">
              {cart.entries.map((entry) => (
                <li key={entry.product.id} className="flex justify-between gap-4 py-3 text-sm">
                  <span>
                    <span className="block font-medium">{entry.product.name}</span>
                    <span className="text-muted">Qty {entry.quantity}</span>
                  </span>
                  <span>{formatGbp(entry.lineTotalExVat)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 text-sm">
              <div className="flex justify-between"><dt className="text-muted">Subtotal (ex VAT)</dt><dd>{formatGbp(totals.subtotalExVat)}</dd></div>
              <div className="flex justify-between">
                <dt className="text-muted">Illustrative delivery (ex VAT)</dt>
                <dd>{form.method === "delivery" ? formatGbp(ILLUSTRATIVE_DELIVERY_EX_VAT) : "None in this demo"}</dd>
              </div>
              <div className="flex justify-between"><dt className="text-muted">VAT (20%)</dt><dd>{formatGbp(totals.vat)}</dd></div>
              <div className="flex justify-between text-base font-semibold"><dt>Total (inc VAT)</dt><dd>{formatGbp(totals.totalIncVat)}</dd></div>
            </dl>
            <p className="mt-3 text-sm leading-6 text-muted">
              {form.method === "delivery"
                ? `Delivery to ${form.address}, ${form.city}, ${form.postcode}. ${illustrativeDeliveryNote}`
                : `Collection from ${business.addressSingle}.`}
            </p>
            {step === 4 ? (
              <p className="mt-4 rounded-md bg-canvas px-3 py-2 text-sm leading-6 text-ink">
                Completing this step creates a demonstration reference only. It does not place a live order with Manjits.
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-between gap-3">
          {step > 1 ? (
            <button type="button" className={buttonClass("ghost")} onClick={() => setStep((current) => current - 1)}>
              Back
            </button>
          ) : (
            <Link href="/#categories" className={buttonClass("ghost")}>Continue shopping</Link>
          )}
          {step < 4 ? (
            <button type="button" className={buttonClass("primary")} onClick={goNext}>
              Continue
            </button>
          ) : (
            <button type="button" className={buttonClass("primary")} onClick={complete}>
              Complete demonstration order
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
