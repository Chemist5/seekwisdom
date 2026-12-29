"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { AffirmationText } from "@/components/AffirmationText";
import {
  FALLBACK_ZONE,
  cardForDate,
  cards,
  dayIndex,
  formatZonedDate,
  visitorTimeZone,
} from "@/lib/deck";

export function DailyCard({
  headingId = "daily-heading",
  headingLevel = "h1",
}: {
  headingId?: string;
  headingLevel?: "h1" | "h2";
}) {
  const [timeZone, setTimeZone] = useState(FALLBACK_ZONE);
  const [index, setIndex] = useState(() => dayIndex(new Date(), cards.length, FALLBACK_ZONE));
  const [dateLabel, setDateLabel] = useState(() => formatZonedDate(new Date(), FALLBACK_ZONE));
  const [showBack, setShowBack] = useState(false);

  useEffect(() => {
    const zone = visitorTimeZone();
    const now = new Date();
    setTimeZone(zone);
    setIndex(dayIndex(now, cards.length, zone));
    setDateLabel(formatZonedDate(now, zone));
  }, []);

  const card = cards[index] ?? cardForDate(new Date(), timeZone);

  return (
    <article className="daily-card" aria-labelledby={headingId}>
      <div className="daily-card-top">
        <img src="/brand/mark-ink.svg" alt="" width={36} height={62} />
        <p className="label">{card.pillar}</p>
      </div>
      {showBack ? (
        <p className="daily-back">{card.back}</p>
      ) : (
        headingLevel === "h1" ? (
          <h1 id={headingId} className="daily-front">
            <AffirmationText card={card} />
          </h1>
        ) : (
          <h2 id={headingId} className="daily-front">
            <AffirmationText card={card} />
          </h2>
        )
      )}
      <p className="daily-meta">
        {dateLabel}
        <span aria-hidden="true"> · </span>
        Card {card.number}
      </p>
      <div className="daily-actions">
        <button className="text-button" type="button" onClick={() => setShowBack((value) => !value)}>
          {showBack ? "See the line" : "See the question"}
        </button>
        <CopyButton text={showBack ? card.back : card.front} />
      </div>
    </article>
  );
}
