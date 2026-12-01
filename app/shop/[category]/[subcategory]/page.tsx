import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CatalogueBrowser } from "@/components/CatalogueBrowser";
import { allSubcategoryParams, getSubcategory, productsIn } from "@/lib/catalog";

type ShopProps = {
  params: Promise<{ category: string; subcategory: string }>;
};

export function generateStaticParams() {
  return allSubcategoryParams();
}

export async function generateMetadata({ params }: ShopProps): Promise<Metadata> {
  const { category, subcategory } = await params;
  const match = getSubcategory(category, subcategory);
  return { title: match?.subcategory.name ?? "Catalogue" };
}

export default function ShopPage({ params }: ShopProps) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center text-muted">Loading catalogue…</p>}>
      <ShopCatalogue params={params} />
    </Suspense>
  );
}

async function ShopCatalogue({ params }: ShopProps) {
  const { category, subcategory } = await params;
  const match = getSubcategory(category, subcategory);
  if (!match) notFound();

  return (
    <CatalogueBrowser
      products={productsIn(category, subcategory)}
      title={match.subcategory.name}
      description={match.subcategory.description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: match.category.name, href: `/?category=${match.category.slug}` },
        { label: match.subcategory.name },
      ]}
      showQuotePanel={match.category.quoteLed}
      quoteHref={`/quote?department=${match.category.slug}`}
      emptyMessage="No sample products in this subcategory yet."
    />
  );
}
