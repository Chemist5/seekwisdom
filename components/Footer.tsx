import Link from "next/link";
import { FooterNav } from "@/components/Header";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-lockup" aria-label="Seek Wisdom home">
          <img src="/brand/lockup-stacked-ink.svg" alt="Seek Wisdom" width={148} height={120} />
        </Link>
        <p className="footer-line">A quiet place to seek wisdom, then practice it.</p>
        <FooterNav />
        <div className="footer-links">
          <Link href="/about/">About</Link>
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy-policy-2/">Privacy Policy</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <p className="fine">Copyright 2026 Seek Wisdom LLC</p>
      </div>
    </footer>
  );
}
