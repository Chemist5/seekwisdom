import { sessions } from "@/lib/sessions";

export function SessionList() {
  return (
    <ol className="session-list">
      {sessions.map((session) => (
        <li key={session.slug} className="session">
          <p className="session-theme">{session.theme}</p>
          <h3>{session.title}</h3>
          <p className="session-hook">{session.hook}</p>
          <p className="session-status">Launching soon on YouTube</p>
          <ul className="short-lines">
            {session.shorts.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
