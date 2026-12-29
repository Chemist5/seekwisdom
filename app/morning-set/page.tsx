import type { Metadata } from "next";
import Link from "next/link";
import { ProductPicture } from "@/components/ProductPicture";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: { absolute: "The Morning Set - Seek Wisdom" },
  description: "The Seek Wisdom deck and Daily Notebook, made to sit together.",
  alternates: { canonical: "/morning-set/" },
};

export default function MorningSetPage() {
  const deck = products[0];
  const notebook = products[1];

  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>The Morning Set</h1>
        <p>The deck and the Daily Notebook. Coming soon.</p>
      </header>
      <div className="morning-set">
        <div className="morning-set-photo">
          <ProductPicture src={deck.image} src800={deck.image800} alt={deck.alt} priority />
          <ProductPicture src={notebook.image} src800={notebook.image800} alt={notebook.alt} />
        </div>
        <div>
          <p>Draw one card and set it on the oak stand.</p>
          <p>Write one line in the notebook.</p>
          <p>Carry that line into the day.</p>
          <p className="soon-pill ink">Coming soon</p>
          <p>
            <Link href="/practice/deck/">See the deck</Link>
            {" · "}
            <Link href="/practice/notebook/">See the notebook</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
