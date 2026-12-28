import type { Metadata } from "next";
import { ChannelSlot } from "@/components/ChannelSlot";
import { PracticeRitual } from "@/components/PracticeRitual";
import { SessionList } from "@/components/SessionList";

export const metadata: Metadata = {
  title: { absolute: "YouTube - Seek Wisdom" },
  description: "Calm Seek Wisdom affirmation sessions. Launching soon on YouTube.",
  alternates: { canonical: "/youtube/" },
};

export default function YoutubePage() {
  return (
    <main id="main" className="page-shell">
      <header className="page-head">
        <h1>YouTube</h1>
        <p>Faceless, calm affirmation sessions. Warm voice. Soft music. Slow visuals.</p>
      </header>
      <PracticeRitual />
      <ChannelSlot />
      <SessionList />
    </main>
  );
}
