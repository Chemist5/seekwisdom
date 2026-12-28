import type { Metadata } from "next";
import { GoodsShowcase } from "@/components/GoodsShowcase";

export const metadata: Metadata = {
  title: { absolute: "Goods - Seek Wisdom" },
  description: "Seek Wisdom goods preview. First drop in the works.",
  alternates: { canonical: "/merch/" },
};

export default function GoodsPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Goods</h1>
        <p>First drop in the works. Preview only. Nothing is for sale yet.</p>
      </header>
      <GoodsShowcase />
    </main>
  );
}
