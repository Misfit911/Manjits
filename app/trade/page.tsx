import { Mail, Phone } from "lucide-react";
import { DemoNotice } from "@/components/DemoNotice";
import { ButtonLink } from "@/components/ui";
import { business } from "@/lib/business";

const points = [
  {
    title: "Building materials for professional projects",
    text: "Timber, aggregates and everyday building lines for site work.",
  },
  {
    title: "Plumbing and HVAC supplies",
    text: "Pipes, fittings, valves, sanitary equipment and heating enquiries.",
  },
  {
    title: "Bulk material enquiries",
    text: "Ask for a price when the quantity or specification is not a single pack.",
  },
  {
    title: "Product availability enquiries",
    text: "Check with the counter before you rely on a sample stock label.",
  },
  {
    title: "Collection and delivery options",
    text: "Collect from Moseley or request delivery. Delivery charges in this demo are illustrative.",
  },
  {
    title: "Direct contact with the Manjits team",
    text: "Phone or email the branch, or send a demonstration quote request.",
  },
];

export const metadata = { title: "Trade customers" };

export default function TradePage() {
  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan">Moseley trade counter</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight">Trade customers</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
            Manjits supplies building and plumbing materials to trades working locally. This page
            shows how that conversation could start online. It does not offer trade accounts,
            discounts, credit or a loyalty scheme.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10">
        <DemoNotice />
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {points.map((point) => (
            <li key={point.title} className="rounded-lg bg-white p-5 ring-1 ring-line">
              <h2 className="font-semibold text-ink">{point.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{point.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-4 rounded-lg bg-white p-5 ring-1 ring-line sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm leading-6 text-ink">
            <a href={`tel:${business.phoneTel}`} className="inline-flex items-center gap-2 font-semibold hover:underline">
              <Phone className="h-4 w-4 text-teal" aria-hidden />
              {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="mt-1 flex items-center gap-2 hover:underline">
              <Mail className="h-4 w-4 text-teal" aria-hidden />
              {business.email}
            </a>
          </div>
          <ButtonLink href="/quote?intent=trade">Request trade quote</ButtonLink>
        </div>
      </div>
    </div>
  );
}
