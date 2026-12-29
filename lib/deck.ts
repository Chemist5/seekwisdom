import deckData from "@/content/affirmations-52.json";

export type Pillar = "Clarity" | "Calm" | "Courage" | "Gratitude";

export type Card = {
  number: string;
  pillar: Pillar;
  front: string;
  front_italic: string | null;
  back: string;
};

export const pillars = deckData.pillars as Pillar[];
export const cards = deckData.cards as Card[];
export const deckName = deckData.deck;

export const FALLBACK_ZONE = "America/Los_Angeles";

export function visitorTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || FALLBACK_ZONE;
  } catch {
    return FALLBACK_ZONE;
  }
}

export function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "long",
  }).formatToParts(date);
  const read = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    year: Number(read("year")),
    month: Number(read("month")),
    day: Number(read("day")),
    weekday: read("weekday"),
  };
}

export function formatZonedDate(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function dayIndex(date: Date, length = cards.length, timeZone = FALLBACK_ZONE): number {
  const { year, month, day } = zonedParts(date, timeZone);
  const start = Date.UTC(year, 0, 0);
  const now = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((now - start) / 86400000);
  return ((dayOfYear % length) + length) % length;
}

export function cardForDate(date: Date, timeZone = FALLBACK_ZONE): Card {
  return cards[dayIndex(date, cards.length, timeZone)] ?? cards[0];
}

export function cardsFor(pillar: Pillar): Card[] {
  return cards.filter((card) => card.pillar === pillar);
}
