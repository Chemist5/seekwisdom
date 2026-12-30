export type Product = {
  slug: string;
  name: string;
  short: string;
  line: string;
  details: string[];
  image: string;
  image800: string;
  alt: string;
  featured?: boolean;
  shelf: "Affirmations" | "Journals" | "Apparel";
};

export const products: Product[] = [
  {
    slug: "deck",
    name: "52 Card Daily Affirmation Deck",
    short: "Daily deck",
    line: "One card for each morning. A quiet oak stand. A linen box.",
    details: [
      "52 cards on 400 gsm uncoated cotton stock.",
      "Four pillars: Clarity, Calm, Courage, and Gratitude.",
      "Natural white oak stand for the card of the day.",
      "Linen lift lid box to hold the deck and stand.",
    ],
    image: "/images/products/deck-hero.webp",
    image800: "/images/products/deck-hero-800.webp",
    alt: "Seek Wisdom affirmation deck in a linen box beside an oak stand holding today's card",
    featured: true,
    shelf: "Affirmations",
  },
  {
    slug: "notebook",
    name: "Daily Notebook",
    short: "Notebook",
    line: "A5 oatmeal linen hardcover. 192 pages for daily practice.",
    details: [
      "A5 size, easy to keep by the bed or the desk.",
      "Oatmeal linen hardcover with the Seek Wisdom mark.",
      "192 pages for morning lines, notes, and reflection.",
    ],
    image: "/images/products/notebook-hero.webp",
    image800: "/images/products/notebook-hero-800.webp",
    alt: "Oatmeal linen Daily Notebook with the Seek Wisdom mark and a brass pen",
    shelf: "Journals",
  },
  {
    slug: "cap",
    name: "Olive Cap",
    short: "Cap",
    line: "Washed olive cotton. Quiet mark. Easy daily wear.",
    details: [
      "Washed olive cotton cap.",
      "Low profile, made for everyday use.",
      "Light Seek Wisdom mark on the front.",
    ],
    image: "/images/products/cap-hero.webp",
    image800: "/images/products/cap-hero-800.webp",
    alt: "Washed olive Seek Wisdom cap on warm stone beside linen cloth",
    shelf: "Apparel",
  },
  {
    slug: "crewneck",
    name: "Cream Crewneck",
    short: "Crewneck",
    line: "Soft cream fleece. Small mark. Made to live in.",
    details: [
      "Cream fleece crewneck.",
      "Soft hand, quiet color.",
      "Small Seek Wisdom mark at the chest.",
    ],
    image: "/images/products/crewneck-hero.webp",
    image800: "/images/products/crewneck-hero-800.webp",
    alt: "Folded cream Seek Wisdom crewneck on warm stone",
    shelf: "Apparel",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
