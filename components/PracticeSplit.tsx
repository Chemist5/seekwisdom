import Image from "next/image";
import Link from "next/link";
import { ChannelSlot } from "@/components/ChannelSlot";
import { PracticeRitual } from "@/components/PracticeRitual";
import { SessionList } from "@/components/SessionList";

export function PracticeSplit() {
  return (
    <section className="practice-split" id="ritual">
      <div className="practice-photo">
        <Image
          src="/images/youtube-ritual.jpg"
          alt="Cream headphones and a tea cup on a travertine table beside sheer linen curtains"
          fill
          sizes="(max-width: 860px) 100vw, 50vw"
        />
      </div>
      <div className="practice-copy" id="youtube">
        <h2>How the daily practice works</h2>
        <PracticeRitual />
        <h2>YouTube calm sessions</h2>
        <p>Four calm sessions, about ten minutes each. Launching soon on YouTube.</p>
        <ChannelSlot />
        <SessionList />
        <p>
          <Link className="text-link" href="/youtube/">
            See the sessions
          </Link>
        </p>
      </div>
    </section>
  );
}
