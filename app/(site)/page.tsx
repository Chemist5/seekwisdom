import type { Metadata } from "next";
import Link from "next/link";
import { PracticeCard } from "@/components/PracticeCard";
import { cards, dayIndex } from "@/lib/deck";
import { pacificToday } from "@/lib/today";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Seek Wisdom | Practice wisdom every morning" },
  description: "Practice wisdom every morning. Draw one card, flip it for a question, and write your answer.",
  alternates: { canonical: "/" },
};

const ARCHIVE = [
  {
    cat: "Journaling",
    className: "cat-journaling",
    title: "7 Benefits of Journaling",
    desc: "Why writing things down helps your mind and your well-being.",
    href: "https://seekwisdom.co/7-surprising-benefits-of-journaling/",
  },
  {
    cat: "Mindset",
    className: "cat-mindset",
    title: "Why We Should Stop Using the Word “Should”",
    desc: "A look at how one small word can weigh on your choices.",
    href: "https://seekwisdom.co/the-word-should-shouldnt-exist/",
  },
  {
    cat: "Affirmations",
    className: "cat-affirmations",
    title: "Change Your Thoughts, Change Your Life",
    desc: "A beginner's guide to affirmations.",
    href: "https://seekwisdom.co/change-your-thoughts-change-your-life/",
  },
  {
    cat: "Gratitude",
    className: "cat-gratitude",
    title: "How to Practice Gratitude: 7 Simple Ways",
    desc: "Easy ways to notice the good in an ordinary day.",
    href: "https://seekwisdom.co/how-to-practice-gratitude-7-simple-ways/",
  },
];

