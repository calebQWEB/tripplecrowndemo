"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/admissions", label: "Admissions" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="page-width flex min-h-[84px] items-center gap-5">
        <Link
          className="flex shrink-0 items-center no-underline"
          href="/"
          aria-label="Triple Crown College home"
          onClick={closeMenu}
        >
          <Image
            alt="Triple Crown College"
            className="h-[68px] w-auto object-contain"
            height={113}
            priority
            src="/images/logo-1.png"
            width={165}
          />
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map(({ href, label }) => {
            const active =
              (label === "About" && pathname === "/about") ||
              (label === "Academics" && pathname === "/academics") ||
              (label === "Admissions" && pathname === "/admissions") ||
              (label === "News" && pathname === "/news") ||
              (label === "Contact" && pathname === "/contact");
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2.5 py-2 text-sm font-semibold no-underline transition hover:bg-soft ${
                  active ? "text-red" : "text-ink"
                }`}
                href={href}
                key={label}
              >
                {label}
              </Link>
            );
          })}
          <Link
            aria-current={pathname === "/parent-portal" ? "page" : undefined}
            className={`ml-1 rounded-md border-2 px-3 py-1.5 text-sm font-bold no-underline hover:bg-navy hover:text-white ${
              pathname === "/parent-portal"
                ? "border-red text-red"
                : "border-navy text-navy"
            }`}
            href="/parent-portal"
          >
            Parent portal
          </Link>
        </nav>

        <Link
          className="button button-red ml-auto min-h-10 px-3 py-1.5 text-sm lg:ml-0"
          href="/admissions#apply"
          onClick={closeMenu}
        >
          Apply now
        </Link>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="grid h-10 w-10 place-items-center rounded-md border border-line text-xl text-navy lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>
      {menuOpen && (
        <nav
          className="page-width grid gap-1 border-t border-line py-3 lg:hidden"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {links.map(({ href, label }) => (
            <Link
              className="rounded-md px-3 py-2 font-semibold no-underline hover:bg-soft"
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
          <Link
            aria-current={pathname === "/parent-portal" ? "page" : undefined}
            className={`rounded-md px-3 py-2 font-semibold no-underline hover:bg-soft ${
              pathname === "/parent-portal" ? "text-red" : ""
            }`}
            href="/parent-portal"
            onClick={closeMenu}
          >
            Parent portal
          </Link>
        </nav>
      )}
    </header>
  );
}
