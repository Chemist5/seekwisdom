import type { Metadata } from "next";
import { ChannelSlot } from "@/components/ChannelSlot";
import { SessionList } from "@/components/SessionList";

export const metadata: Metadata = {
  title: { absolute: "Videos - Seek Wisdom" },
  description: "Calm Seek Wisdom affirmation sessions. Launching soon on YouTube.",
  alternates: { canonical: "/youtube/" },
};

export default function VideosPage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>YouTube</h1>
        <p>Calm affirmation sessions. Launching soon on YouTube.</p>
      </header>
      <ChannelSlot />
      <SessionList />
    </main>
  );
}
