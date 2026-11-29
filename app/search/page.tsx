import { Suspense } from "react";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { searchProducts } from "@/lib/catalog";

export const metadata = { title: "Search" };

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center text-muted">Searching the sample catalogue…</p>}>
      <SearchResults searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = raw?.trim() ?? "";
  if (!query) {
    return (
      <CatalogueBrowser
        products={[]}
        title="Search the catalogue"
        description="Enter a product, brand or code in the search bar."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
        emptyMessage="Type a product, brand or SKU to see sample results."
      />
    );
  }
  const products = searchProducts(query);
  return (
    <CatalogueBrowser
      products={products}
      title={`Results for “${query}”`}
      description="Matches from the demonstration catalogue. Prices and stock are samples."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      emptyMessage={`No sample products match “${query}”.`}
    />
  );
}
