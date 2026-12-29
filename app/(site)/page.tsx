import type { Metadata } from "next";
import Link from "next/link";
import { DailyCard } from "@/components/DailyCard";
import { ProductPicture } from "@/components/ProductPicture";
import { posts } from "@/lib/content";
import { products } from "@/lib/products";
import { rooms } from "@/lib/rooms";
import { cleanText } from "@/lib/text";

export const metadata: Metadata = {
  title: { absolute: "Seek Wisdom" },
  description: "Listen, watch, read, and practice. A quiet daily place to seek wisdom.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const latest = posts.slice(0, 4);
  const deck = products[0];

  return (
    <main id="main">
      <section className="home-hero">
        <div className="home-hero-copy">
          <h1>Seek wisdom for today.</h1>
          <p>One card. One breath. One clear thought.</p>
          <p className="hero-support">Listen, watch, read, then practice at home.</p>
        </div>
        <DailyCard headingLevel="h2" />
      </section>

      <section className="home-section" aria-labelledby="rooms-heading">
        <div className="section-inner">
          <h2 id="rooms-heading">Four rooms</h2>
          <p>Pick a room. Stay as long as you need.</p>
          <ul className="room-grid">
            {rooms.map((room) => (
              <li key={room.href}>
                <Link href={room.href} className="room-card">
                  <h3>{room.name}</h3>
                  <p>{room.line}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section practice-home" aria-labelledby="practice-heading">
        <div className="section-inner practice-home-grid">
          <div className="practice-home-photo">
            <ProductPicture src={deck.image} src800={deck.image800} alt={deck.alt} priority />
          </div>
          <div>
            <h2 id="practice-heading">Practice at home</h2>
            <p>The deck and notebook are made for a daily ritual off the screen.</p>
            <p>Nothing is for sale yet. Preview the first goods.</p>
            <p>
              <Link className="pill-cta" href="/practice/">
                See the practice goods
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="read-heading">
        <div className="section-inner">
          <h2 id="read-heading">From the archive</h2>
          <p>Earlier notes on mindset, writing, and daily practice.</p>
          <ul className="archive-teaser">
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={`/${post.slug}/`}>{cleanText(post.title)}</Link>
              </li>
            ))}
          </ul>
          <p>
            <Link className="text-link" href="/read/">
              Open the Read room
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