export default function HomePage() {
  const { dateLabel } = pacificToday();
  const startIndex = dayIndex(new Date());

  return (
    <main id="main" className="home-main">
      <section className="hero" id="today">
        <picture className="hero-layer-bg">
          <source media="(max-width: 960px)" srcSet="/images/hero/hero-sunrise-mobile.jpg" />
          <img src="/images/hero/hero-sunrise-framed.jpg" alt="" width={1280} height={610} />
        </picture>
        <div className="hero-title-layer">
          <h1 className="hero-display-title">Seek Wisdom</h1>
        </div>
        <picture className="hero-layer-fg">
          <source media="(max-width: 960px)" srcSet="/images/hero/hero-mountains-cutout-mobile.png" />
          <img src="/images/hero/hero-mountains-cutout-framed.png" alt="" width={1280} height={610} />
        </picture>
        <div className="hero-ground-veil" aria-hidden="true" />
        <div className="earth-container hero-fg-content">
          <div className="hero-bottom-grid">
            <div className="hero-left-copy">
              <p className="hero-tagline">Practice wisdom every morning.</p>
              <p className="hero-subline">Draw a card. Write one line. Carry it.</p>
            </div>
            <div className="daily-card-wrap">
              <PracticeCard cards={cards} startIndex={startIndex} dateLabel={dateLabel} />
            </div>
          </div>
        </div>
      </section>

      <section className="bridge-band" aria-label="Why paper">
        <div className="earth-container bridge-grid">
          <div className="bridge-photo">
            <img
              src="/images/hero-ritual.jpg"
              alt="Sunlit desk with a mug, a linen notebook, and a blank card on an oak stand"
              width={1280}
              height={720}
            />
          </div>
          <div className="bridge-copy">
            <span className="kicker">Why paper</span>
            <h2>Your phone is where good ideas go to get buried.</h2>
            <p>
              You can hear a great line at <strong>7 a.m.</strong> and forget it by <strong>7:05</strong> the second a
              text pops up. Wisdom sticks when it sits in front of you, on paper.
            </p>
          </div>
        </div>
      </section>

      <section className="archive-band" id="archive">
        <div className="earth-container">
          <div className="section-head">
            <div>
              <span className="kicker">Read</span>
              <h2>From the Seek Wisdom Archive</h2>
              <p>Short reads on writing things down, clear thinking, and affirmations.</p>
            </div>
            <a className="text-link" href="https://seekwisdom.co" target="_blank" rel="noopener">
              See the full archive
            </a>
          </div>
          <div className="archive-grid">
            {ARCHIVE.map((item) => (
              <a
                key={item.href}
                className={`archive-card ${item.className}`}
                href={item.href}
                target="_blank"
                rel="noopener"
              >
                <div className="archive-cat">{item.cat}</div>
                <h3 className="archive-title">{item.title}</h3>
                <p className="archive-desc">{item.desc}</p>
                <span className="archive-read">Read</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="steps-band" aria-label="How the morning practice works">
        <div className="earth-container">
          <div className="section-head">
            <div>
              <span className="kicker">The practice</span>
              <h2>Three small moves, every morning.</h2>
            </div>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-word">
                <em>Draw.</em>
              </div>
              <p>Pick one card and set it where you will see it.</p>
            </div>
            <div className="step">
              <div className="step-word">
                <em>Write.</em>
              </div>
              <p>Flip it over and answer the question on the back.</p>
            </div>
            <div className="step">
              <div className="step-word">
                <em>Carry it.</em>
              </div>
              <p>Keep that one thought with you through the day.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="tools-band" id="tools">
        <div className="earth-container">
          <div className="section-head">
            <div>
              <span className="kicker">The tools</span>
              <h2>Tools for the morning</h2>
              <p>Simple things that keep your practice off your phone and on your desk.</p>
            </div>
          </div>

          <div className="lead-grid">
            <Link className="lead-card" href="/practice/deck/">
              <div className="lead-img">
                <img
                  src="/images/products/deck-hero.webp"
                  alt="Seek Wisdom 52 Card Daily Affirmation Deck in a linen box with an oak stand"
                  width={1600}
                  height={1200}
                />
              </div>
              <div className="lead-body">
                <div className="lead-top">
                  <h3>52 Card Daily Affirmation Deck</h3>
                  <span className="pill">Coming soon</span>
                </div>
                <p>Original affirmations across Clarity, Calm, Courage, and Gratitude, with a question on every back. Comes with an oak stand.</p>
              </div>
            </Link>
            <Link className="lead-card" href="/practice/notebook/">
              <div className="lead-img">
                <img
                  src="/images/products/notebook-hero.webp"
                  alt="Seek Wisdom Daily Notebook in linen with a brass pen"
                  width={1600}
                  height={1200}
                />
              </div>
              <div className="lead-body">
                <div className="lead-top">
                  <h3>Daily Notebook</h3>
                  <span className="pill">Coming soon</span>
                </div>
                <p>A linen notebook for your morning answer. Made to sit right beside your card.</p>
              </div>
            </Link>
          </div>

          <div className="wear-head">
            <h3>Wear the practice</h3>
            <span>For slow mornings and morning walks.</span>
          </div>
          <div className="wear-grid">
            <Link className="wear-card" href="/practice/cap/">
              <div className="wear-img">
                <img src="/images/products/cap-hero.webp" alt="Seek Wisdom Olive Cap with embroidered mark" width={1600} height={1200} />
              </div>
              <div className="wear-body">
                <h4>Olive Cap</h4>
                <p className="wear-note">Olive cotton twill with cream embroidery.</p>
                <span className="pill">Coming soon</span>
              </div>
            </Link>
            <Link className="wear-card" href="/practice/crewneck/">
              <div className="wear-img">
                <img
                  src="/images/products/crewneck-hero.webp"
                  alt="Seek Wisdom Cream Crewneck with olive mark"
                  width={1600}
                  height={1200}
                />
              </div>
              <div className="wear-body">
                <h4>Cream Crewneck</h4>
                <p className="wear-note">Heavy cream crewneck with olive chest embroidery.</p>
                <span className="pill">Coming soon</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="night-band" id="listen" aria-label="Listen">
        <div className="earth-container night-inner">
          <div className="night-text">
            <span className="night-kicker">Listen</span>
            <p className="night-line">Calm audio sessions are coming to YouTube</p>
          </div>
          <a className="night-link" href="https://www.youtube.com/@seekwisdom_co" target="_blank" rel="noopener">
            Visit @seekwisdom_co on YouTube
          </a>
        </div>
      </section>
    </main>
  );
}
