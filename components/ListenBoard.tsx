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
            <p className="coming-soon">{track.length}</p>
            <button className="play-button" type="button" disabled aria-label={`${track.title} coming soon`}>
              Play
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ListenBoard() {
  return (
    <div className="listen-board">
      <div className="player-shell" aria-hidden="true">
        <p className="label">Player</p>
        <p className="player-title">Audio is on the way</p>
        <div className="player-bar">
          <span />
        </div>
        <p className="fine">No tracks are ready to play yet. The list below is the plan.</p>
      </div>
      <TrackList title="Success affirmations" tracks={successTracks} />
      <TrackList title="Calm affirmations" tracks={calmTracks} />
    </div>
  );
}
