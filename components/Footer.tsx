import Link from "next/link";
import { FooterNav } from "@/components/Header";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-brand">Seek Wisdom</p>
          <p>Advice Worth Following</p>
        </div>
        <FooterNav />
        <div className="footer-links">
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy-policy-2/">Privacy Policy</Link>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <p className="fine">Copyright 2026 Seek Wisdom LLC</p>
      </div>
    </footer>
  );
}
