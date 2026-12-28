"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import {
  FALLBACK_ZONE,
  affirmationForDate,
  affirmations,
  dayIndex,
  formatZonedDate,
  themeById,
  visitorTimeZone,
} from "@/lib/affirmations";

export function DailyAffirmation() {
  const [timeZone, setTimeZone] = useState(FALLBACK_ZONE);
  const [index, setIndex] = useState(() => dayIndex(new Date(), affirmations.length, FALLBACK_ZONE));
  const [dateLabel, setDateLabel] = useState(() => formatZonedDate(new Date(), FALLBACK_ZONE));

  useEffect(() => {
    const zone = visitorTimeZone();
    const now = new Date();
    setTimeZone(zone);
    setIndex(dayIndex(now, affirmations.length, zone));
    setDateLabel(formatZonedDate(now, zone));
  }, []);

  const current = affirmations[index] ?? affirmationForDate(new Date(), timeZone);
  const theme = themeById(current.theme);

  function nextQuote() {
    setIndex((value) => (value + 1) % affirmations.length);
  }

  return (
    <section className="photo-hero" aria-labelledby="daily-heading">
      <div className="photo-hero-media">
        <Image
          src="/images/hero-ritual.jpg"
          alt="A linen journal, ceramic mug, and blank affirmation card on a sunlit travertine table"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="photo-hero-scrim" aria-hidden="true" />
      <div className="photo-hero-copy">
        <h1 id="daily-heading">{current.text}</h1>
        <p className="hero-meta">
          {dateLabel}
          <span aria-hidden="true"> · </span>
          {theme.name}
        </p>
        <p className="hero-line">Advice worth following. A quiet daily practice.</p>
        <div className="daily-actions">
          <button className="text-button" type="button" onClick={nextQuote}>
            Next quote
          </button>
          <CopyButton text={current.text} />
        </div>
        <div className="hero-asks">
          <Link className="pill-cta" href="/merch/">
            Explore First Drop
          </Link>
          <Link className="pill-cta pill-cta-ghost" href="/quotes/">
            Browse Daily Quotes
          </Link>
        </div>
      </div>
    </section>
  );
}
