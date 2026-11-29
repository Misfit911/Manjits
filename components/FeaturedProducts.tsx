import { ProductCard } from "@/components/ProductCard";
import { featuredProducts } from "@/lib/catalog";

export function FeaturedProducts() {
  const products = featuredProducts();
  return (
    <section id="featured" className="scroll-mt-32 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Featured products</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          A short selection of priced samples. Prices and stock labels are for this demonstration only.
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
