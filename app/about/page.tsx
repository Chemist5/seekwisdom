import type { Metadata } from "next";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "About - Seek Wisdom" },
  description: "Why Seek Wisdom exists, what we make, and how to reach us.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <main id="main" className="page-shell about-page">
      <header className="page-head">
        <h1>About</h1>
      </header>
      <figure className="about-photo">
        <picture>
          <source media="(max-width: 720px)" srcSet="/images/hero/ritual-800.webp" type="image/webp" />
          <img
            src="/images/hero/ritual.webp"
            alt="A morning table with a cup, a blank card on an oak stand, and a linen notebook"
            width={1600}
            height={900}
          />
        </picture>
      </figure>
      <section className="about-block">
        <h2>Why Seek Wisdom exists</h2>
        <p>Some mornings your head is loud. Seek Wisdom makes a few quiet tools for the start of the day. One card. One line. Then you go live it.</p>
      </section>
      <section className="about-block">
        <h2>What we make</h2>
        <p>A 52 card affirmation deck with a white oak stand. A linen Daily Notebook. An olive cap and a cream crewneck. Each one is made for a short morning practice.</p>
      </section>
      <section className="about-block">
        <h2>How to reach us</h2>
        <p>
          Write to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </section>
    </main>
  );
}
