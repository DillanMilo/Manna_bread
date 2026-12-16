'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import type { HolidayStageId } from '@/lib/holidayHours';
import { useHolidayStage } from '@/components/holiday/useHolidayStage';

// Dismissing hides the current stage for this visit only; the next stage still shows.
const DISMISS_KEY_PREFIX = 'manna-holiday-hours-dismissed:';
const dismissedInMemory = new Set<string>();
const dismissListeners = new Set<() => void>();

function subscribeToDismissals(onChange: () => void) {
  dismissListeners.add(onChange);
  return () => {
    dismissListeners.delete(onChange);
  };
}

function isDismissed(stageId: HolidayStageId) {
  if (dismissedInMemory.has(stageId)) {
    return true;
  }
  try {
    return window.sessionStorage.getItem(DISMISS_KEY_PREFIX + stageId) === '1';
  } catch {
    return false;
  }
}

function dismiss(stageId: HolidayStageId) {
  dismissedInMemory.add(stageId);
  try {
    window.sessionStorage.setItem(DISMISS_KEY_PREFIX + stageId, '1');
  } catch {
    // Private browsing can block storage; the in-memory set still hides it for this page.
  }
  dismissListeners.forEach((listener) => listener());
}

function GoldStar({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="currentColor">
      <path d="M8 0c.4 3.9 1.1 6.6 8 8-6.9 1.4-7.6 4.1-8 8-.4-3.9-1.1-6.6-8-8 6.9-1.4 7.6-4.1 8-8Z" />
    </svg>
  );
}

// Slim bar above the navbar from 21 Dec to the end of 1 Jan. It reserves its own height
// (--holiday-bar-h) so the fixed navbar sits just below it and no page content is covered.
export function HolidayHoursBar() {
  const stage = useHolidayStage();
  const dismissed = useSyncExternalStore(
    subscribeToDismissals,
    () => (stage ? isDismissed(stage.id) : true),
    () => true,
  );
  const barRef = useRef<HTMLDivElement>(null);
  const isVisible = stage !== null && !dismissed;

  useLayoutEffect(() => {
    const bar = barRef.current;
    if (!isVisible || !bar) {
      return;
    }
    const root = document.documentElement;
    const updateHeight = () => root.style.setProperty('--holiday-bar-h', `${bar.offsetHeight}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--holiday-bar-h');
    };
  }, [isVisible]);

  if (!isVisible) {
    return null;
  }

  const linkClass =
    'rounded-sm underline decoration-brand-gold/50 underline-offset-4 transition-colors hover:decoration-brand-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold motion-reduce:transition-none';

  return (
    <>
      <div aria-hidden="true" className="h-[var(--holiday-bar-h,0px)]" />
      <div
        ref={barRef}
        role="region"
        aria-label="Holiday hours"
        className="fixed inset-x-0 top-0 z-50 border-b border-brand-gold/25 bg-[#18231d] text-brand-warm-white"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-2 py-1.5 pl-4 pr-1.5 sm:px-6 sm:py-2 lg:px-10">
          <span aria-hidden="true" className="hidden size-8 shrink-0 sm:block" />
          <p className="min-w-0 flex-1 text-center font-body text-xs leading-snug sm:text-[13px]">
            <span className="hidden sm:inline">
              <GoldStar className="mr-2 inline-block size-2.5 -translate-y-px text-brand-gold" />
              {stage.message}{' '}
              <Link href="/contact" className={`whitespace-nowrap font-medium text-brand-gold ${linkClass}`}>
                See our hours
              </Link>
            </span>
            <Link href="/contact" className={`sm:hidden ${linkClass}`}>
              {stage.shortMessage}
            </Link>
          </p>
          <button
            type="button"
            onClick={() => dismiss(stage.id)}
            aria-label="Dismiss holiday hours"
            className="flex size-9 shrink-0 items-center justify-center rounded-full sm:size-8 text-brand-warm-white/70 transition-colors hover:bg-white/10 hover:text-brand-warm-white focus-visible:outline-2 focus-visible:outline-brand-gold motion-reduce:transition-none"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
}
