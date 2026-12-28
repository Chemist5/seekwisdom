const pieces = [
  {
    name: "Heavyweight cream crewneck",
    note: "Soft fleece. Quiet Seek Wisdom mark.",
    kind: "crew",
  },
  {
    name: "Washed cap",
    note: "Low profile. Easy everyday wear.",
    kind: "cap",
  },
  {
    name: "Daily journal",
    note: "Uncoated pages for one line a day.",
    kind: "journal",
  },
];

function PieceArt({ kind }: { kind: string }) {
  if (kind === "crew") {
    return (
      <svg viewBox="0 0 180 150" aria-hidden="true">
        <path
          d="M58 28c6-10 16-16 32-16s26 6 32 16l28 8 10 28-18 8-6-12v70H44V60l-6 12-18-8 10-28 28-8z"
          fill="#efe4d0"
          stroke="#2a241c"
          strokeWidth="1.5"
        />
        <path d="M70 26c5 12 12 18 20 18s15-6 20-18" fill="none" stroke="#2a241c" strokeWidth="1.5" />
        <path d="M50 118h80" stroke="#2a241c" strokeWidth="1.2" />
        <path d="M44 60h18M118 60h18" stroke="#2a241c" strokeWidth="1.2" />
      </svg>
    );
  }
  if (kind === "cap") {
    return (
      <svg viewBox="0 0 180 150" aria-hidden="true">
        <path
          d="M46 86c2-30 20-50 44-50s42 20 44 50"
          fill="#d7c7ab"
          stroke="#2a241c"
          strokeWidth="1.5"
        />
        <path d="M90 36v50" stroke="#2a241c" strokeWidth="1.2" />
        <path
          d="M38 88c18 4 86 4 118 10 8 2 12 8 8 12H42c-8 0-12-8-4-22z"
          fill="#cbb892"
          stroke="#2a241c"
          strokeWidth="1.5"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 150" aria-hidden="true">
      <rect x="52" y="22" width="76" height="106" rx="2" fill="#f6efe3" stroke="#2a241c" strokeWidth="1.5" />
      <path d="M52 22h10v106H52z" fill="#e4d5bb" stroke="#2a241c" strokeWidth="1.5" />
      <path d="M74 50h40M74 66h40M74 82h28" stroke="#2a241c" strokeWidth="1.2" />
    </svg>
  );
}

export function MerchPreview() {
  return (
    <div className="merch-grid">
      {pieces.map((piece) => (
        <article key={piece.name} className="merch-piece">
          <div className="merch-art">
            <PieceArt kind={piece.kind} />
          </div>
          <h3>{piece.name}</h3>
          <p>{piece.note}</p>
        </article>
      ))}
    </div>
  );
}
