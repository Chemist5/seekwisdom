"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { rooms } from "@/lib/rooms";

const EXTRA = [
  { href: "/about/", label: "About" },
  { href: "/archive/", label: "Archive" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/read/") {
    return (
      pathname === "/read/" ||
      pathname === "/archive/" ||
      pathname === "/articles/" ||
      pathname === "/quotes/" ||
      pathname.startsWith("/page/") ||
      pathname.startsWith("/category/") ||
      pathname.startsWith("/tag/") ||
      pathname.startsWith("/author/")
    );
  }
  if (href === "/practice/") {
    return pathname.startsWith("/practice/") || pathname === "/merch/" || pathname === "/goods/";
  }
  if (href === "/watch/") {
    return pathname === "/watch/" || pathname === "/youtube/" || pathname === "/videos/";
  }
  return pathname === href || pathname.startsWith(href);
}

export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo" aria-label={name}>
          <img src="/brand/mark-ink.svg" alt="" width={28} height={48} />
          <span>Seek Wisdom</span>
        </Link>
        <nav className={open ? "primary-nav is-open" : "primary-nav"} aria-label="Main Menu">
          {rooms.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          {EXTRA.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-extra"
              aria-current={pathname === item.href ? "page" : undefined}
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
      {rooms.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
        >
          {item.name}
        </Link>
      ))}
    </nav>
  );
}
