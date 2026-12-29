import { calmTracks, successTracks, type Track } from "@/lib/listen";

function TrackList({ title, tracks }: { title: string; tracks: Track[] }) {
  return (
    <section className="listen-group">
      <h2>{title}</h2>
      <ul className="track-list">
        {tracks.map((track) => (
          <li key={track.id} className="track">
            <div className="track-copy">
              <h3>{track.title}</h3>
              <p>{track.line}</p>
            </div>
            <p className="soon-pill ink">Coming soon</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ListenBoard() {
  return (
    <div className="listen-board">
      <TrackList title="Success affirmations" tracks={successTracks} />
      <TrackList title="Calm affirmations" tracks={calmTracks} />
    </div>
  );
}
