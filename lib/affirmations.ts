export type ThemeId = "peace" | "self-worth" | "money" | "fresh-start";

export type Theme = {
  id: ThemeId;
  name: string;
  line: string;
};

export type Affirmation = {
  text: string;
  theme: ThemeId;
};

export const themes: Theme[] = [
  { id: "peace", name: "Peace", line: "A quiet place to come back to." },
  { id: "self-worth", name: "Self-Worth", line: "Worth that does not need a score." },
  { id: "money", name: "Steady with Money", line: "A calm mind for money." },
  { id: "fresh-start", name: "Fresh Start", line: "A gentle way to begin again." },
];

export const affirmations: Affirmation[] = [
  { theme: "peace", text: "I allow peace to find me here." },
  { theme: "peace", text: "I do not have to hurry." },
  { theme: "peace", text: "I let the rush of the season pass by me." },
  { theme: "peace", text: "I am still." },
  { theme: "peace", text: "I am present in this quiet moment." },
  { theme: "peace", text: "I am at ease." },
  { theme: "peace", text: "I allow myself to move slowly." },
  { theme: "peace", text: "I am gentle with my thoughts." },
  { theme: "peace", text: "Peace is welcome in my day." },
  { theme: "peace", text: "I let go of what I do not need to carry." },
  { theme: "peace", text: "I am at peace right now." },
  { theme: "peace", text: "I return to a quiet place inside." },
  { theme: "peace", text: "I let this moment be as it is." },
  { theme: "peace", text: "I keep a soft pace with myself." },
  { theme: "self-worth", text: "I love myself, just as I am." },
  { theme: "self-worth", text: "I see my visions, and I take steps toward them." },
  { theme: "self-worth", text: "I embrace all of life and what it gives me." },
  { theme: "self-worth", text: "I feel this anxious feeling, and I let it be." },
  { theme: "self-worth", text: "I am safe to feel what I feel." },
  { theme: "self-worth", text: "I am worthy, without proving a thing." },
  { theme: "self-worth", text: "I do not need a score to know my worth." },
  { theme: "self-worth", text: "I come home to myself." },
  { theme: "self-worth", text: "I treat myself with steady care." },
  { theme: "self-worth", text: "I let comparison pass without taking me with it." },
  { theme: "self-worth", text: "I belong in my own life." },
  { theme: "self-worth", text: "I speak to myself with respect." },
  { theme: "money", text: "I meet money with a clear mind." },
  { theme: "money", text: "I allow myself to pause before I spend." },
  { theme: "money", text: "I treat what I have with care." },
  { theme: "money", text: "I face money with a steady mind." },
  { theme: "money", text: "I look at the numbers without rushing." },
  { theme: "money", text: "I choose care over fear when I spend." },
  { theme: "money", text: "I keep my plans honest and simple." },
  { theme: "money", text: "I respect what I already hold." },
  { theme: "money", text: "I can wait before I buy." },
  { theme: "money", text: "I stay present with what is in front of me." },
  { theme: "money", text: "I make room for a calm choice." },
  { theme: "money", text: "I do not have to decide in a hurry." },
  { theme: "fresh-start", text: "I allow myself a fresh start." },
  { theme: "fresh-start", text: "I release the year behind me with care." },
  { theme: "fresh-start", text: "I begin again, gently." },
  { theme: "fresh-start", text: "I do not have to become someone else." },
  { theme: "fresh-start", text: "I begin where I am." },
  { theme: "fresh-start", text: "I leave room for a quieter next chapter." },
  { theme: "fresh-start", text: "I carry forward what still serves me." },
  { theme: "fresh-start", text: "I start this day without a speech." },
  { theme: "fresh-start", text: "I let the old year rest." },
  { theme: "fresh-start", text: "I take the next honest step." },
  { theme: "fresh-start", text: "I give myself permission to begin." },
  { theme: "fresh-start", text: "I meet the new year with a steady heart." },
];

export function themeById(id: ThemeId): Theme {
  return themes.find((theme) => theme.id === id) ?? themes[0];
}

export function affirmationsFor(theme: ThemeId): Affirmation[] {
  return affirmations.filter((item) => item.theme === theme);
}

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

export function dayIndex(date: Date, length = affirmations.length, timeZone = FALLBACK_ZONE): number {
  const { year, month, day } = zonedParts(date, timeZone);
  const start = Date.UTC(year, 0, 0);
  const now = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((now - start) / 86400000);
  return ((dayOfYear % length) + length) % length;
}

export function affirmationForDate(date: Date, timeZone = FALLBACK_ZONE): Affirmation {
  return affirmations[dayIndex(date, affirmations.length, timeZone)];
}
