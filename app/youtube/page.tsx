import type { Metadata } from "next";
import Image from "next/image";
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
    <main id="main">
      <div className="page-photo">
        <Image
          src="/images/youtube-ritual.jpg"
          alt="Cream headphones and a tea cup on a travertine table beside sheer linen curtains"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="page-shell">
        <header className="page-head">
          <h1>YouTube</h1>
          <p>Four calm sessions, about ten minutes each. Launching soon on YouTube.</p>
          <ChannelSlot />
        </header>
        <PracticeRitual />
        <SessionList />
      </div>
    </main>
  );
}
