import Image from "next/image";

const flagships = [
  {
    id: "deck",
    name: "Seek Wisdom Affirmation Deck",
    detail: "52 cards and a beechwood stand. One grounded line for each week of the year.",
    image: "/images/goods-deck.jpg",
    alt: "A linen affirmation deck box and blank card on a beechwood stand",
  },
  {
    id: "journal",
    name: "The Daily Wisdom Journal",
    detail: "Oatmeal linen hardcover. Morning and night affirmation pages.",
    image: "/images/goods-journal.jpg",
    alt: "An oatmeal linen hardcover journal with a brass pen on travertine",
  },
];

const apparel = [
  {
    id: "crew",
    name: "Heavyweight Cream Crewneck",
    detail: "Soft fleece. Quiet Seek Wisdom mark.",
    image: "/images/goods-crewneck.jpg",
    alt: "A folded heavyweight cream cotton fleece crewneck on travertine",
  },
  {
    id: "cap",
    name: "Washed Olive Cap",
    detail: "Low profile. Easy daily wear.",
    image: "/images/goods-cap.jpg",
    alt: "A washed olive-stone cotton cap on travertine and oatmeal linen",
  },
];

function ProductPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="product-photo">
      <Image src={src} alt={alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
    </div>
  );
}

export function GoodsShowcase() {
  return (
    <div className="goods">
      <div className="goods-grid">
        {flagships.map((item) => (
          <article key={item.id} id={item.id} className="product-card">
            <ProductPhoto src={item.image} alt={item.alt} />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
      <div className="goods-grid" id="apparel">
        {apparel.map((item) => (
          <article key={item.id} className="product-card">
            <ProductPhoto src={item.image} alt={item.alt} />
            <h3>{item.name}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
