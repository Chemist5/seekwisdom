"use client";

import { useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { AffirmationText } from "@/components/AffirmationText";
import { cards, type Card } from "@/lib/deck";

export function DailyCard({
  card,
  dateLabel,
  headingId = "daily-heading",
  headingLevel = "h2",
  showIntro = false,
  showLabel = true,
}: {
  card: Card;
  dateLabel: string;
  headingId?: string;
  headingLevel?: "h1" | "h2";
  showIntro?: boolean;
  showLabel?: boolean;
}) {
  const [showBack, setShowBack] = useState(false);
  const current = cards.find((item) => item.number === card.number) ?? card;
  const Heading = headingLevel;

  return (
    <article className="daily-card" id="today" aria-labelledby={headingId}>
      <div className="daily-card-top">
        <img src="/brand/mark-ink.svg" alt="" width={36} height={62} />
        {showLabel ? <p className="label">Today&apos;s card</p> : <span />}
      </div>
      {showIntro ? <p className="daily-intro">Start here. Read it once. Let it sit for a breath.</p> : null}
      {showBack ? (
        <p className="daily-back">{current.back}</p>
      ) : (
        <Heading id={headingId} className="daily-front">
          <AffirmationText card={current} />
        </Heading>
      )}
      <p className="daily-meta">
        {current.pillar}, card {Number(current.number)}
        <span className="sr-only">. {dateLabel}</span>
      </p>
      <div className="daily-actions">
        <button className="text-button" type="button" onClick={() => setShowBack((value) => !value)}>
          {showBack ? "See the line" : "See the question"}
        </button>
        <CopyButton text={showBack ? current.back : current.front} />
      </div>
    </article>
  );
}
