'use client';

import { ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { trackEvent } from '@/lib/analytics';
import { SnowGlobe } from './SnowGlobe';
import styles from './ChristmasGift.module.css';

function Snowflake() {
  return (
    <svg viewBox="-32 -32 64 64" className={styles.flake} aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" fill="none">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0-4V-28M-5-24l5 5 5-5M-8-19l8 7 8-7M0-12l6 2 4.4 4" />
            <path d="M0-4l-3-4 3-4 3 4z" fill="currentColor" stroke="none" />
            <circle cy="-28" r="1.6" fill="currentColor" stroke="none" />
            <path d="M8-14l2-4" />
          </g>
        ))}
      </g>
      <circle r="3.5" fill="currentColor" />
    </svg>
  );
}

export function ChristmasGift() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className={`${styles.invitation} group fixed z-40 grid size-14 cursor-pointer place-items-center rounded-full sm:size-17`}
        type="button"
        aria-label="Christmas gift cards"
        aria-haspopup="dialog"
        onClick={() => {
          if (!dialog.current || dialog.current.open) return;
          dialog.current.showModal();
          trackEvent('snowflake_open', { page_path: window.location.pathname });
        }}
      >
        <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-brand-gold/40 bg-brand-forest px-3 py-2 font-accent text-sm italic text-brand-soft-cream shadow-lg group-hover:block group-focus-visible:block pointer-coarse:group-hover:hidden">
          Gift cards
        </span>
        <Snowflake />
        <span className={styles.glint} aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="christmas-title"
        aria-describedby="christmas-message"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className={`${styles.dialog} fixed inset-0 m-auto max-h-[94dvh] w-[calc(100%-2rem)] max-w-[28rem] overflow-y-auto overscroll-contain rounded-3xl p-0 text-center text-brand-warm-white shadow-2xl backdrop:bg-black/55 backdrop:backdrop-blur-sm`}
      >
        <div className={`${styles.card} relative isolate overflow-hidden px-6 sm:px-10`}>
          <button
            type="button"
            aria-label="Close Christmas gift cards"
            onClick={() => dialog.current?.close()}
            className="absolute right-3 top-3 z-10 grid size-11 cursor-pointer place-items-center rounded-full text-brand-soft-cream/85 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand-gold"
          >
            <X size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <SnowGlobe />
          <p className="flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#e5ca88]">
            <span className="h-px w-7 bg-brand-gold/60" />
            <span className="shrink-0">Christmas in Tomball</span>
            <span className="h-px w-7 bg-brand-gold/60" />
          </p>
          <h2 id="christmas-title" className="mt-3 font-display text-[clamp(1.85rem,8.7vw,2.625rem)] leading-tight">
            Give the gift of{' '}
            <Image src="/images/manna-wordmark.png" alt="Manna" width={214} height={64} unoptimized className="mx-auto mt-1 w-[57%] max-w-[214px]" />
          </h2>
          <p id="christmas-message" className="mx-auto mt-4 max-w-[17rem] text-[15px] leading-[1.7] text-balance text-brand-soft-cream/90">
            For the friend you’ve been meaning to meet for coffee.
          </p>
          <Link
            href="/gift-cards?from=snowflake"
            onClick={() => trackEvent('snowflake_gift_cards_click', { page_path: window.location.pathname })}
            onNavigate={() => dialog.current?.close()}
            className="group mt-6 inline-flex min-h-12 items-center justify-center gap-4 rounded-lg bg-[#ebcf90] px-7 py-3 text-sm font-semibold text-brand-forest transition-colors hover:bg-[#f6dfad] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-warm-white"
          >
            View gift cards
            <ArrowRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
      </dialog>
    </>
  );
}
