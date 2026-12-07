import type { CSSProperties } from 'react';
import { LineSnowflake } from './ChristmasArt';
import styles from './Snowfall.module.css';

// Concept 1: Golden Snowfall. Soft gold flecks at three depths plus a few hand-drawn gold snowflakes.

interface Particle {
  left: number;
  size: number;
  delay: number;
  duration: number;
  sway: number;
  opacity: number;
  rest: number;
  mobile: boolean;
}

// Deterministic spread (no Math.random) so server and client always agree.
function makeFlecks(count: number, band?: 'edges'): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const raw = (i * 37 + 11) % 100;
    // On the site-wide layer, keep flecks in the outer margins so they never sit over text.
    const left = band === 'edges' ? (i % 2 ? 90 + (raw % 9) : 1 + (raw % 9)) : raw;
    const size = 3 + ((i * 7) % 5) * 3;
    return {
      left,
      size,
      delay: -((i * 29) % 160) / 10,
      duration: 13 + ((i * 13) % 9) + size * 0.3,
      sway: (i % 2 ? 1 : -1) * (8 + ((i * 5) % 16)),
      // Big flecks are "close to the lens": softer and fainter, like bokeh.
      opacity: size >= 12 ? 0.32 : size >= 9 ? 0.55 : 0.8,
      rest: 20 + ((i * 53) % 150),
      mobile: i % 2 === 0,
    };
  });
}

const BANNER_FLECKS = makeFlecks(30);
const TOUCH_FLECKS = makeFlecks(16, 'edges');
const MENU_FLECKS = makeFlecks(14);

// [left %, size px, delay s, duration s, sway px, rest px, show on mobile]
const BANNER_FLAKES = [
  [6, 26, -3, 17, 18, 120, 1], [17, 16, -11, 20, -14, 40, 0], [29, 20, -6, 18, 16, 150, 0],
  [63, 18, -14, 19, -18, 60, 0], [74, 30, -1, 16, 20, 140, 1], [86, 18, -8, 21, -12, 30, 1],
  [95, 22, -16, 18, 14, 100, 0],
];
// [left %, size px, delay s, duration s, sway px]
const TOUCH_FLAKES = [[4, 16, -9, 34, 16], [95, 14, -22, 38, -14], [92, 11, -2, 30, 12]];

function fleckStyle(p: Particle): CSSProperties {
  return {
    left: `${p.left}%`, width: p.size, height: p.size,
    '--delay': `${p.delay}s`, '--duration': `${p.duration}s`, '--sway': `${p.sway}px`,
    '--o': p.opacity, '--rest': `${p.rest}px`,
  } as CSSProperties;
}

export function SnowfallScene() {
  return (
    <>
      <div className={styles.glow} />
      {BANNER_FLECKS.map((p, i) => (
        <span key={i} className={`${styles.fall} ${p.mobile ? '' : styles.desktopOnly}`} style={fleckStyle(p)}>
          <span className={styles.sway}><span className={styles.fleck} /></span>
        </span>
      ))}
      {BANNER_FLAKES.map(([left, size, delay, duration, sway, rest, mobile]) => (
        <span key={left} className={`${styles.fall} ${mobile ? '' : styles.desktopOnly}`} style={{
          left: `${left}%`, width: size, height: size, '--delay': `${delay}s`, '--duration': `${duration}s`,
          '--sway': `${sway}px`, '--o': 0.9, '--rest': `${rest}px`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.flake}><LineSnowflake strokeWidth={3} /></span></span>
        </span>
      ))}
    </>
  );
}

export function SnowfallEmblem() {
  return (
    <div className={styles.emblem}>
      <div className={styles.emblemFlake}><LineSnowflake strokeWidth={2.2} /></div>
    </div>
  );
}

// Site-wide layer: a sparse, slow gold snowfall in the page margins. Never takes clicks.
export function SnowfallTouches({ contained = false }: { contained?: boolean }) {
  return (
    <div className={`${styles.touches} ${contained ? styles.contained : ''}`} aria-hidden="true">
      {TOUCH_FLECKS.map((p, i) => (
        <span key={i} className={`${styles.fall} ${styles.slow} ${p.mobile ? '' : styles.desktopOnly}`} style={{
          ...fleckStyle(p), '--duration': `${p.duration * 2}s`, '--delay': `${p.delay * 2}s`,
          '--o': p.opacity * 0.7, '--rest': `${(i * 41) % 88}vh`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.fleck} /></span>
        </span>
      ))}
      {TOUCH_FLAKES.map(([left, size, delay, duration, sway]) => (
        <span key={left} className={`${styles.fall} ${styles.slow}`} style={{
          left: `${left}%`, width: size, height: size, '--delay': `${delay}s`, '--duration': `${duration}s`,
          '--sway': `${sway}px`, '--o': 0.6, '--rest': `${(left * 7) % 80}vh`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.flake}><LineSnowflake strokeWidth={3.2} /></span></span>
        </span>
      ))}
    </div>
  );
}

// [left %, size px, delay s, duration s, sway px]
const MENU_FLAKES = [[8, 18, -4, 15, 14], [52, 14, -10, 18, -12], [88, 20, -1, 16, 16]];

// Mobile menu: gold snow falling behind the links while the menu is open. Never takes taps.
export function SnowfallMenu() {
  return (
    <div className={styles.menuScene} aria-hidden="true">
      {MENU_FLECKS.map((p, i) => (
        <span key={i} className={styles.fall} style={{ ...fleckStyle(p), '--o': p.opacity * 0.75 } as CSSProperties}>
          <span className={styles.sway}><span className={styles.fleck} /></span>
        </span>
      ))}
      {MENU_FLAKES.map(([left, size, delay, duration, sway]) => (
        <span key={left} className={styles.fall} style={{
          left: `${left}%`, width: size, height: size, '--delay': `${delay}s`, '--duration': `${duration}s`,
          '--sway': `${sway}px`, '--o': 0.55, '--rest': `${(left * 5) % 300}px`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.flake}><LineSnowflake strokeWidth={3.2} /></span></span>
        </span>
      ))}
    </div>
  );
}
