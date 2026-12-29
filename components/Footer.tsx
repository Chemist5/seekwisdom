import Link from "next/link";
import { FooterNav } from "@/components/Header";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-lockup" aria-label="Seek Wisdom home">
          <img src="/brand/lockup-light.svg" alt="Seek Wisdom" width={220} height={52} />
        </Link>
        <p className="footer-line">A quiet place to seek wisdom, every morning.</p>
        <FooterNav />
        <div className="footer-links">
          <Link href="/contact/">Contact</Link>
          <Link href="/privacy-policy-2/">Privacy Policy</Link>
        </div>
        <p className="fine">Copyright 2026 Seek Wisdom</p>
      </div>
    </footer>
  );
}
