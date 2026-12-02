'use client';

import { useEffect, useId, useRef, useState, type Ref } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';
import { CHESS_CLUB, type ChessNight } from '@/lib/constants';
import { formatChessDate, nextChessNight } from '@/lib/chess-club';
import { trackEvent } from '@/lib/analytics';
import styles from './ChessClubBadge.module.css';

const BADGE_LABEL = 'Kings Gambit Chess Night: RSVP';
const HINT_SEEN_KEY = 'manna-chess-hint-seen';
const HINT_DELAY_MS = 1500;
const HINT_VISIBLE_MS = 6000;
const HINT_FADE_MS = 600;

type CardLocation = 'navbar' | 'mobile_menu';
type HintPhase = 'hidden' | 'shown' | 'leaving';

function readHintSeen(): boolean {
  try {
    return window.localStorage.getItem(HINT_SEEN_KEY) === '1';
  } catch {
    // Storage blocked (private mode, strict settings): treat as seen so it never nags.
    return true;
  }
}

function markHintSeen() {
  try {
    window.localStorage.setItem(HINT_SEEN_KEY, '1');
  } catch {
    // Storage blocked; nothing to remember.
  }
}

interface ChessClubCardProps {
  night: ChessNight | null;
  location: CardLocation;
  cardId: string;
  titleId: string;
  ref: Ref<HTMLDivElement>;
  onClose: () => void;
  className: string;
}

function ChessClubCard({ night, location, cardId, titleId, ref, onClose, className }: ChessClubCardProps) {
  const rsvpUrl = night?.rsvpUrl;

  return (
    <div
      ref={ref}
      id={cardId}
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={`${styles.card} ${className} z-50 overflow-hidden rounded-2xl border border-brand-gold/40 bg-brand-forest p-6 text-center text-brand-warm-white shadow-2xl outline-none`}
    >
      <button
        type="button"
        onClick={onClose}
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

        {night ? (
          <>
            <p className="mt-3 font-body text-sm text-brand-soft-cream">
              {formatChessDate(night.date)} · {night.time}
            </p>
            <div aria-hidden="true" className="mx-auto my-4 h-px w-12 bg-brand-gold/40" />
            <p className="font-accent text-[15px] italic leading-relaxed text-brand-soft-cream/85">{CHESS_CLUB.tagline}</p>
            {rsvpUrl ? (
              <a
                href={rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('chess_rsvp_click', { location, link_url: rsvpUrl })}
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-brand-cognac px-5 py-2.5 font-body text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-cognac-light hover:shadow-lg active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold touch-manipulation"
              >
                RSVP
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="mt-5 font-body text-xs uppercase tracking-[2px] text-brand-soft-cream/60">RSVP opens soon</p>
            )}
          </>
        ) : (
          <>
            <p className="mt-3 font-body text-sm text-brand-soft-cream">{CHESS_CLUB.schedule}</p>
            <div aria-hidden="true" className="mx-auto my-4 h-px w-12 bg-brand-gold/40" />
            <p className="font-body text-xs uppercase tracking-[2px] text-brand-soft-cream/60">New dates coming soon</p>
          </>
        )}
      </div>
    </div>
  );
}

