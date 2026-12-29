import type { Metadata } from "next";
import Link from "next/link";
import { ProductPicture } from "@/components/ProductPicture";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: { absolute: "Practice - Seek Wisdom" },
  description: "The Seek Wisdom deck, Daily Notebook, Olive Cap, and Cream Crewneck. Preview only.",
  alternates: { canonical: "/practice/" },
};

export default function PracticePage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Practice</h1>
        <p>Tools for a daily ritual at home. Preview only. Nothing is for sale yet.</p>
      </header>
      <ul className="product-list">
        {products.map((product, index) => (
          <li key={product.slug} className={product.featured ? "product-feature" : "product-tile"}>
            <Link href={`/practice/${product.slug}/`} className="product-link">
              <div className="product-photo">
                <ProductPicture
                  src={product.image}
                  src800={product.image800}
                  alt={product.alt}
                  priority
                />
              </div>
              <div className="product-copy">
                <h2>{product.name}</h2>
                <p>{product.line}</p>
                <p className="coming-soon">Coming soon</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
