import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

export default async function ShopPage({ params }: ShopProps) {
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
