import type { Card } from "@/lib/deck";

export function AffirmationText({ card }: { card: Card }) {
  if (!card.front_italic || !card.front.includes(card.front_italic)) {
    return <>{card.front}</>;
  }
  const [before, after] = card.front.split(card.front_italic);
  return (
    <>
      {before}
      <em>{card.front_italic}</em>
      {after}
    </>
  );
}
