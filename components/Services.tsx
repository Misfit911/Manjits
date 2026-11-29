import { Check } from "lucide-react";

const established = [
  {
    title: "Trade counter service",
    text: "Serve customers in person at the Moseley branch.",
  },
  {
    title: "Building and plumbing supplies",
    text: "Timber, plumbing and other building materials.",
  },
  {
    title: "Delivery service",
    text: "Delivery is available. This demo does not state a radius, timetable or real tariff.",
  },
  {
    title: "Customer product enquiries",
    text: "Phone, email or the quotation form to ask about a product.",
  },
];

const proposed = [
  {
    title: "Timber cutting",
    text: "Cutting to length as an online request.",
  },
  {
    title: "Special sourcing",
    text: "Finding a product that is not in the usual range.",
  },
  {
    title: "Specialist preparation",
    text: "Extra preparation before collection or delivery.",
  },
];

export function Services() {
  return (
    <section className="bg-canvas py-14" aria-labelledby="services-heading">
      <div className="mx-auto max-w-7xl px-4">
        <h2 id="services-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Services
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">Established</h3>
            <ul className="mt-4 space-y-3">
              {established.map((item) => (
                <li key={item.title} className="rounded-lg bg-white p-4 ring-1 ring-line">
                  <p className="flex items-center gap-2 font-semibold text-ink">
                    <Check className="h-4 w-4 text-teal" aria-hidden />
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">Proposed</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Shown as possible online features. Not confirmed as current Manjits services.
            </p>
            <ul className="mt-4 space-y-3">
              {proposed.map((item) => (
                <li key={item.title} className="rounded-lg border border-dashed border-navy/30 bg-white p-4">
                  <p className="font-semibold text-ink">
                    <span className="mr-2 rounded bg-cyan/20 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-navy">
                      Proposed
                    </span>
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