/** First-visit bubble under the desktop badge: appears once, then fades away for good. */
function FirstVisitHint({ onOpen }: { onOpen: () => void }) {
  const [phase, setPhase] = useState<HintPhase>('hidden');

  useEffect(() => {
    if (readHintSeen() || !window.matchMedia('(min-width: 1024px)').matches) return;

    const timers: number[] = [];
    function finish() {
      timers.forEach((timer) => window.clearTimeout(timer));
      setPhase('hidden');
      markHintSeen();
      document.removeEventListener('keydown', onKeyDown);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') finish();
    }

    timers.push(
      window.setTimeout(() => {
        setPhase('shown');
        document.addEventListener('keydown', onKeyDown);
      }, HINT_DELAY_MS),
      window.setTimeout(() => setPhase('leaving'), HINT_DELAY_MS + HINT_VISIBLE_MS),
      window.setTimeout(finish, HINT_DELAY_MS + HINT_VISIBLE_MS + HINT_FADE_MS),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (phase === 'hidden') return null;

  return (
    // Pointer shortcut only; keyboard and screen reader users already have the labelled badge.
    <div
      aria-hidden="true"
      onClick={onOpen}
      className={`${styles.hint} ${phase === 'leaving' ? styles.hintLeaving : ''} absolute left-1/2 top-full z-50 mt-3 -translate-x-1/2 cursor-pointer whitespace-nowrap rounded-xl border border-brand-gold/50 bg-brand-soft-cream px-3.5 py-2 font-body text-xs text-brand-forest shadow-lg`}
    >
      <span className="absolute -top-[5px] left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-l border-t border-brand-gold/50 bg-brand-soft-cream" />
      <span className="relative">
        <span className="font-semibold text-brand-walnut">New:</span> Chess Night <span className="text-brand-gold">♟&#xFE0E;</span> Tap to RSVP
      </span>
    </div>
  );
}

/** Badge or menu row that opens the chess night card. */
function ChessClubPopover({ location }: { location: CardLocation }) {
  const [open, setOpen] = useState(false);
  // Worked out on the client when the card opens, so the date moves on without a redeploy.
  const [night, setNight] = useState<ChessNight | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardId = useId();
  const titleId = useId();
  const isNavbar = location === 'navbar';

  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus({ preventScroll: true });
  }

  function toggle() {
    if (open) {
      close();
      return;
    }
    setNight(nextChessNight(CHESS_CLUB.events, new Date()));
    setOpen(true);
    if (isNavbar) markHintSeen();
    trackEvent('chess_badge_open', { location });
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
      className={isNavbar ? 'relative hidden shrink-0 lg:block' : undefined}
      onBlur={(event) => {
        // Close when keyboard focus moves elsewhere on the page. A null target
        // (clicking non-focusable space, Safari link clicks) is left to the outside-click handler.
        const next = event.relatedTarget as Node | null;
        if (open && next && !wrapperRef.current?.contains(next)) close(false);
      }}
    >
      {isNavbar ? (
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
          <span aria-hidden="true" className={`${styles.pulse} relative block size-10 rounded-full ring-1 ring-brand-gold/70 shadow-[0_0_12px_rgba(201,168,76,0.25)]`}>
            <Image
              src={CHESS_CLUB.logo}
              alt=""
              width={80}
              height={80}
              className={`${styles.logo} size-full rounded-full object-cover`}
            />
          </span>
        </button>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={toggle}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={cardId}
          className="flex min-h-[56px] w-full items-center gap-3 py-2 pl-2 text-left touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
        >
          <span aria-hidden="true" className="block size-10 shrink-0 rounded-full ring-1 ring-brand-gold/70 shadow-[0_0_12px_rgba(201,168,76,0.25)]">
            <Image src={CHESS_CLUB.logo} alt="" width={80} height={80} className="size-full rounded-full object-cover" />
          </span>
          <span className="flex flex-col">
            <span className="font-body text-lg leading-snug text-brand-gold">{CHESS_CLUB.eyebrow}</span>
            <span className="font-body text-[11px] uppercase tracking-[2px] text-white/60">Tap to RSVP</span>
          </span>
        </button>
      )}

      {isNavbar && !open && <FirstVisitHint onOpen={toggle} />}

      {open && (
        <ChessClubCard
          ref={cardRef}
          night={night}
          location={location}
          cardId={cardId}
          titleId={titleId}
          onClose={() => close()}
          className={isNavbar ? 'absolute right-0 top-full mt-3 w-80' : 'fixed inset-x-4 top-[4.5rem] mx-auto max-w-xs'}
        />
      )}
    </div>
  );
}

/** Small round club badge for the desktop navbar, opening a quiet RSVP card. */
export function ChessClubBadge() {
  return <ChessClubPopover location="navbar" />;
}

/** Chess night row inside the mobile menu, opening the same card as a pop-over. */
export function ChessClubMenuRow() {
  return <ChessClubPopover location="mobile_menu" />;
}
