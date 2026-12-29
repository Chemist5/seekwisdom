import type { Metadata } from "next";
import { WatchBoard } from "@/components/WatchBoard";

export const metadata: Metadata = {
  title: { absolute: "Watch - Seek Wisdom" },
  description: "Motivational talks and future Seek Wisdom videos. Coming soon.",
  alternates: { canonical: "/watch/" },
};

export default function WatchPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Watch</h1>
        <p>Motivational talks and future Seek Wisdom films.</p>
        <p>We will link official videos only. Nothing is embedded yet.</p>
      </header>
      <WatchBoard />
    </main>
  );
}
