import Link from "next/link";
import { FooterNav } from "@/components/Header";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="earth-container footer-grid">
        <div>
          <Link href="/" className="footer-lockup" aria-label="Seek Wisdom home">
            <img src="/brand/lockup-light.svg" alt="Seek Wisdom" width={220} height={52} />
          </Link>
          <p className="footer-tagline">Practice wisdom every morning.</p>
        </div>
        <div className="footer-links-col">
          <h3>Stay close</h3>
          <FooterNav />
        </div>
      </div>
      <div className="earth-container footer-bottom">
        <span>© 2026 Seek Wisdom</span>
      </div>
    </footer>
  );
}
