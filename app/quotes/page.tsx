import type { Metadata } from "next";
import { QuoteBrowser } from "@/components/QuoteBrowser";

export const metadata: Metadata = {
  title: { absolute: "Daily Quotes - Seek Wisdom" },
  description: "Grounded first-person affirmations for peace, self-worth, money, and a fresh start.",
  alternates: { canonical: "/quotes/" },
};

export default function QuotesPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Daily quotes</h1>
        <p>Browse by theme. Tap copy. Keep the line that fits today.</p>
      </header>
      <QuoteBrowser />
    </main>
  );
}
