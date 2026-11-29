import { Hammer, MessageSquare, Package, Store, Truck, Warehouse } from "lucide-react";

const points = [
  {
    icon: Warehouse,
    title: "Local, independent merchant",
    text: "A family-run builders’ and plumbers’ merchant on Alcester Road, not a national chain.",
  },
  {
    icon: Package,
    title: "Practical building and plumbing supplies",
    text: "Timber, plumbing and other building materials for the jobs coming through the door.",
  },
  {
    icon: Hammer,
    title: "Helpful trade counter",
    text: "Talk to the team about what you need, including when a line has to be checked.",
  },
  {
    icon: Store,
    title: "Collection in Moseley",
    text: "Collect from 304–310 Alcester Road when the counter is open.",
  },
  {
    icon: Truck,
    title: "Delivery convenience",
    text: "Delivery is part of the service. Charges in this demo are illustrative only.",
  },
  {
    icon: MessageSquare,
    title: "Product enquiries",
    text: "Ask about availability, bulk materials and special sizes before you buy.",
  },
];

export function WhyManjits() {
  return (
    <section id="about" className="scroll-mt-32 bg-canvas py-14">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Why shop with Manjits?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          The same local counter, with a clearer way to browse, enquire and place a demonstration order.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <li key={point.title} className="rounded-lg bg-white p-5 ring-1 ring-line">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-navy text-teal">
                <point.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold text-ink">{point.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
