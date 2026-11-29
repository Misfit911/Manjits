import Link from "next/link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-3xl font-semibold text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-muted">That page is not part of this demonstration.</p>
      <Link href="/" className={`${buttonClass("primary")} mt-6`}>
        Back to the storefront
      </Link>
    </div>
  );
}
