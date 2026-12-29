import { AffirmationText } from "@/components/AffirmationText";
import { cardsFor, type Card, type Pillar } from "@/lib/deck";

const PILLARS: Pillar[] = ["Clarity", "Calm", "Courage", "Gratitude"];

function firstCard(pillar: Pillar): Card {
  return cardsFor(pillar)[0];
}

function CardFront({ card }: { card: Card }) {
  return (
    <figure className="print-card" data-pillar={card.pillar.toLowerCase()}>
      <img src="/brand/mark-ink.svg" alt="" width={28} height={48} />
      <p className="print-card-pillar">{card.pillar}</p>
      <p className="print-card-front">
        <AffirmationText card={card} />
      </p>
      <p className="print-card-brand">Seek Wisdom</p>
      <figcaption>
        {card.pillar} front, card {Number(card.number)}
      </figcaption>
    </figure>
  );
}

function CardBack({ card }: { card: Card }) {
  return (
    <figure className="print-card print-card-back" data-pillar={card.pillar.toLowerCase()}>
      <img src="/brand/mark-ink.svg" alt="" width={28} height={48} />
      <p className="print-card-pillar">Morning reflection</p>
      <p className="print-card-front">{card.back}</p>
      <p className="print-card-brand">{card.pillar}</p>
      <figcaption>
        {card.pillar} back, card {Number(card.number)}
      </figcaption>
    </figure>
  );
}

export function CardGallery() {
  const fronts = PILLARS.map(firstCard);
  const back = firstCard("Calm");

  return (
    <section className="card-gallery" aria-labelledby="card-gallery-heading">
      <h2 id="card-gallery-heading">The cards</h2>
      <p className="lead">One card from each pillar, and the question on the back.</p>
      <div className="card-gallery-grid">
        {fronts.map((card) => (
          <CardFront key={card.number} card={card} />
        ))}
        <CardBack card={back} />
      </div>
    </section>
  );
}
