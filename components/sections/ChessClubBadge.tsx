'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';
import { CHESS_CLUB } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';
import styles from './ChessClubBadge.module.css';

const BADGE_LABEL = 'Kings Gambit Chess Night: RSVP';

/** Small round club badge for the navbar, opening a quiet RSVP card. */
export function ChessClubBadge() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardId = useId();
  const titleId = useId();

  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function toggle() {
    if (open) {
      close();
      return;
    }
    setOpen(true);
    trackEvent('chess_badge_open', { location: 'navbar' });
  }

  useEffect(() => {
    if (!open) return;

    cardRef.current?.focus({ preventScroll: true });

    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative shrink-0"
      onBlur={(event) => {
        // Close when keyboard focus moves elsewhere on the page. A null target
        // (clicking non-focusable space, Safari link clicks) is left to the outside-click handler.
        const next = event.relatedTarget as Node | null;
        if (open && next && !wrapperRef.current?.contains(next)) close(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-label={BADGE_LABEL}
        title={BADGE_LABEL}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={cardId}
        className={`${styles.badge} relative flex size-11 items-center justify-center rounded-full touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold`}
      >
        <span aria-hidden="true" className={`${styles.pulse} relative block size-9 rounded-full ring-1 ring-brand-gold/70 shadow-[0_0_12px_rgba(201,168,76,0.25)] lg:size-10`}>
          <Image
            src={CHESS_CLUB.logo}
            alt=""
            width={80}
            height={80}
            className={`${styles.logo} size-full rounded-full object-cover`}
          />
        </span>
      </button>

      {open && (
        <div
          ref={cardRef}
          id={cardId}
          role="dialog"
          aria-labelledby={titleId}
          tabIndex={-1}
          className={`${styles.card} fixed inset-x-4 top-[4.5rem] z-50 mx-auto max-w-xs overflow-hidden rounded-2xl border border-brand-gold/40 bg-brand-forest p-6 text-center text-brand-warm-white shadow-2xl outline-none sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-3 sm:w-80`}
        >
          <button
            type="button"
            onClick={() => close()}
            aria-label="Close chess night details"
            className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full text-brand-soft-cream/80 hover:bg-white/10 hover:text-brand-soft-cream focus-visible:outline-2 focus-visible:outline-brand-gold"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-2 size-40 -translate-x-1/2 rounded-full bg-brand-gold/15 blur-3xl" />
          <div className="relative">
            <Image
              src={CHESS_CLUB.logo}
              alt="Kings Gambit Chess Club logo"
              width={80}
              height={80}
              className="mx-auto size-16 rounded-full ring-1 ring-brand-gold/60"
            />
            <p className="mt-4 font-body text-[10px] uppercase tracking-[3px] text-brand-gold">{CHESS_CLUB.eyebrow}</p>
            <h2 id={titleId} className="mt-2 font-display text-2xl leading-tight">{CHESS_CLUB.name}</h2>
            <p className="mt-3 font-body text-sm text-brand-soft-cream">
              {CHESS_CLUB.nextDate} · {CHESS_CLUB.nextTime}
            </p>
            <div aria-hidden="true" className="mx-auto my-4 h-px w-12 bg-brand-gold/40" />
            <p className="font-accent text-[15px] italic leading-relaxed text-brand-soft-cream/85">{CHESS_CLUB.tagline}</p>
            <a
              href={CHESS_CLUB.rsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('chess_rsvp_click', { location: 'navbar', link_url: CHESS_CLUB.rsvpUrl })}
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-brand-cognac px-5 py-2.5 font-body text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-cognac-light hover:shadow-lg active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold touch-manipulation"
            >
              RSVP
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
