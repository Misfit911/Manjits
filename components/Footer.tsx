import Link from "next/link";
import { Logo } from "@/components/Logo";
import { business } from "@/lib/business";
import { categories } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-6 text-white/75">
            An independent builders’ and plumbers’ merchant on Alcester Road, Moseley.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/#categories" className="hover:text-cyan">Shop by category</Link></li>
            <li><Link href="/#featured" className="hover:text-cyan">Featured products</Link></li>
            <li><Link href="/trade" className="hover:text-cyan">Trade customers</Link></li>
            <li><Link href="/#about" className="hover:text-cyan">About</Link></li>
            <li><Link href="/#visit" className="hover:text-cyan">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan">Departments</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/?category=${category.slug}`} className="hover:text-cyan">
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan">Contact</h2>
          <address className="mt-3 space-y-1 text-sm not-italic leading-6 text-white/80">
            {business.addressLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <a href={`tel:${business.phoneTel}`} className="mt-2 block hover:text-cyan">
              {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="block hover:text-cyan">
              {business.email}
            </a>
          </address>
          <h2 className="mt-5 text-sm font-semibold uppercase tracking-wide text-cyan">Opening hours</h2>
          <ul className="mt-2 space-y-1 text-sm text-white/80">
            {business.openingHours.map((row) => (
              <li key={row.label} className="flex justify-between gap-4">
                <span>{row.label}</span>
                <span>{row.value}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-5 text-white/60">{business.hoursNote}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {business.copyrightYear} {business.name}. Demonstration storefront.</p>
          <p>Sample catalogue for discussion with the store. Not a live ordering service.</p>
        </div>
      </div>
    </footer>
  );
}
