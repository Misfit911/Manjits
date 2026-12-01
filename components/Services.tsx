import { MessageSquare, Package, Store, Truck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services: {
  title: string;
  line: string;
  href: string;
  icon: LucideIcon;
  image: string;
  position: string;
}[] = [
  {
    title: "Local Delivery",
    line: "From the Moseley branch.",
    href: "/#visit",
    icon: Truck,
    image: "/images/home/delivery-van.jpg",
    position: "center",
  },
  {
    title: "Trade Counter",
    line: "Talk to the team in person.",
    href: "/trade",
    icon: Store,
    image: "/images/tools.jpg",
    position: "center",
  },
  {
    title: "Product Enquiries",
    line: "Ask about a product or a price.",
    href: "/quote",
    icon: MessageSquare,
    image: "/images/pipe.jpg",
    position: "center",
  },
  {
    title: "Collection",
    line: "Pick up from Alcester Road.",
    href: "/#visit",
    icon: Package,
    image: "/images/home/yard.jpg",
    position: "20% 80%",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 bg-navy-ultra py-8 sm:py-12 lg:py-14  flex flex-col"
    >
      <div id="about" className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight text-gradient sm:mb-5 sm:text-4xl lg:mb-6 lg:text-5xl">
          More Than Building Supplies
        </h2>
        <p className="mb-4 w-full text-base text-white sm:mb-6 sm:text-lg lg:mb-8">
          We also offer the following services:
        </p>

        <ul className="grid flex-1 grid-cols-2 auto-rows-fr gap-1 md:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.title}>
                <Link
                  href={service.href}
                  className="group relative block  w-full aspect-[4/5] overflow-hidden"
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(min-width:768px) 25vw, 50vw"
                    className="object-cover motion-safe:transition motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    style={{ objectPosition: service.position }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/45 to-navy/25 transition group-hover:from-navy/95" />
                  <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 transition group-hover:bg-teal group-hover:text-navy sm:right-3 sm:top-3 sm:h-8 sm:w-8">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-2 sm:p-4">
                    <span className="block text-xs font-semibold uppercase tracking-wide text-white sm:text-base">
                      {service.title}
                    </span>
                    <span className="mt-1 hidden text-xs text-white/85 sm:block sm:text-sm">
                      {service.line}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
