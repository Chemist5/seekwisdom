import type { Metadata } from "next";
import Link from "next/link";
import { BrandBand } from "@/components/BrandBand";
import { ChannelSlot } from "@/components/ChannelSlot";
import { DailyAffirmation } from "@/components/DailyAffirmation";
import { GoodsShowcase } from "@/components/GoodsShowcase";
import { PracticeRitual } from "@/components/PracticeRitual";
import { RitualStrip } from "@/components/RitualStrip";
import { SessionList } from "@/components/SessionList";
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
      <div className="home">
        <DailyAffirmation />
        <RitualStrip />

        <section className="home-section" id="merch">
          <h2>Goods</h2>
          <p>First drop in the works. Preview only. Nothing is for sale yet.</p>
          <GoodsShowcase />
          <p>
            <Link className="text-link" href="/merch/">
              Preview the first drop
            </Link>
          </p>
        </section>

        <section className="home-section" id="ritual">
          <h2>How a 5-minute practice works</h2>
          <p>A short daily rhythm. One line. Ten quiet minutes. Morning and night.</p>
          <PracticeRitual />
        </section>

        <section className="home-section" id="youtube">
          <h2>YouTube</h2>
          <p>Four calm sessions, about ten minutes each. Launching soon on YouTube.</p>
          <ChannelSlot />
          <SessionList />
          <p>
            <Link className="text-link" href="/youtube/">
              See the sessions
            </Link>
          </p>
        </section>

        <BrandBand />

        <section className="home-section" id="archive">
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
        </section>
      </div>
    </main>
  );
}
