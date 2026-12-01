import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HomeProductRail } from "@/components/home/HomeProductRail";
import { featuredProducts } from "@/lib/catalog";

export function FeaturedProducts() {
  const products = featuredProducts().slice(0, 6);

  return (
    <section
      id="featured"
      className="flex scroll-mt-24 flex-col justify-center bg-navy-ultra py-8 sm:min-h-0 sm:justify-start sm:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-gradient sm:mb-7 sm:text-4xl lg:text-5xl">
          Popular Products
        </h2>

        <div className="mb-2 flex flex-col gap-3 sm:gap-4">
          <p className="w-full text-base text-white sm:text-lg">Sample prices and stock.</p>

          <Link
            href="/#categories"
            className="inline-flex shrink-0 items-center gap-1 self-end text-lg font-semibold text-gradient hover:text-white"
          >
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <HomeProductRail products={products} />
      </div>
    </section>
  );
}
