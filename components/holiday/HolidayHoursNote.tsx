'use client';

import { HOLIDAY_DAYS } from '@/lib/holidayHours';
import { useFooterHoursVisible, useHolidayStage } from '@/components/holiday/useHolidayStage';

interface HolidayHoursNoteProps {
  // footer: small list on walnut. contact: list beside the Visit Us hours. inline: one row for rentals.
  variant: 'footer' | 'contact' | 'inline';
  className?: string;
}

const halfDays = HOLIDAY_DAYS.filter((day) => day.closes === '13:00').map((day) => day.shortDate);
const closedDays = HOLIDAY_DAYS.filter((day) => day.hours === 'closed').map((day) => day.shortDate);

// Shows the four holiday days only while the holiday window is on (same clock as the bar).
export function HolidayHoursNote({ variant, className = '' }: HolidayHoursNoteProps) {
  const stage = useHolidayStage();
  const footerVisible = useFooterHoursVisible();
  // The footer list starts early (16 Dec); contact and rentals still wait for the 21 Dec window.
  const visible = variant === 'footer' ? footerVisible : Boolean(stage);

  if (!visible) {
    return null;
  }

  if (variant === 'inline') {
    return (
      <div className={`flex items-baseline gap-2 ${className}`}>
        <span className="shrink-0 font-body text-sm font-semibold text-white">Holiday hours:</span>
        <span className="font-body text-sm text-white/85">
          Closes at 1 PM on {halfDays.join(' and ')}, closed {closedDays.join(' and ')}
        </span>
      </div>
    );
  }

  const isFooter = variant === 'footer';

  return (
    <div className={className}>
      <p
        className={
          isFooter
            ? 'mb-1.5 font-body text-[11px] font-semibold uppercase tracking-[1.5px] text-brand-gold/90'
            : 'mb-1 font-body text-[11px] font-semibold uppercase tracking-[1.5px] text-brand-gold'
        }
      >
        Holiday hours
      </p>
      <ul
        className={
          isFooter
            ? 'font-body text-xs leading-relaxed text-white/60'
            : 'font-body text-sm leading-relaxed text-white/75'
        }
      >
        {HOLIDAY_DAYS.map((day) => (
          <li key={day.date}>
            {day.label}, {day.shortDate}: {day.hours}
          </li>
        ))}
      </ul>
    </div>
  );
}
