import { Suspense } from "react";
import { CheckoutForm } from "@/components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center text-muted">Loading checkout…</p>}>
      <CheckoutGate searchParams={searchParams} />
    </Suspense>
  );
}

async function CheckoutGate({
  searchParams,
}: {
  searchParams: Promise<{ submitted?: string | string[] }>;
}) {
  const params = await searchParams;
  const value = Array.isArray(params.submitted) ? params.submitted[0] : params.submitted;
  return <CheckoutForm submitted={value === "1"} />;
}
