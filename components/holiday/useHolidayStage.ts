'use client';

import { useSyncExternalStore } from 'react';
import {
  FOOTER_HOURS_STARTS_AT,
  HOLIDAY_HOURS_ENDS_AT,
  isFooterHoursVisible,
  getHolidayNow,
  getHolidayStage,
  getNextHolidayBoundary,
  type HolidayStage,
} from '@/lib/holidayHours';

const MAX_TIMEOUT_MS = 2_147_000_000;

// Wakes up at the next stage boundary (like TimedVisibility), so an open page switches on time.
function subscribeToClock(onChange: () => void) {
  let timeoutId: number | undefined;

  const schedule = () => {
    const now = getHolidayNow();
    const next = getNextHolidayBoundary(now);
    if (next === null) {
      return;
    }
    const delay = Math.min(Math.max(next - now, 0) + 50, MAX_TIMEOUT_MS);
    timeoutId = window.setTimeout(() => {
      onChange();
      schedule();
    }, delay);
  };

  schedule();
  return () => window.clearTimeout(timeoutId);
}

const getClientStage = () => getHolidayStage(getHolidayNow());
// The server never knows the visitor's clock, so it renders nothing and the client decides after hydration.
const getServerStage = () => null;

// Footer list: on from 16 Dec, off at the end of the window. Wakes once at the next edge.
function subscribeToFooterWindow(onChange: () => void) {
  const now = getHolidayNow();
  const edges = [Date.parse(FOOTER_HOURS_STARTS_AT), Date.parse(HOLIDAY_HOURS_ENDS_AT)].filter((edge) => edge > now);
  if (!edges.length) {
    return () => {};
  }
  const timeoutId = window.setTimeout(onChange, Math.min(edges[0] - now + 50, MAX_TIMEOUT_MS));
  return () => window.clearTimeout(timeoutId);
}

export function useFooterHoursVisible(): boolean {
  return useSyncExternalStore(
    subscribeToFooterWindow,
    () => isFooterHoursVisible(getHolidayNow()),
    () => false,
  );
}

export function useHolidayStage(): HolidayStage | null {
  return useSyncExternalStore(subscribeToClock, getClientStage, getServerStage);
}
