'use client';

import { useSyncExternalStore } from 'react';
import {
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

export function useHolidayStage(): HolidayStage | null {
  return useSyncExternalStore(subscribeToClock, getClientStage, getServerStage);
}
