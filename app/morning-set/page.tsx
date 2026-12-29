import type { Metadata } from "next";
import Link from "next/link";
import { MorningSetPhoto } from "@/components/MorningSetPhoto";

export const metadata: Metadata = {
  title: { absolute: "The Morning Set - Seek Wisdom" },
  description: "The Seek Wisdom deck and Daily Notebook, made to sit together.",
  alternates: { canonical: "/morning-set/" },
};

export default function MorningSetPage() {
  return (
    <main id="main" className="page-shell morning-set-page">
      <header className="page-head">
        <h1>The Morning Set</h1>
        <p>The deck and the Daily Notebook. Coming soon.</p>
      </header>
      <div className="morning-set is-top">
        <MorningSetPhoto />
        <div className="morning-set-copy">
          <h2>Draw. Write. Carry it.</h2>
          <p>Draw one card and set it on the oak stand.</p>
          <p>Write one line in the notebook.</p>
          <p>Carry that line into the day.</p>
          <p className="soon-pill ink">Coming soon</p>
          <p>
            <Link href="/practice/deck/">See the deck</Link>
            {" · "}
            <Link href="/practice/notebook/">See the notebook</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
