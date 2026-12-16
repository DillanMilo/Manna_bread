// Holiday hours (MANNA-HOLIDAY-HOURS). Confirmed by Christin on the 15 Dec 2026 call:
// half day (close at 1 PM) on Christmas Eve and New Year's Eve, closed Christmas Day and New Year's Day.
// Every time below is Central (CST, UTC-6). Everything switches itself off at 00:00 on Sat 2 Jan 2027.
// No imports on purpose, so `node --test lib/holidayHours.test.mjs` can load this file directly.

// Switching off early is a one-line decision: set this to false and the bar, notes and JSON-LD all go.
export const HOLIDAY_HOURS_LIVE = true;

export type HolidayStageId =
  | 'christmas-overview'
  | 'christmas-eve-tomorrow'
  | 'christmas-eve-today'
  | 'christmas-closed'
  | 'new-year-overview'
  | 'new-years-eve-tomorrow'
  | 'new-years-eve-today'
  | 'new-year-closed';

export interface HolidayStage {
  id: HolidayStageId;
  startsAt: string;
  endsAt: string;
  // Full line for tablets and desktops.
  message: string;
  // Two lines at most on a 320px phone.
  shortMessage: string;
}

export const HOLIDAY_STAGES: readonly HolidayStage[] = [
  {
    id: 'christmas-overview',
    startsAt: '2026-12-21T00:00:00-06:00', // Mon 21 Dec
    endsAt: '2026-12-23T00:00:00-06:00', // Wed 23 Dec
    message:
      "Holiday hours: we close at 1 PM on Christmas Eve and New Year's Eve, and we're closed Christmas Day and New Year's Day.",
    shortMessage: "Holiday hours: 1 PM close Dec 24 and 31. Closed Dec 25 and Jan 1.",
  },
  {
    id: 'christmas-eve-tomorrow',
    startsAt: '2026-12-23T00:00:00-06:00', // Wed 23 Dec
    endsAt: '2026-12-24T00:00:00-06:00', // Thu 24 Dec
    message: "Heads up: tomorrow, Christmas Eve, we close at 1 PM. We're closed Christmas Day.",
    shortMessage: "Tomorrow, Christmas Eve, we close at 1 PM. Closed Christmas Day.",
  },
  {
    id: 'christmas-eve-today',
    startsAt: '2026-12-24T00:00:00-06:00', // Thu 24 Dec
    endsAt: '2026-12-24T13:00:00-06:00', // Thu 24 Dec, 1 PM
    message: "Today we close at 1 PM for Christmas Eve, and we're closed tomorrow. Merry Christmas!",
    shortMessage: "Today we close at 1 PM, and we're closed tomorrow. Merry Christmas!",
  },
  {
    id: 'christmas-closed',
    startsAt: '2026-12-24T13:00:00-06:00', // Thu 24 Dec, 1 PM
    endsAt: '2026-12-26T00:00:00-06:00', // Sat 26 Dec
    message: "We're closed for Christmas and back Saturday, December 26, at 7 AM. Merry Christmas!",
    shortMessage: "Closed for Christmas, back Saturday at 7 AM. Merry Christmas!",
  },
  {
    id: 'new-year-overview',
    startsAt: '2026-12-26T00:00:00-06:00', // Sat 26 Dec
    endsAt: '2026-12-30T00:00:00-06:00', // Wed 30 Dec
    message: "New Year's hours: we close at 1 PM on New Year's Eve and we're closed New Year's Day.",
    shortMessage: "New Year's hours: we close at 1 PM Dec 31 and we're closed Jan 1.",
  },
  {
    id: 'new-years-eve-tomorrow',
    startsAt: '2026-12-30T00:00:00-06:00', // Wed 30 Dec
    endsAt: '2026-12-31T00:00:00-06:00', // Thu 31 Dec
    message: "Heads up: tomorrow, New Year's Eve, we close at 1 PM. We're closed New Year's Day.",
    shortMessage: "Tomorrow, New Year's Eve, we close at 1 PM. Closed New Year's Day.",
  },
  {
    id: 'new-years-eve-today',
    startsAt: '2026-12-31T00:00:00-06:00', // Thu 31 Dec
    endsAt: '2026-12-31T13:00:00-06:00', // Thu 31 Dec, 1 PM
    message: "Today we close at 1 PM for New Year's Eve, and we're closed tomorrow.",
    shortMessage: "Today we close at 1 PM for New Year's Eve, and we're closed tomorrow.",
  },
  {
    id: 'new-year-closed',
    startsAt: '2026-12-31T13:00:00-06:00', // Thu 31 Dec, 1 PM
    endsAt: '2027-01-02T00:00:00-06:00', // Sat 2 Jan
    message: "We're closed for New Year's and back Saturday, January 2, at 7 AM. Happy New Year!",
    shortMessage: "Closed for New Year's, back Saturday at 7 AM. Happy New Year!",
  },
];

