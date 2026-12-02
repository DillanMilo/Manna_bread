import type { ChessNight } from '@/lib/constants';

const CHESS_TIME_ZONE = 'America/Chicago';

/** Today's date in Tomball as YYYY-MM-DD. */
export function chicagoToday(now: Date): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: CHESS_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** The first chess night on or after today (Tomball time), or null when none are listed. */
export function nextChessNight(events: readonly ChessNight[], now: Date): ChessNight | null {
  const today = chicagoToday(now);
  const upcoming = events
    .filter((event) => event.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  return upcoming[0] ?? null;
}

/** "Monday, 11 January" from "2027-01-11". */
export function formatChessDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  // Noon UTC keeps the calendar day stable whatever the visitor's time zone.
  const at = new Date(Date.UTC(year, month - 1, day, 12));
  const weekday = at.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
  const monthName = at.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' });
  return `${weekday}, ${day} ${monthName}`;
}
