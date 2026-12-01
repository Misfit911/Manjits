import Image from "next/image";
import { ButtonLink } from "@/components/ui";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden sm:min-h-[36rem] lg:min-h-[40rem]">
      <Image
        src="/images/home/yard.jpg"
        alt="Timber stacked in a merchant yard"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_45%]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/45 to-navy/15" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-10 sm:items-center sm:py-20">
        <div className="max-w-xl tracking-wide">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building Supplies Made Simple.
          </h1>
          <p className="mt-4 max-w-md text-base text-white/90 sm:text-lg">
            Your local builders&apos; and plumbers&apos; merchant in Moseley.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/#featured">Shop Products</ButtonLink>
            <ButtonLink href="/#categories" variant="outline">
              Explore Categories
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
