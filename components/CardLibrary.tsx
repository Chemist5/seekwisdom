"use client";

import { useMemo, useState } from "react";
import { AffirmationText } from "@/components/AffirmationText";
import { cards, pillars, type Pillar } from "@/lib/deck";

export function CardLibrary() {
  const [pillar, setPillar] = useState<Pillar | "All">("All");
  const visible = useMemo(
    () => (pillar === "All" ? cards : cards.filter((card) => card.pillar === pillar)),
    [pillar],
  );

  return (
    <div>
      <div className="theme-row" role="tablist" aria-label="Card pillars">
        <button
          className={pillar === "All" ? "theme-chip is-on" : "theme-chip"}
          type="button"
          onClick={() => setPillar("All")}
        >
          All 52
        </button>
        {pillars.map((item) => (
          <button
            key={item}
            className={pillar === item ? "theme-chip is-on" : "theme-chip"}
            type="button"
            onClick={() => setPillar(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ol className="card-library">
        {visible.map((card) => (
          <li key={card.number} className="library-card">
            <p className="label">
              {card.pillar} · {card.number}
            </p>
            <p className="library-front">
              <AffirmationText card={card} />
            </p>
            <p className="library-back">{card.back}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
