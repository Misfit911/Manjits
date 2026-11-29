import { Suspense } from "react";
import { CategorySection } from "@/components/CategoryGrid";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { TradeDiy } from "@/components/TradeDiy";
import { VisitStore } from "@/components/VisitStore";
import { WhyManjits } from "@/components/WhyManjits";

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  return (
    <>
      <Hero />
      <Suspense fallback={<CategorySection />}>
        <CategoryFromQuery searchParams={searchParams} />
      </Suspense>
      <FeaturedProducts />
      <WhyManjits />
      <TradeDiy />
      <Services />
      <VisitStore />
    </>
  );
}

async function CategoryFromQuery({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const params = await searchParams;
  const value = Array.isArray(params.category) ? params.category[0] : params.category;
  return <CategorySection initialCategory={value} />;
}
