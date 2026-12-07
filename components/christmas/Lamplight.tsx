import type { CSSProperties } from 'react';
import { Lamppost, LinePine } from './ChristmasArt';
import styles from './Lamplight.module.css';

// Concept 2: Lamplight in the Snow. A gold Victorian lamp glowing on a hushed snowy evening.

// [left %, size px, delay s, duration s, sway px, rest px, show on mobile]
const SNOW = Array.from({ length: 26 }, (_, i) => [
  (i * 41 + 3) % 100,
  2 + ((i * 3) % 4),
  -((i * 23) % 150) / 10,
  12 + ((i * 11) % 8),
  (i % 2 ? 1 : -1) * (6 + ((i * 7) % 12)),
  30 + ((i * 47) % 160),
  i % 2 === 0 ? 1 : 0,
]);

// [left %, height px, show on mobile]
const PINES = [[2, 64, 0], [6.5, 92, 1], [11, 54, 0], [88, 58, 0], [92.5, 96, 1], [97, 66, 0]];

// [left %, delay s, duration s, sway px]
const TOUCH_SNOW = [[3, -4, 30, 14], [96, -16, 34, -12], [8, -25, 36, 10], [91, -9, 32, -14], [50, -30, 40, 18]];

export function LamplightScene() {
  return (
    <>
      <div className={styles.sky} />
      {PINES.map(([left, height, mobile]) => (
        <span key={left} className={`${styles.pine} ${mobile ? '' : styles.desktopOnly}`} style={{ left: `${left}%`, height }}>
          <LinePine />
        </span>
      ))}
      <svg className={styles.ground} viewBox="0 0 1440 90" preserveAspectRatio="none" fill="none">
        <path d="M0 52C180 30 360 26 520 40C700 56 860 22 1040 30C1210 38 1330 52 1440 44V90H0Z" fill="#F5F2ED" fillOpacity=".14" />
        <path d="M0 70C220 52 420 58 640 66C860 74 1100 54 1440 64V90H0Z" fill="#F5F2ED" fillOpacity=".22" />
        <path d="M0 52C180 30 360 26 520 40C700 56 860 22 1040 30C1210 38 1330 52 1440 44" stroke="#E2C27A" strokeOpacity=".45" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {SNOW.map(([left, size, delay, duration, sway, rest, mobile]) => (
        <span key={left} className={`${styles.fall} ${mobile ? '' : styles.desktopOnly}`} style={{
          left: `${left}%`, width: size, height: size, '--delay': `${delay}s`, '--duration': `${duration}s`,
          '--sway': `${sway}px`, '--rest': `${rest}px`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.flake} /></span>
        </span>
      ))}
    </>
  );
}

export function LamplightEmblem() {
  return (
    <div className={styles.lamp}>
      <div className={styles.pool} />
      <div className={styles.halo} />
      <div className={styles.haloInner} />
      <div className={styles.post}><Lamppost /></div>
    </div>
  );
}

// Site-wide layer: a soft, warm lamplit glow at the edges of the screen and an occasional snowflake.
export function LamplightTouches({ contained = false }: { contained?: boolean }) {
  return (
    <div className={`${styles.touches} ${contained ? styles.contained : ''}`} aria-hidden="true">
      <div className={styles.vignette} />
      {TOUCH_SNOW.map(([left, delay, duration, sway], i) => (
        <span key={left} className={`${styles.fall} ${i > 2 ? styles.desktopOnly : ''}`} style={{
          left: `${left}%`, width: 4, height: 4, '--delay': `${delay}s`, '--duration': `${duration}s`,
          '--sway': `${sway}px`, '--rest': `${(i * 23 + 12) % 85}vh`,
        } as CSSProperties}>
          <span className={styles.sway}><span className={styles.flake} /></span>
        </span>
      ))}
    </div>
  );
}
