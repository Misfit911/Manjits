import type { Metadata } from "next";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoNotice } from "@/components/DemoNotice";
import { ProductCard } from "@/components/ProductCard";
import { ProductView } from "@/components/ProductView";
import { allProductParams, getProduct, getSubcategory, relatedProducts } from "@/lib/catalog";

type ProductPageProps = {
  params: Promise<{ category: string; subcategory: string; product: string }>;
};

export function generateStaticParams() {
  return allProductParams();
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { category, subcategory, product: productId } = await params;
  const product = getProduct(productId);
  if (
    !product ||
    product.categorySlug !== category ||
    product.subcategorySlug !== subcategory
  ) {
    return { title: "Product" };
  }
  const description = `${product.name}. Sample ${product.type.toLowerCase()} from Manjits Limited in Moseley.`;
  return {
    title: product.name,
    description,
    openGraph: {
      title: product.name,
      description,
      images: [product.image],
    },
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<p className="px-4 py-16 text-center text-muted">Loading product…</p>}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { category, subcategory, product: productId } = await params;
  const product = getProduct(productId);
  const match = getSubcategory(category, subcategory);
  if (
    !product ||
    !match ||
    product.categorySlug !== category ||
    product.subcategorySlug !== subcategory
  ) {
    notFound();
  }

  const related = relatedProducts(product);
  const listingHref = `/shop/${match.category.slug}/${match.subcategory.slug}`;

  return (
    <div className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-navy">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <Link href={`/?category=${match.category.slug}`} className="hover:text-navy">
                {match.category.name}
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <Link href={listingHref} className="hover:text-navy">
                {match.subcategory.name}
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <span className="font-medium text-ink">{product.name}</span>
            </li>
          </ol>
        </nav>

        <Link
          href={listingHref}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide text-navy hover:underline"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
          {match.subcategory.name}
        </Link>

        <div className="mt-6">
          <DemoNotice />
        </div>
        <div className="mt-6">
          <ProductView product={product} subcategoryDescription={match.subcategory.description} />
        </div>

        {related.length > 0 ? (
          <section className="mt-14">
            <h2 className="text-xl font-semibold text-ink">Related products</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
              {related.map((item) => (
                <li key={item.id}>
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
