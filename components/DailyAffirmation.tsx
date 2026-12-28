"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { affirmationForDate, affirmations, dayIndex, themeById } from "@/lib/affirmations";

export function DailyAffirmation() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIndex(dayIndex(new Date()));
    setReady(true);
  }, []);

  const current = affirmations[index] ?? affirmationForDate(new Date());
  const theme = themeById(current.theme);

  function nextQuote() {
    setIndex((value) => (value + 1) % affirmations.length);
  }

  return (
    <section className="daily" aria-labelledby="daily-heading">
      <p className="daily-date">
        {ready
          ? new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })
          : "Today"}
      </p>
      <h1 id="daily-heading">{current.text}</h1>
      <p className="daily-theme">{theme.name}</p>
      <div className="daily-actions">
        <button className="text-button" type="button" onClick={nextQuote}>
          Next quote
        </button>
        <CopyButton text={current.text} />
      </div>
    </section>
  );
}
