"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const HOME_NAV = [
  { href: "/#today", label: "Today's card" },
  { href: "/#tools", label: "Tools" },
];

const MORE_NAV = [
  { href: "/about/", label: "About" },
  { href: "/practice/", label: "Shop" },
  { href: "/morning-set/", label: "The Morning Set" },
  { href: "/archive/", label: "Archive" },
];

function isCurrent(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/practice/") return pathname.startsWith("/practice/");
  return pathname === href || pathname.startsWith(href);
}

export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";

  return (
    <header className={overHero ? "site-header is-hero" : "site-header"}>
      <div className="header-inner earth-header">
        <Link href="/" className="logo" aria-label={name} onClick={() => setOpen(false)}>
          <img className="logo-lockup" src="/brand/lockup-ink.svg" alt="Seek Wisdom" width={220} height={48} />
        </Link>
        <nav className="primary-nav desktop-nav" aria-label="Main Menu">
          {HOME_NAV.map((item) => (
            <Link key={item.href} href={item.href}>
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
        <nav className={open ? "primary-nav mobile-nav is-open" : "primary-nav mobile-nav"} aria-label="Site menu">
          {MORE_NAV.map((item) => (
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
      </div>
    </header>
  );
}

export function FooterNav() {
  const pathname = usePathname();
  return (
    <nav className="footer-nav" aria-label="Footer">
      <a href="mailto:seekwisdomco@gmail.com">seekwisdomco@gmail.com</a>
      <a href="https://www.youtube.com/@seekwisdom_co" target="_blank" rel="noopener">
        YouTube
      </a>
      <a href="https://seekwisdom.co" target="_blank" rel="noopener">
        Archive
      </a>
      {MORE_NAV.filter((item) => item.href !== "/archive/").map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
