import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { business } from "@/lib/business";

export function VisitStore() {
  return (
    <section id="visit" className="scroll-mt-24 border-y bg-navy-ultra py-8 sm:py-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
        <div className="flex gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden />
          <div>
            <p className="font-semibold text-white">{business.name}</p>
            <p className="mt-1 text-sm text-white">Moseley, Birmingham</p>
            <p className="mt-1 text-sm text-white">{business.addressLines[0]}</p>
          </div>
        </div>
        <div>
          <a
            href={`tel:${business.phoneTel}`}
            className="inline-flex items-center gap-2 font-semibold text-white hover:text-gradient"
          >
            <Phone className="h-5 w-5 text-teal" aria-hidden />
            {business.phoneDisplay}
          </a>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden />
          <ul className="space-y-1 text-sm text-white">
            {business.openingHours.map((row) => (
              <li key={row.label}>
                <span className="text-white">{row.label}</span> {row.value}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-md font-semibold text-white hover:text-gradient"
          >
            <Navigation className="h-5 w-5 text-teal" aria-hidden />
            Directions
          </a>
          <p className="mt-2 text-xs leading-5 text-white">{business.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}
