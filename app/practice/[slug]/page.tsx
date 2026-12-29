import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CardGallery } from "@/components/CardGallery";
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
        <Link href="/practice/">Shop</Link>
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
          <p className="soon-pill ink">Coming soon</p>
        </div>
      </article>
      {product.slug === "deck" ? <CardGallery /> : null}
    </main>
  );
}
