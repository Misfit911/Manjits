"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { QuoteConfirmation } from "@/components/QuoteConfirmation";
import { buttonClass, fieldClass, labelClass } from "@/components/ui";
import { business } from "@/lib/business";
import { QUOTE_STORAGE_KEY } from "@/lib/labels";
import type { Product, QuoteEnquiry } from "@/lib/types";
import { isValidEmail, isValidPhone, isValidPostcode, makeReference } from "@/lib/validation";

type QuoteFormProps = {
  product: Product | null;
  intent: string | null;
  departmentName: string | null;
  submitted: boolean;
};

export function QuoteForm({ product, intent, departmentName, submitted }: QuoteFormProps) {
  const router = useRouter();
  const showDimensions = !product || product.purchaseMode === "quote";
  const dimensionsRequired = Boolean(product?.dimensionsRelevant);
  const [enquiry, setEnquiry] = useState<QuoteEnquiry | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [requirements, setRequirements] = useState(
    product ? `${product.name} (${product.sku})` : "",
  );
  const [dimensions, setDimensions] = useState("");
  const [quantity, setQuantity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!submitted) {
        setEnquiry(null);
        setLoaded(true);
        return;
      }
      try {
        const raw = sessionStorage.getItem(QUOTE_STORAGE_KEY);
        setEnquiry(raw ? (JSON.parse(raw) as QuoteEnquiry) : null);
      } catch {
        setEnquiry(null);
      }
      setLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  const title =
    intent === "trade"
      ? "Request a trade quote"
      : product
        ? `Request a quote — ${product.name}`
        : departmentName
          ? `Request a quote — ${departmentName}`
          : "Request a quote";

  if (!loaded) {
    return <p className="px-4 py-16 text-center text-muted">Loading enquiry…</p>;
  }

  if (enquiry) {
    return (
      <QuoteConfirmation
        enquiry={enquiry}
        onStartAgain={() => {
          sessionStorage.removeItem(QUOTE_STORAGE_KEY);
          setEnquiry(null);
          const next = enquiry.productId
            ? `/quote?product=${enquiry.productId}`
            : enquiry.intent === "trade"
              ? "/quote?intent=trade"
              : "/quote";
          router.push(next);
        }}
      />
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-ink">No enquiry stored in this browser</h1>
        <Link href="/quote" className={`${buttonClass("primary")} mt-6`}>
          Start an enquiry
        </Link>
      </div>
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your full name.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(telephone)) next.telephone = "Enter a UK telephone number.";
    if (requirements.trim().length < 3) next.requirements = "Describe what you need.";
    if (dimensionsRequired && dimensions.trim().length < 2) {
      next.dimensions = "Enter the section, size or dimensions.";
    }
    if (quantity.trim().length < 1) next.quantity = "Enter an estimated quantity.";
    if (!isValidPostcode(postcode)) next.postcode = "Enter a UK postcode.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const created: QuoteEnquiry = {
      reference: makeReference("MQ"),
      createdAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      requirements: requirements.trim(),
      dimensions: dimensions.trim(),
      quantity: quantity.trim(),
      postcode: postcode.trim().toUpperCase(),
      instructions: instructions.trim(),
      productId: product?.id,
      productName: product?.name,
      intent: intent ?? undefined,
      demonstration: true,
    };
    sessionStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(created));
    setEnquiry(created);
    router.replace("/quote?submitted=1");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-navy">Demonstration enquiry</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-2 text-sm leading-6 text-muted">
        Use this when the price depends on size, quantity or specification. Nothing is emailed to{" "}
        <a href={`mailto:${business.email}`} className="font-medium text-navy underline">{business.email}</a>.
      </p>
      <div className="mt-4">
        <DemoNotice />
      </div>
      <form onSubmit={submit} className="mt-6 grid gap-4 rounded-lg bg-white p-5 ring-1 ring-line" noValidate>
        <Field id="quote-name" label="Full name" error={errors.name}>
          <input id="quote-name" value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} autoComplete="name" />
        </Field>
        <Field id="quote-email" label="Email address" error={errors.email}>
          <input id="quote-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} autoComplete="email" />
        </Field>
        <Field id="quote-phone" label="Telephone number" error={errors.telephone}>
          <input id="quote-phone" type="tel" value={telephone} onChange={(event) => setTelephone(event.target.value)} className={fieldClass} autoComplete="tel" />
        </Field>
        <Field id="quote-requirements" label="What you need" error={errors.requirements}>
          <textarea
            id="quote-requirements"
            value={requirements}
            onChange={(event) => setRequirements(event.target.value)}
            className={fieldClass}
            rows={4}
            placeholder={intent === "trade" ? "Materials, sizes and what the job needs" : "Product or material requirements"}
          />
        </Field>
        {showDimensions ? (
          <Field
            id="quote-dimensions"
            label={dimensionsRequired ? "Dimensions or section" : "Dimensions or section (optional)"}
            error={errors.dimensions}
          >
            <input
              id="quote-dimensions"
              value={dimensions}
              onChange={(event) => setDimensions(event.target.value)}
              className={fieldClass}
              placeholder="e.g. 19 × 50mm, 2.4m lengths"
            />
          </Field>
        ) : null}
        <Field id="quote-quantity" label="Estimated quantity" error={errors.quantity}>
          <input
            id="quote-quantity"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className={fieldClass}
            placeholder="e.g. 20 lengths or 2 bulk bags"
          />
        </Field>
        <Field id="quote-postcode" label="Delivery postcode" error={errors.postcode}>
          <input id="quote-postcode" value={postcode} onChange={(event) => setPostcode(event.target.value)} className={fieldClass} autoComplete="postal-code" />
        </Field>
        <div>
          <label htmlFor="quote-notes" className={labelClass}>Additional instructions (optional)</label>
          <textarea id="quote-notes" value={instructions} onChange={(event) => setInstructions(event.target.value)} className={fieldClass} rows={3} />
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className={buttonClass("primary")}>Submit demonstration enquiry</button>
          <Link href="/#categories" className={buttonClass("ghost")}>Continue shopping</Link>
        </div>
      </form>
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
      {error ? <p className="mt-1 text-sm text-red-700" role="alert">{error}</p> : null}
    </div>
  );
}
