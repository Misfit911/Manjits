import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { buttonClass } from "@/components/ui";

export function VisitStore() {
  return (
    <section id="visit" className="scroll-mt-32 bg-white py-14">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Visit our store</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            The trade counter is on Alcester Road in Moseley.
          </p>
          <address className="mt-6 space-y-3 text-sm not-italic text-ink">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
              <span>
                {business.name}
                <br />
                {business.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </span>
            </p>
            <p>
              <a href={`tel:${business.phoneTel}`} className="inline-flex items-center gap-2 font-medium hover:underline">
                <Phone className="h-4 w-4 text-teal" aria-hidden />
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${business.email}`} className="inline-flex items-center gap-2 font-medium hover:underline">
                <Mail className="h-4 w-4 text-teal" aria-hidden />
                {business.email}
              </a>
            </p>
          </address>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className={`${buttonClass("navy")} mt-6`}
          >
            Google Maps directions
          </a>
        </div>
        <div className="rounded-lg bg-canvas p-6 ring-1 ring-line">
          <h3 className="font-semibold text-ink">Opening hours</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {business.openingHours.map((row) => (
              <li key={row.label} className="flex justify-between gap-4 border-b border-line py-2">
                <span className="text-ink">{row.label}</span>
                <span className="font-medium text-ink">{row.value}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted">{business.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}
