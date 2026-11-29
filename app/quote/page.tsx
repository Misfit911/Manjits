import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { getCategory, getProduct } from "@/lib/catalog";

export const metadata = { title: "Request a quote" };

export default function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{
    product?: string | string[];
    intent?: string | string[];
    department?: string | string[];
    submitted?: string | string[];
  }>;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center text-muted">Loading enquiry…</p>}>
      <QuoteGate searchParams={searchParams} />
    </Suspense>
  );
}

function first(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

async function QuoteGate({
  searchParams,
}: {
  searchParams: Promise<{
    product?: string | string[];
    intent?: string | string[];
    department?: string | string[];
    submitted?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const productId = first(params.product);
  const department = first(params.department);
  return (
    <QuoteForm
      product={productId ? getProduct(productId) ?? null : null}
      intent={first(params.intent) ?? null}
      departmentName={department ? getCategory(department)?.name ?? null : null}
      submitted={first(params.submitted) === "1"}
    />
  );
}