// The whole window: bar, footer, contact and rentals notes all share it.
export const HOLIDAY_HOURS_STARTS_AT = HOLIDAY_STAGES[0].startsAt;
export const HOLIDAY_HOURS_ENDS_AT = HOLIDAY_STAGES[HOLIDAY_STAGES.length - 1].endsAt;

// The footer list goes up early (Dillan, 16 Dec 2026) and comes down with everything else on 2 Jan.
export const FOOTER_HOURS_STARTS_AT = '2026-12-16T00:00:00-06:00'; // Wed 16 Dec

export function isFooterHoursVisible(now: number | Date, live = HOLIDAY_HOURS_LIVE): boolean {
  if (!live) {
    return false;
  }
  const timestamp = toTimestamp(now);
  return timestamp >= Date.parse(FOOTER_HOURS_STARTS_AT) && timestamp < Date.parse(HOLIDAY_HOURS_ENDS_AT);
}

export interface HolidayDay {
  date: string;
  label: string;
  // Short date shown on the site, e.g. "Dec 24".
  shortDate: string;
  hours: string;
  // Schema.org times. Closed days use 00:00 to 00:00, matching Sunday in lib/structuredData.ts.
  // Half days open at the usual 7 AM; only the 1 PM close was confirmed as different.
  opens: string;
  closes: string;
}

export const HOLIDAY_DAYS: readonly HolidayDay[] = [
  // Thu 24 Dec
  { date: '2026-12-24', label: 'Christmas Eve', shortDate: 'Dec 24', hours: 'closes at 1 PM', opens: '07:00', closes: '13:00' },
  // Fri 25 Dec
  { date: '2026-12-25', label: 'Christmas Day', shortDate: 'Dec 25', hours: 'closed', opens: '00:00', closes: '00:00' },
  // Thu 31 Dec
  { date: '2026-12-31', label: "New Year's Eve", shortDate: 'Dec 31', hours: 'closes at 1 PM', opens: '07:00', closes: '13:00' },
  // Fri 1 Jan 2027
  { date: '2027-01-01', label: "New Year's Day", shortDate: 'Jan 1', hours: 'closed', opens: '00:00', closes: '00:00' },
];

function toTimestamp(now: number | Date) {
  return typeof now === 'number' ? now : now.getTime();
}

// The stage to show at `now`, or null before 21 Dec and from 2 Jan on.
export function getHolidayStage(now: number | Date, live = HOLIDAY_HOURS_LIVE): HolidayStage | null {
  if (!live) {
    return null;
  }
  const timestamp = toTimestamp(now);
  return (
    HOLIDAY_STAGES.find(
      (stage) => timestamp >= Date.parse(stage.startsAt) && timestamp < Date.parse(stage.endsAt),
    ) ?? null
  );
}

export function getHolidayMessage(now: number | Date, live = HOLIDAY_HOURS_LIVE): string | null {
  return getHolidayStage(now, live)?.message ?? null;
}

// The next moment the stage changes, so an open page can switch on time. Null once it's all over.
export function getNextHolidayBoundary(now: number | Date, live = HOLIDAY_HOURS_LIVE): number | null {
  if (!live) {
    return null;
  }
  const timestamp = toTimestamp(now);
  const next = HOLIDAY_STAGES.flatMap((stage) => [Date.parse(stage.startsAt), Date.parse(stage.endsAt)])
    .filter((boundary) => boundary > timestamp)
    .sort((a, b) => a - b)[0];
  return next ?? null;
}

// Local review only: `NEXT_PUBLIC_PREVIEW_NOW=2026-12-24T09:00:00-06:00 npm run dev` starts the clock
// at that moment and lets it tick on from there. Production builds ignore it.
let previewOffsetMs: number | undefined;

function getPreviewOffset() {
  if (previewOffsetMs === undefined) {
    const preview =
      process.env.NODE_ENV === 'development' ? process.env.NEXT_PUBLIC_PREVIEW_NOW : undefined;
    const previewTimestamp = preview ? Date.parse(preview) : Number.NaN;
    previewOffsetMs = Number.isNaN(previewTimestamp) ? 0 : previewTimestamp - Date.now();
  }
  return previewOffsetMs;
}

export function getHolidayNow() {
  return Date.now() + getPreviewOffset();
}
