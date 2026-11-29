import Link from "next/link";
import { business } from "@/lib/business";
import type { QuoteEnquiry } from "@/lib/types";
import { buttonClass } from "@/components/ui";

export function QuoteConfirmation({
  enquiry,
  onStartAgain,
}: {
  enquiry: QuoteEnquiry;
  onStartAgain: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-navy">Demonstration only</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">Enquiry noted in this demo</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        This enquiry was not sent to Manjits. Reference{" "}
        <strong className="text-ink">{enquiry.reference}</strong>. Call{" "}
        <a href={`tel:${business.phoneTel}`} className="font-medium text-navy underline">
          {business.phoneDisplay}
        </a>{" "}
        if you need the trade counter today.
      </p>
      <dl className="mt-6 space-y-3 rounded-lg bg-white p-5 text-sm ring-1 ring-line">
        <Row label="Name" value={enquiry.name} />
        <Row label="Email" value={enquiry.email} />
        <Row label="Telephone" value={enquiry.telephone} />
        {enquiry.productName ? <Row label="Product" value={enquiry.productName} /> : null}
        <Row label="Requirements" value={enquiry.requirements} />
        {enquiry.dimensions ? <Row label="Dimensions" value={enquiry.dimensions} /> : null}
        <Row label="Estimated quantity" value={enquiry.quantity} />
        <Row label="Delivery postcode" value={enquiry.postcode} />
        {enquiry.instructions ? <Row label="Instructions" value={enquiry.instructions} /> : null}
      </dl>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className={buttonClass("primary")}>Back to the storefront</Link>
        <button type="button" onClick={onStartAgain} className={buttonClass("ghost")}>
          Start another enquiry
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-wrap font-medium text-ink">{value}</dd>
    </div>
  );
}
