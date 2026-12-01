"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/types";

export function HomeProductRail({ products }: { products: Product[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 0);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, products]);

  const move = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative mt-6">
      <RailButton
        label="Previous products"
        direction="left"
        active={canLeft}
        onClick={() => move(-1)}
      />
      <ul
        ref={scroller}
        className="flex gap-3 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product) => (
          <li key={product.id} className="w-[13.75rem] shrink-0">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <RailButton
        label="Next products"
        direction="right"
        active={canRight}
        onClick={() => move(1)}
      />
    </div>
  );
}

function RailButton({
  label,
  direction,
  active,
  onClick,
}: {
  label: string;
  direction: "left" | "right";
  active: boolean;
  onClick: () => void;
}) {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={!active}
      onClick={onClick}
      className={`absolute top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center bg-cyan text-white transition enabled:hover:bg-navy-mid disabled:cursor-default disabled:bg-line disabled:text-muted ${
        direction === "left" ? "-left-3" : "-right-3"
      }`}
    >
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  );
}
