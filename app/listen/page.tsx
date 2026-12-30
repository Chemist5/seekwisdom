import type { Metadata } from "next";
import { ListenBoard } from "@/components/ListenBoard";

export const metadata: Metadata = {
  title: { absolute: "Listen - Seek Wisdom" },
  description: "Success and calm affirmation audio from Seek Wisdom. Coming soon.",
  alternates: { canonical: "/listen/" },
};

export default function ListenPage() {
  return (
    <main id="main">
      <section className="room-hero">
        <picture>
          <source media="(max-width: 720px)" srcSet="/images/hero/ritual-800.webp" type="image/webp" />
          <img src="/images/hero/ritual.webp" alt="A morning table with a cup, a blank card, and a notebook" width={1600} height={900} />
        </picture>
        <div className="room-hero-shade" aria-hidden="true" />
        <div className="room-hero-copy">
          <h1>Listen</h1>
          <p>Success and calm affirmations, read in a warm voice over soft music.</p>
        </div>
      </section>
      <div className="page-shell">
        <p className="lead">Audio is coming soon. Until then, read today&apos;s card and say the line out loud.</p>
        <ListenBoard />
      </div>
    </main>
  );
}
