import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { business } from "@/lib/business";

const links = [
  { href: "/#categories", label: "Shop" },
  { href: "/#featured", label: "Popular products" },
  { href: "/#services", label: "Services" },
  { href: "/trade", label: "Trade" },
  { href: "/#visit", label: "Contact" },
];

export function HomeFooter() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-white/70">Builders’ and plumbers’ merchant</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/85 hover:text-cyan">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-white/80">
          <p>{business.addressSingle}</p>
          <a href={`tel:${business.phoneTel}`} className="mt-2 inline-flex items-center gap-2 hover:text-cyan">
            <Phone className="h-4 w-4 text-teal" aria-hidden />
            {business.phoneDisplay}
          </a>
          <a href={`mailto:${business.email}`} className="mt-1 flex items-center gap-2 hover:text-cyan">
            <Mail className="h-4 w-4 text-teal" aria-hidden />
            {business.email}
          </a>
          <a
            href="https://www.facebook.com/ManjitsLimited"
            target="_blank"
            rel="noreferrer"
            aria-label="Manjits on Facebook"
            className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-teal hover:text-navy"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {business.copyrightYear} {business.name}. Demonstration storefront.</p>
          <p>Category photography includes Wikimedia Commons and Unsplash images.</p>
        </div>
      </div>
    </footer>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M14.2 8.5V6.9c0-.7.4-1 1.1-1H17V3.2h-2C12.6 3.2 11.2 4.5 11.2 6.7v1.8H9v2.7h2.2V21h3.2v-9.8h2.2l.4-2.7h-2.8z"
      />
    </svg>
  );
}
