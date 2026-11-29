"use client";

import { Menu, Phone, Search, ShoppingCart, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/context/CartContext";
import { business } from "@/lib/business";

const links = [
  { href: "/", label: "Home" },
  { href: "/#categories", label: "Shop by Category" },
  { href: "/#featured", label: "Featured Products" },
  { href: "/trade", label: "Trade Customers" },
  { href: "/#about", label: "About" },
  { href: "/#visit", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [query, setQuery] = useState("");

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  function onSearch(event: FormEvent<HTMLFormElement>) {
    const value = query.trim();
    if (!value) {
      event.preventDefault();
    }
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-navy-mid text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:text-sm">
          <a
            href={`tel:${business.phoneTel}`}
            className="inline-flex items-center gap-1.5 font-medium"
          >
            <Phone className="h-3.5 w-3.5 text-cyan" aria-hidden />
            {business.phoneDisplay}
          </a>
          <p className="hidden text-white/80 md:block">
            {business.openingHours[0].label} {business.openingHours[0].value}
            <span className="mx-2 text-white/40">·</span>
            Sample prices ex VAT
          </p>
          <p className="text-cyan md:hidden">Sample prices ex VAT</p>
        </div>
      </div>
      <div className="border-b border-white/10 bg-navy text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <Logo />
          <nav className="ml-6 hidden items-center gap-5 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/90 hover:text-cyan"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <form
            action="/search"
            method="get"
            onSubmit={onSearch}
            className="ml-auto hidden min-w-0 flex-1 md:flex md:max-w-sm lg:max-w-md"
            role="search"
          >
            <label className="sr-only" htmlFor="header-search">
              Search products, brands or codes
            </label>
            <input
              id="header-search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products, brands or codes"
              className="w-full rounded-l-md border-0 bg-white px-3 py-2 text-sm text-ink outline-none"
            />
            <button
              type="submit"
              className="rounded-r-md bg-teal px-3 text-navy hover:bg-cyan"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
          <button
            type="button"
            onClick={openCart}
            className="relative ml-auto inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium hover:text-cyan md:ml-2"
            aria-label={`Basket, ${count} items`}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Basket</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-teal px-1 text-xs font-bold text-navy">
              {count}
            </span>
          </button>
          <button
            type="button"
            className="inline-flex rounded-md p-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <form action="/search" method="get" className="px-4 pb-3 md:hidden" role="search">
          <label className="sr-only" htmlFor="mobile-search">
            Search products, brands or codes
          </label>
          <div className="flex">
            <input
              id="mobile-search"
              name="q"
              placeholder="Search products, brands or codes"
              className="w-full rounded-l-md bg-white px-3 py-2 text-sm text-ink outline-none"
            />
            <button
              type="submit"
              className="rounded-r-md bg-teal px-3 text-navy"
              aria-label="Search"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </form>
        {menuOpen ? (
          <nav id="mobile-menu" className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block rounded-md px-2 py-2 text-sm hover:bg-white/10">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
