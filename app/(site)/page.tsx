import type { Metadata } from "next";
import Link from "next/link";
import { ChannelSlot } from "@/components/ChannelSlot";
import { DailyAffirmation } from "@/components/DailyAffirmation";
import { MerchPreview } from "@/components/MerchPreview";
import { SessionList } from "@/components/SessionList";
import { themes } from "@/lib/affirmations";
import { posts } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Seek Wisdom: Advice Worth Following" },
  description: "Daily affirmations, calm YouTube sessions, and a quiet archive from Seek Wisdom.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const latest = posts.slice(0, 4);

  return (
    <main id="main">
      <div className="home">
        <DailyAffirmation />

        <section className="home-section" id="quotes">
          <h2>Daily quotes</h2>
          <p>Four themes. First person. Present tense. Copy a line and keep it close.</p>
          <ul className="theme-links">
            {themes.map((theme) => (
              <li key={theme.id}>
                <Link href="/quotes/">{theme.name}</Link>
                <span>{theme.line}</span>
              </li>
            ))}
          </ul>
          <p>
            <Link className="text-link" href="/quotes/">
              Browse all quotes
            </Link>
          </p>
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

        <section className="home-section" id="merch">
          <h2>Merch</h2>
          <p>First drop in the works. Preview only.</p>
          <MerchPreview />
          <p>
            <Link className="text-link" href="/merch/">
              View the preview
            </Link>
          </p>
        </section>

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
