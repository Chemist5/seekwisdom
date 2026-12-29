import { watchItems } from "@/lib/watch";

export function WatchBoard() {
  return (
    <ul className="watch-grid">
      {watchItems.map((item) => (
        <li key={item.id} className="watch-card">
          <div className="watch-frame">
            <img src="/brand/mark-light.svg" alt="" width={42} height={72} />
            <p className="coming-soon">Coming soon</p>
          </div>
          <p className="label">{item.kind}</p>
          <h2>{item.title}</h2>
          <p>{item.line}</p>
        </li>
      ))}
    </ul>
  );
}
