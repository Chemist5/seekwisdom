const themes = [
  "Daily discipline",
  "Purpose and work",
  "A calm mind",
  "Seek Wisdom morning films",
];

export function WatchBoard() {
  return (
    <section className="watch-panel">
      <picture>
        <source media="(max-width: 720px)" srcSet="/images/hero/cosmic-800.webp" type="image/webp" />
        <img src="/images/hero/cosmic.webp" alt="A warm night sky over a quiet horizon" width={1600} height={900} />
      </picture>
      <div className="watch-panel-copy">
        <h2>Films are coming</h2>
        <p>Official talks and Seek Wisdom films will live here. Planned themes:</p>
        <ul>
          {themes.map((theme) => (
            <li key={theme}>{theme}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
