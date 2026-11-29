import Image from "next/image";
import { ButtonLink } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-navy/75" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan">
          Moseley, Birmingham
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Everything You Need to Build, Fix & Improve.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">
          Your local family-run builders and plumbers merchant in Moseley. Quality materials,
          a helpful trade counter, and collection or delivery.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/#featured">Explore products</ButtonLink>
          <ButtonLink href="/#categories" variant="outline">
            Shop categories
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
