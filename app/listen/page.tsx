import type { Metadata } from "next";
import { ListenBoard } from "@/components/ListenBoard";

export const metadata: Metadata = {
  title: { absolute: "Listen - Seek Wisdom" },
  description: "Success and calm affirmation audio from Seek Wisdom. Coming soon.",
  alternates: { canonical: "/listen/" },
};

export default function ListenPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>Listen</h1>
        <p>Success tracks and calm tracks. Audio is coming soon.</p>
        <p>Until then, read today&apos;s card and say the line out loud.</p>
      </header>
      <ListenBoard />
    </main>
  );
}
