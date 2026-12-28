import type { Metadata } from "next";
import { MerchPreview } from "@/components/MerchPreview";

export const metadata: Metadata = {
  title: { absolute: "Merch - Seek Wisdom" },
  description: "Seek Wisdom merch preview. First drop in the works.",
  alternates: { canonical: "/merch/" },
};

export default function MerchPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Merch</h1>
        <p>First drop in the works. Preview only. Nothing is for sale yet.</p>
      </header>
      <MerchPreview />
    </main>
  );
}
