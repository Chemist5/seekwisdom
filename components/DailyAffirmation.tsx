"use client";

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
    <section className="hero" aria-labelledby="daily-heading">
      <div className="hero-copy">
        <h1 id="daily-heading">{current.text}</h1>
        <p className="hero-meta">
          {dateLabel}
          <span aria-hidden="true"> · </span>
          {theme.name}
        </p>
        <p className="hero-line">Advice worth following. Five quiet minutes a day.</p>
        <div className="daily-actions">
          <button className="text-button" type="button" onClick={nextQuote}>
            Next quote
          </button>
          <CopyButton text={current.text} />
        </div>
        <div className="hero-asks">
          <Link className="primary-link" href="/quotes/">
            Browse daily quotes
          </Link>
          <Link className="text-link" href="/merch/">
            Preview the first drop
          </Link>
        </div>
      </div>
      <div className="plinth" aria-hidden="true">
        <div className="linen-card">
          <p className="linen-brand">Seek Wisdom</p>
          <p className="linen-quote">{current.text}</p>
          <p className="linen-foot">Advice Worth Following</p>
        </div>
        <div className="stone" />
      </div>
    </section>
  );
}
