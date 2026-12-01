"use client";

import { LayoutGrid, Menu, Phone, Search, ShoppingCart, Store, Wrench, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/context/CartContext";
import { business } from "@/lib/business";

const drawerLinks = [
  { href: "/#categories", label: "Shop", icon: LayoutGrid },
  { href: "/#services", label: "Services", icon: Wrench },
  { href: "/trade", label: "Trade", icon: Store },
  { href: "/#visit", label: "Contact", icon: Phone },
];

export function HomeHeader() {
  const pathname = usePathname();
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [query, setQuery] = useState("");

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    if (!query.trim()) event.preventDefault();
  }

  function openBasket() {
    setMenuOpen(false);
    openCart();
  }

  return (
    <header className="sticky top-0 z-40 bg-navy text-white">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4">
        <Logo />
        <form
          action="/search"
          method="get"
          onSubmit={onSearch}
          className="hidden min-w-0 justify-self-center md:block md:w-full md:max-w-xs lg:max-w-md"
          role="search"
        >
          <label className="sr-only" htmlFor="home-search">
            Search products, brands or codes
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="home-search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products"
              className="w-full rounded-full bg-white py-2 pl-10 pr-4 text-sm text-ink outline-none ring-2 ring-transparent placeholder:text-muted focus:ring-teal"
            />
          </div>
        </form>
        <div className="flex items-center justify-end gap-0.5">
          <IconLink href="/#categories" label="Shop" icon={LayoutGrid} className="hidden lg:inline-flex" />
          <IconLink href="/#services" label="Services" icon={Wrench} className="hidden lg:inline-flex" />
          <IconLink href="/#visit" label="Contact" icon={Phone} className="hidden lg:inline-flex" />
          <button
            type="button"
            className="inline-flex rounded-md p-2 text-white hover:text-cyan md:hidden"
            aria-expanded={searchOpen}
            aria-controls="home-mobile-search"
            aria-label={searchOpen ? "Close search" : "Search"}
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen((open) => !open);
            }}
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={openBasket}
            className="relative inline-flex rounded-md p-2 text-white hover:text-cyan"
            aria-label={`Basket, ${count} items`}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-teal px-1 text-[10px] font-bold leading-none text-navy">
              {count}
            </span>
          </button>
          <button
            type="button"
            className="inline-flex rounded-md p-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="home-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {searchOpen ? (
        <form
          id="home-mobile-search"
          action="/search"
          method="get"
          className="border-t border-white/10 px-4 py-3 md:hidden"
          role="search"
        >
          <label className="sr-only" htmlFor="home-mobile-search-input">
            Search products, brands or codes
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="home-mobile-search-input"
              name="q"
              placeholder="Search products"
              autoFocus
              className="w-full rounded-full bg-white py-2 pl-10 pr-4 text-sm text-ink outline-none"
            />
          </div>
        </form>
      ) : null}
      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/60"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="home-drawer"
            aria-label="Mobile"
            className="drawer-panel absolute inset-y-0 right-0 flex w-[min(100%,18.5rem)] flex-col bg-white text-ink shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-sm font-semibold tracking-wide text-navy">Menu</p>
              <button
                type="button"
                className="rounded-md p-2 text-navy"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="flex-1 space-y-1 p-3">
              {drawerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-navy hover:bg-canvas"
                    onClick={() => setMenuOpen(false)}
                  >
                    <link.icon className="h-5 w-5 text-teal" aria-hidden />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-4 py-4">
              <a href={`tel:${business.phoneTel}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                <Phone className="h-4 w-4 text-teal" aria-hidden />
                {business.phoneDisplay}
              </a>
              <p className="mt-1 text-xs text-muted">Moseley, Birmingham</p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function IconLink({
  href,
  label,
  icon: Icon,
  className = "",
}: {
  href: string;
  label: string;
  icon: typeof LayoutGrid;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      title={label}
      className={`group relative rounded-md p-2 text-white hover:text-cyan ${className}`}
    >
      <Icon className="h-5 w-5" />
      <span className="pointer-events-none absolute left-1/2 top-full z-10 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded bg-white px-2 py-1 text-[11px] font-semibold text-navy opacity-0 shadow-sm group-hover:opacity-100">
        {label}
      </span>
    </Link>
  );
}
