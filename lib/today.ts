import { FALLBACK_ZONE, cardForDate, formatZonedDate } from "@/lib/deck";

export function pacificToday(now = new Date()) {
  return {
    card: cardForDate(now, FALLBACK_ZONE),
    dateLabel: formatZonedDate(now, FALLBACK_ZONE),
  };
}
