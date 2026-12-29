export function MorningSetPhoto() {
  return (
    <div className="morning-set-photo">
      <picture className="morning-set-pair">
        <source media="(max-width: 720px)" srcSet="/images/products/morning-set-800.webp" type="image/webp" />
        <img
          src="/images/products/morning-set.webp"
          alt="The Seek Wisdom deck and Daily Notebook side by side"
          width={1800}
          height={674}
        />
      </picture>
      <div className="morning-set-stack">
        <img
          src="/images/products/deck-hero-800.webp"
          alt="Seek Wisdom affirmation deck in a linen box beside an oak stand holding today's card"
          width={800}
          height={600}
        />
        <img
          src="/images/products/notebook-hero-800.webp"
          alt="Oatmeal linen Daily Notebook with the Seek Wisdom mark and a brass pen"
          width={800}
          height={600}
        />
      </div>
    </div>
  );
}
