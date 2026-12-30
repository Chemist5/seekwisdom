import type { Metadata } from "next";
import Link from "next/link";
import { ProductPicture } from "@/components/ProductPicture";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: { absolute: "Shop - Seek Wisdom" },
  description: "The Seek Wisdom deck, Daily Notebook, Olive Cap, and Cream Crewneck.",
  alternates: { canonical: "/practice/" },
};

export default function PracticePage() {
  const deck = products[0];
  const rest = products.slice(1);

  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Tools for the morning</h1>
        <p>Simple things that keep your practice off your phone. Coming soon.</p>
      </header>
      <Link href={`/practice/${deck.slug}/`} className="practice-deck">
        <ProductPicture src={deck.image} src800={deck.image800} alt={deck.alt} priority />
        <h2>{deck.name}</h2>
        <p>{deck.line}</p>
        <span className="soon-pill ink">Coming soon</span>
      </Link>
      <ul className="practice-row">
        {rest.map((product) => (
          <li key={product.slug}>
            <Link href={`/practice/${product.slug}/`}>
              <ProductPicture src={product.image} src800={product.image800} alt={product.alt} />
              <h2>{product.name}</h2>
              <p>{product.line}</p>
              <span className="soon-pill ink">Coming soon</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
