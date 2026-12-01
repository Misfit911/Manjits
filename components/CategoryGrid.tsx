"use client";

import {
  ArrowUpRight,
  Fence,
  Hammer,
  Mountain,
  Paintbrush,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { CategoryModal } from "@/components/CategoryModal";
import { getCategory } from "@/lib/catalog";

const tiles: {
  slug: string;
  title: string;
  line: string;
  icon: LucideIcon;
  image: string;
  position: string;
  frame: string;
  titleClass: string;
}[] = [
  {
    slug: "timber-building",
    title: "Timber & Building",
    line: "Timber, MDF and building materials.",
    icon: Warehouse,
    image: "/images/home/yard.jpg",
    position: "28% 72%",
    frame: "h-64 sm:col-span-2 sm:h-80 lg:col-span-2 lg:row-span-2 lg:h-full",
    titleClass: "text-2xl sm:text-3xl",
  },
  {
    slug: "aggregates-construction",
    title: "Aggregates",
    line: "Sand, gravel and cement.",
    icon: Mountain,
    image: "/images/home/aggregates.jpg",
    position: "center",
    frame: "h-52 sm:h-56 lg:col-span-2 lg:h-full",
    titleClass: "text-lg sm:text-xl",
  },
  {
    slug: "plumbing-hvac",
    title: "Plumbing",
    line: "Pipes, fittings and valves.",
    icon: Wrench,
    image: "/images/fitting.jpg",
    position: "center",
    frame: "h-52 sm:h-56 lg:h-full",
    titleClass: "text-lg",
  },
  {
    slug: "tools-hardware",
    title: "Tools & Hardware",
    line: "Hand tools and hardware.",
    icon: Hammer,
    image: "/images/tools.jpg",
    position: "center",
    frame: "h-52 sm:h-56 lg:h-full",
    titleClass: "text-lg",
  },
  {
    slug: "paint-decorating",
    title: "Paint & Decorating",
    line: "Masonry, fence and shed coatings.",
    icon: Paintbrush,
    image: "/images/paint.jpg",
    position: "center 30%",
    frame: "h-52 sm:h-56 lg:col-span-2 lg:h-full",
    titleClass: "text-lg sm:text-xl",
  },
  {
    slug: "outdoor-landscaping",
    title: "Fencing & Decking",
    line: "Fence panels, decking and posts.",
    icon: Fence,
    image: "/images/fence.jpg",
    position: "center",
    frame: "h-52 sm:col-span-2 sm:h-56 lg:col-span-2 lg:h-full",
    titleClass: "text-lg sm:text-xl",
  },
];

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
    <section id="categories" className="scroll-mt-24 bg-navy-ultra py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-gradient sm:mb-7 sm:text-4xl lg:text-5xl">
  Shop by Category

</h2>
        <p className="mt-1 mb-12 text-lg text-white">Sample departments from the demonstration catalogue.</p>
        <ul className="mt-6 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[12.5rem]">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <li key={tile.slug} className={`relative ${tile.frame}`}>
                <button
                  type="button"
                  onClick={() => setActive(tile.slug)}
                  aria-haspopup="dialog"
                  className="group absolute inset-0 overflow-hidden text-left"
                >
                  <Image
                    src={tile.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    style={{ objectPosition: tile.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/20 transition duration-300 group-hover:from-navy/95 group-hover:via-navy/50" />
                  <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/30 backdrop-blur-sm transition group-hover:bg-teal group-hover:text-navy">
                    <Icon className="h-4 w-4 transition group-hover:opacity-0" aria-hidden />
                    <ArrowUpRight className="absolute h-4 w-4 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className={`block font-semibold uppercase tracking-wide text-white ${tile.titleClass}`}>
                      {tile.title}
                    </span>
                    <span className="mt-1 block text-md text-white/85">{tile.line}</span>
                  </span>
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
