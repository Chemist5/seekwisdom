import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductPicture } from "@/components/ProductPicture";
import { getProduct, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: { absolute: `${product.name} - Seek Wisdom` },
    description: product.line,
    alternates: { canonical: `/practice/${product.slug}/` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main id="main" className="page-shell">
      <p className="crumb">
        <Link href="/practice/">Practice</Link>
      </p>
      <article className="product-page">
        <div className="product-page-photo">
          <ProductPicture src={product.image} src800={product.image800} alt={product.alt} priority />
        </div>
        <div className="product-page-copy">
          <h1>{product.name}</h1>
          <p className="product-line">{product.line}</p>
          <ul className="detail-list">
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="coming-soon">Coming soon</p>
          <p>No price yet. This is a preview of the first goods.</p>
          {product.slug === "deck" ? (
            <figure className="card-board">
              <img
                src="/images/products/card-system.webp"
                alt="Seek Wisdom card fronts, backs, linen box, and oak stand"
                width={1600}
                height={1959}
              />
            </figure>
          ) : null}
        </div>
      </article>
    </main>
  );
}
