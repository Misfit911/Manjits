"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { CategoryModal } from "@/components/CategoryModal";
import { categories, getCategory, productCount } from "@/lib/catalog";

export function CategorySection({ initialCategory }: { initialCategory?: string }) {
  const initial = initialCategory && getCategory(initialCategory) ? initialCategory : null;
  const [active, setActive] = useState<string | null>(initial);
  const selected = active ? getCategory(active) : undefined;

  const close = useCallback(() => {
    setActive(null);
    if (window.location.search.includes("category=")) {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  return (
    <section id="categories" className="scroll-mt-32 bg-canvas py-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Shop by category</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            These departments show how a Manjits catalogue could be organised online. They are not a
            verified stock file. Every product inside is a labelled sample.
          </p>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const count = productCount(category.slug);
            return (
              <li key={category.slug}>
                <button
                  type="button"
                  onClick={() => setActive(category.slug)}
                  className="group h-full w-full overflow-hidden rounded-lg bg-white text-left shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:ring-teal"
                >
                  <div className="relative aspect-[4/3] bg-canvas">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width:1280px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-ink">{category.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{category.description}</p>
                    <p className="mt-3 text-sm font-medium text-navy">{count} sample products</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {selected ? <CategoryModal category={selected} onClose={close} /> : null}
    </section>
  );
}
