"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductPicture } from "@/components/ProductPicture";
import { products } from "@/lib/products";

const SHELVES = ["All", "Affirmations", "Journals", "Apparel"] as const;

export function ShopGrid() {
  const [shelf, setShelf] = useState<(typeof SHELVES)[number]>("All");
  const visible = useMemo(
    () => (shelf === "All" ? products : products.filter((product) => product.shelf === shelf)),
    [shelf],
  );

  return (
    <div>
      <div className="theme-row shop-shelves" role="tablist" aria-label="Shop shelves">
        {SHELVES.map((item) => (
          <button
            key={item}
            className={shelf === item ? "theme-chip is-on" : "theme-chip"}
            type="button"
            onClick={() => setShelf(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="shop-grid">
        {visible.map((product) => (
          <li key={product.slug}>
            <Link href={`/practice/${product.slug}/`} className="shop-card">
              <ProductPicture src={product.image} src800={product.image800} alt={product.alt} />
              <span className="shop-name">{product.name}</span>
              <span className="shop-line">{product.line}</span>
              <span className="soon-pill ink">Coming soon</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
