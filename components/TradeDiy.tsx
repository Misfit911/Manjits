import Image from "next/image";
import { ButtonLink } from "@/components/ui";

export function TradeDiy() {
  return (
<section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
  <Image
    src="/images/home/trade.jpg"
    alt=""
    fill
    sizes="100vw"
    className="object-cover"
  />
  <div className="absolute inset-0 bg-gradient-to-r from-navy/92 via-navy/78 to-navy/35" />
  <div className="relative mx-auto flex w-full max-w-7xl items-center px-4 py-14">
    <div className="max-w-xl tracking-wide">
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Trade &amp; DIY. We&apos;ve Got You Covered.
      </h2>
      <p className="mt-3 text-sm text-white/85 sm:text-base">
        For trade professionals and home projects.
      </p>
      <ButtonLink href="/trade" className="mt-6">
        Get in Touch
      </ButtonLink>
    </div>
  </div>
</section>
  );
}
