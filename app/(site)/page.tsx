import type { Metadata } from "next";
import Link from "next/link";
import { DailyCard } from "@/components/DailyCard";
import { ShopGrid } from "@/components/ShopGrid";
import { pacificToday } from "@/lib/today";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Seek Wisdom" },
  description: "Tools to get your mind right every morning. A card, a notebook, and a few quiet minutes.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { card, dateLabel } = pacificToday();

  return (
    <main id="main" className="home-main">
      <section className="sunrise-hero">
        <picture>
          <source media="(max-width: 720px)" srcSet="/images/hero/sunrise-800.webp" type="image/webp" />
          <img
            className="sunrise-hero-bg"
            src="/images/hero/sunrise.webp"
            alt=""
            width={1600}
            height={900}
          />
        </picture>
        <div className="sunrise-shade" aria-hidden="true" />
        <div className="sunrise-copy">
          <h1>Tools to get your mind right every morning</h1>
          <p>A card, a notebook, and a few quiet minutes before the day gets loud.</p>
          <a className="btn-light" href="#shop">
            Shop the tools
          </a>
        </div>
      </section>

      <section className="home-section" id="shop" aria-labelledby="shop-heading">
        <div className="section-inner">
          <h2 id="shop-heading">Shop by shelf</h2>
          <p className="lead">Affirmations, journals, and apparel. Coming soon.</p>
          <ShopGrid />
        </div>
      </section>

      <section className="goods-band" aria-labelledby="set-heading">
        <div className="section-inner morning-set is-centered">
          <div className="morning-set-photo">
            <picture>
              <source media="(max-width: 720px)" srcSet="/images/products/morning-set-800.webp" type="image/webp" />
              <img
                src="/images/products/morning-set.webp"
                alt="The Seek Wisdom deck and Daily Notebook side by side"
                width={1800}
                height={674}
              />
            </picture>
          </div>
          <div className="morning-set-copy">
            <h2 id="set-heading">The Morning Set</h2>
            <p className="lead">The deck and the Daily Notebook, made to sit together.</p>
            <p>Draw one card and set it on the oak stand.</p>
            <p>Write one line in the notebook.</p>
            <p>Carry that line into the day.</p>
            <p className="soon-pill ink">Coming soon</p>
            <p>
              <Link className="text-link" href="/morning-set/">
                See the Morning Set
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="home-section" aria-labelledby="how-heading">
        <div className="section-inner">
          <h2 id="how-heading">How it works</h2>
          <ol className="steps">
            <li>
              <h3>Draw a card</h3>
              <p>One line for the morning. Read it once.</p>
            </li>
            <li>
              <h3>Write one line</h3>
              <p>Open the notebook and put the thought in your own words.</p>
            </li>
            <li>
              <h3>Carry it with you</h3>
              <p>Keep the line close for the rest of the day.</p>
            </li>
          </ol>
        </div>
      </section>

      <figure className="studio-strip">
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

      <section className="home-section" aria-labelledby="why-heading">
        <div className="section-inner">
          <h2 id="why-heading">Why Seek Wisdom</h2>
          <ul className="why-points">
            <li>
              <h3>Made to be held</h3>
              <p>Cotton card stock, a white oak stand, and a linen hardcover notebook.</p>
            </li>
            <li>
              <h3>Written for this practice</h3>
              <p>The affirmations are original lines, written for Seek Wisdom.</p>
            </li>
            <li>
              <h3>Built for five minutes</h3>
              <p>One card, one line, and a few quiet minutes before the day gets loud.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="home-section today-bottom" aria-labelledby="daily-heading">
        <div className="section-inner today-bottom-inner">
          <div>
            <h2 id="daily-heading">Today&apos;s card</h2>
            <p className="lead">A new line every morning. Read it, then keep going.</p>
          </div>
          <DailyCard card={card} dateLabel={dateLabel} headingId="daily-front" showLabel={false} />
        </div>
      </section>

      <section className="why-band">
        <img src="/brand/mark-light.svg" alt="" width={72} height={122} />
        <div>
          <h2>A quiet start</h2>
          <p>Get your mind right, then go live the day.</p>
        </div>
      </section>
    </main>
  );
}
