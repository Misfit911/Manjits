import { ButtonLink } from "@/components/ui";

export function TradeDiy() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-2">
        <div className="rounded-lg bg-navy px-6 py-8 text-white">
          <h2 className="text-2xl font-semibold">Trade customers</h2>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Building materials for professional projects, plumbing and HVAC supplies, and a direct
            line to the Manjits team for bulk and availability enquiries.
          </p>
          <ButtonLink href="/trade" className="mt-6">
            Trade customers
          </ButtonLink>
        </div>
        <div className="rounded-lg bg-canvas px-6 py-8 ring-1 ring-line">
          <h2 className="text-2xl font-semibold text-ink">DIY customers</h2>
          <p className="mt-3 text-sm leading-6 text-muted">
            The counter also serves people improving their own home. Browse the sample catalogue,
            collect from Moseley, or ask for a price when the quantity depends on the job.
          </p>
          <ButtonLink href="/#categories" variant="navy" className="mt-6">
            Shop categories
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
