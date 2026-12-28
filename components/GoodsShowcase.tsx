const flagships = [
  {
    id: "deck",
    name: "Seek Wisdom Affirmation Deck",
    detail: "52 cards and a wood stand. One grounded line for each week of the year. The back is blank for your own line.",
    kind: "deck",
  },
  {
    id: "journal",
    name: "The Daily Wisdom Journal",
    detail: "Five-minute morning and night pages for one affirmation and a short reflection. Linen cover.",
    kind: "journal",
  },
];

const apparel = [
  {
    id: "crew",
    name: "Heavyweight Cream Crewneck",
    detail: "Soft fleece. Quiet Seek Wisdom mark.",
    kind: "crew",
  },
  {
    id: "cap",
    name: "Washed Everyday Cap",
    detail: "Low profile. Easy daily wear.",
    kind: "cap",
  },
];

function DeckObject() {
  return (
    <div className="object-stage deck-stage">
      <div className="card-stack">
        <div className="mini-card back-card" />
        <div className="mini-card mid-card" />
        <div className="mini-card front-card">
          <span>Seek Wisdom</span>
          <strong>I allow peace to find me here.</strong>
        </div>
      </div>
      <div className="wood-stand">
        <span />
      </div>
    </div>
  );
}

function JournalObject() {
  return (
    <div className="object-stage journal-stage">
      <div className="journal-cover">
        <span className="journal-rule" />
        <strong>Seek Wisdom</strong>
        <em>Daily Wisdom Journal</em>
      </div>
    </div>
  );
}

function CrewObject() {
  return (
    <div className="object-stage apparel-stage">
      <div className="cloth-fold cream-fold" />
      <div className="woven-label">
        <span>Seek Wisdom</span>
        <small>Heavyweight fleece</small>
      </div>
    </div>
  );
}

function CapObject() {
  return (
    <div className="object-stage apparel-stage">
      <div className="cloth-fold wash-fold" />
      <div className="woven-label">
        <span>Seek Wisdom</span>
        <small>Washed cotton</small>
      </div>
    </div>
  );
}

function ObjectVisual({ kind }: { kind: string }) {
  if (kind === "deck") return <DeckObject />;
  if (kind === "journal") return <JournalObject />;
  if (kind === "crew") return <CrewObject />;
  return <CapObject />;
}

export function GoodsShowcase() {
  return (
    <div className="goods">
      <div className="flagship-list">
        {flagships.map((item) => (
          <article key={item.id} id={item.id} className="flagship">
            <ObjectVisual kind={item.kind} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="apparel-list" id="apparel">
        {apparel.map((item) => (
          <article key={item.id} className="apparel-item">
            <ObjectVisual kind={item.kind} />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
