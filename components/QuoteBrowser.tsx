"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { affirmations, themes, type ThemeId } from "@/lib/affirmations";

export function QuoteBrowser() {
  const [theme, setTheme] = useState<ThemeId | "all">("all");
  const visible = useMemo(
    () => (theme === "all" ? affirmations : affirmations.filter((item) => item.theme === theme)),
    [theme],
  );

  return (
    <div className="quote-browser">
      <div className="theme-row" role="tablist" aria-label="Quote themes">
        <button
          type="button"
          role="tab"
          aria-selected={theme === "all"}
          className={theme === "all" ? "theme-chip is-on" : "theme-chip"}
          onClick={() => setTheme("all")}
        >
          All
        </button>
        {themes.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={theme === item.id}
            className={theme === item.id ? "theme-chip is-on" : "theme-chip"}
            onClick={() => setTheme(item.id)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <ul className="quote-list">
        {visible.map((item) => (
          <li key={item.text} className="quote-item">
            <p>{item.text}</p>
            <CopyButton text={item.text} />
          </li>
        ))}
      </ul>
    </div>
  );
}
