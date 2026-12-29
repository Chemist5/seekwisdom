"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/practice/", label: "Shop" },
  { href: "/morning-set/", label: "The Morning Set" },
  { href: "/about/", label: "About" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/practice/") {
    return pathname.startsWith("/practice/") || pathname === "/merch/" || pathname === "/goods/";
  }
  return pathname === href || pathname.startsWith(href);
}

export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";

  return (
    <header className={overHero ? "site-header is-hero" : "site-header"}>
      <div className="header-inner">
        <Link href="/" className="logo" aria-label={name}>
          <img
            className="logo-lockup"
            src={overHero ? "/brand/lockup-light.svg" : "/brand/lockup-ink.svg"}
            alt="Seek Wisdom"
            width={220}
            height={48}
          />
        </Link>
        <nav className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Main Menu">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-bars" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}

export function FooterNav() {
  const pathname = usePathname();
  return (
    <nav className="footer-nav" aria-label="Footer">
      {NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
      <Link href="/archive/" aria-current={pathname === "/archive/" ? "page" : undefined}>
        Archive
      </Link>
    </nav>
  );
}
