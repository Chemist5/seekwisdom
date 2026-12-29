"use client";

import { useState } from "react";
import { AffirmationText } from "@/components/AffirmationText";
import type { Card } from "@/lib/deck";

export function PracticeCard({
  cards,
  startIndex,
  dateLabel,
}: {
  cards: Card[];
  startIndex: number;
  dateLabel: string;
}) {
  const [index, setIndex] = useState(startIndex);
  const [showingBack, setShowingBack] = useState(false);
  const [answer, setAnswer] = useState("");
  const card = cards[index] ?? cards[0];
  const pillar = card.pillar.toLowerCase();

  function drawAnother() {
    setIndex((current) => (current + 1) % cards.length);
    setShowingBack(false);
    setAnswer("");
  }

  return (
    <div className={`daily-card${showingBack ? " is-back" : ""}`} data-pillar={pillar} aria-live="polite">
      <div className="daily-card-inner">
        <div className="card-top">
          <span className="card-today">Today&apos;s card</span>
          <img className="card-mark" src="/brand/mark-ink.svg" alt="" width={28} height={34} />
        </div>
        <div className="card-meta">
          {card.pillar}, card {card.number}
          <span className="sr-only">. {dateLabel}</span>
        </div>
        <div className="card-face">
          {showingBack ? <div className="card-side-label">Question on the back</div> : null}
          <p className={`card-quote${showingBack ? " is-back" : ""}`}>
            {showingBack ? card.back : <AffirmationText card={card} />}
          </p>
        </div>
        <div className="card-actions">
          <button className="card-btn" type="button" onClick={() => setShowingBack((value) => !value)}>
            {showingBack ? "Show the front" : "Flip the card"}
          </button>
          <button className="card-btn secondary" type="button" onClick={drawAnother}>
            Draw another card
          </button>
        </div>
        <div className="card-answer">
          <label htmlFor="answerBox">Write your answer</label>
          <textarea
            id="answerBox"
            placeholder="Start with one honest line."
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
          />
          <p className="answer-note">Just for you. It stays on this page.</p>
        </div>
      </div>
    </div>
  );
}
