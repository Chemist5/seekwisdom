import type { Metadata } from "next";
import Link from "next/link";
import { CardLibrary } from "@/components/CardLibrary";
import { DailyCard } from "@/components/DailyCard";
import { posts } from "@/lib/content";
import { cleanText } from "@/lib/text";
import { pacificToday } from "@/lib/today";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Read - Seek Wisdom" },
  description: "Today's affirmation, the 52 cards, and the Seek Wisdom archive.",
  alternates: { canonical: "/read/" },
};

export default function ReadPage() {
  const { card, dateLabel } = pacificToday();
  const latest = posts.slice(0, 6);

  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Read</h1>
        <p>Start with today&apos;s card. Then browse one pillar at a time.</p>
      </header>
      <DailyCard card={card} dateLabel={dateLabel} headingId="read-daily-heading" showIntro />
      <section className="read-block" aria-labelledby="cards-heading">
        <h2 id="cards-heading">The 52 cards</h2>
        <p>Pick a pillar. Clarity, Calm, Courage, or Gratitude.</p>
        <CardLibrary />
      </section>
      <section className="read-block" aria-labelledby="archive-heading">
        <h2 id="archive-heading">Archive</h2>
        <p>Earlier notes on mindset, writing, and practice.</p>
        <ul className="archive-teaser">
          {latest.map((post) => (
            <li key={post.slug}>
              <Link href={`/${post.slug}/`}>{cleanText(post.title)}</Link>
            </li>
          ))}
        </ul>
        <p>
          <Link className="text-link" href="/archive/">
            Open the full archive
          </Link>
        </p>
      </section>
    </main>
  );
}
