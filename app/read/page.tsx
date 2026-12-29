import type { Metadata } from "next";
import Link from "next/link";
import { CardLibrary } from "@/components/CardLibrary";
import { DailyCard } from "@/components/DailyCard";
import { posts } from "@/lib/content";
import { cleanText } from "@/lib/text";

export const metadata: Metadata = {
  title: { absolute: "Read - Seek Wisdom" },
  description: "Today's affirmation, the 52 cards, and the Seek Wisdom archive.",
  alternates: { canonical: "/read/" },
};

export default function ReadPage() {
  const latest = posts.slice(0, 6);

  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Read</h1>
        <p>Start with today&apos;s card. Then browse all 52 lines.</p>
      </header>
      <DailyCard headingId="read-daily-heading" headingLevel="h2" />
      <section className="read-block" aria-labelledby="cards-heading">
        <h2 id="cards-heading">The 52 cards</h2>
        <p>Four pillars. Clarity, Calm, Courage, and Gratitude.</p>
        <CardLibrary />
      </section>
      <section className="read-block" aria-labelledby="archive-heading">
        <h2 id="archive-heading">Archive</h2>
        <p>Thirty two earlier notes on mindset, writing, and practice.</p>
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
