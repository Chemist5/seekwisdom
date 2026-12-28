import type { Metadata } from "next";
import Link from "next/link";
import { BrandBand } from "@/components/BrandBand";
import { DailyAffirmation } from "@/components/DailyAffirmation";
import { GoodsShowcase } from "@/components/GoodsShowcase";
import { PracticeSplit } from "@/components/PracticeSplit";
import { RitualStrip } from "@/components/RitualStrip";
import { posts } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Seek Wisdom: Advice Worth Following" },
  description: "Daily affirmations, calm YouTube sessions, and quiet ritual goods from Seek Wisdom.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const latest = posts.slice(0, 4);

  return (
    <main id="main">
      <DailyAffirmation />
      <RitualStrip />

      <section className="home-section" id="merch">
        <div className="section-inner">
          <h2>Goods</h2>
          <p>First drop in the works. Preview only. Nothing is for sale yet.</p>
          <GoodsShowcase />
          <p>
            <Link className="text-link" href="/merch/">
              Preview the first drop
            </Link>
          </p>
        </div>
      </section>

      <PracticeSplit />
      <BrandBand />

      <section className="home-section" id="archive">
        <div className="section-inner">
          <h2>Archive</h2>
          <p>Thirty-two earlier notes on mindset, writing, and daily practice.</p>
          <ul className="archive-teaser">
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={`/${post.slug}/`}>{post.title}</Link>
              </li>
            ))}
          </ul>
          <p>
            <Link className="text-link" href="/archive/">
              Open the archive
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
