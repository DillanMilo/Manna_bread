'use client';

import { useEffect, useState } from 'react';
import { BraidFlourish } from './ChristmasArt';
import { CHRISTMAS_ENDS_AT_CENTRAL, getActiveChristmasConcept, type ChristmasConcept } from '@/lib/christmas';
import { LamplightTouches } from './Lamplight';
import { SnowfallMenu, SnowfallTouches } from './Snowfall';
import styles from './Wreath.module.css';

// Client-only, like PumpkinTouches, so the decorations never end up in cached server HTML.
// With CHRISTMAS_LIVE false and no dev preview this always renders nothing.
function useChristmasConcept() {
  const [concept, setConcept] = useState<ChristmasConcept | null>(null);

  useEffect(() => {
    const update = () => setConcept(getActiveChristmasConcept());
    const frame = window.requestAnimationFrame(update);
    const remaining = Date.parse(CHRISTMAS_ENDS_AT_CENTRAL) - Date.now();
    const timeoutId = remaining > 0 && remaining < 2_147_000_000
      ? window.setTimeout(update, remaining + 50)
      : undefined;

    return () => {
      window.cancelAnimationFrame(frame);
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return concept;
}

// Wreath concept: a braid flourish on each boundary between the page's main sections and on the footer.
function WreathDividers() {
  const [offsets, setOffsets] = useState<number[]>([]);

  useEffect(() => {
    const measure = () => {
      const boundaries = [...document.querySelectorAll('main > section, main > div, body > footer')]
        .slice(1)
        .map((element) => Math.round(element.getBoundingClientRect().top + window.scrollY));
      setOffsets([...new Set(boundaries)].filter((top) => top > 0));
    };
    const frame = window.requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.dividerLayer} aria-hidden="true">
      {offsets.map((top) => (
        <div key={top} className={styles.dividerSpot} style={{ top }}>
          <BraidFlourish />
        </div>
      ))}
    </div>
  );
}

// Site-wide seasonal layer, mounted once in the root layout.
export function ChristmasTouches() {
  const concept = useChristmasConcept();

  if (concept === 'snowfall') {
    return <SnowfallTouches />;
  }
  if (concept === 'lamplight') {
    return <LamplightTouches />;
  }
  if (concept === 'wreath') {
    return <WreathDividers />;
  }
  return null;
}

// Snow inside the open mobile menu. Only the Snowfall concept has one.
export function ChristmasMenuSnow() {
  const concept = useChristmasConcept();
  return concept === 'snowfall' ? <SnowfallMenu /> : null;
}
