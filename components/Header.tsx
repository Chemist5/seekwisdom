"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/merch/", label: "Goods" },
  { href: "/quotes/", label: "Daily Quotes" },
  { href: "/youtube/", label: "YouTube" },
  { href: "/archive/", label: "Archive" },
  { href: "/about/", label: "About" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/archive/") {
    return (
      pathname === "/archive/" ||
      pathname === "/articles/" ||
      pathname.startsWith("/page/") ||
      pathname.startsWith("/category/") ||
      pathname.startsWith("/tag/") ||
      pathname.startsWith("/author/")
    );
  }
  if (href === "/merch/") {
    return pathname === "/merch/" || pathname === "/goods/";
  }
  return pathname === href || pathname.startsWith(href);
}

export function Header({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="announce">
        <p>Advice worth following. Quiet daily affirmations and tactile tools.</p>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="logo" aria-label={name}>
            <Image src="/logo-mark.png" alt="" width={48} height={48} priority />
            <span>Seek Wisdom</span>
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
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-bars" aria-hidden="true" />
          </button>
        </div>
      </header>
    </>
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
    </nav>
  );
}
