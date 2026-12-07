import type { CSSProperties } from 'react';
import { BraidedWreath, BraidFlourish, Glint } from './ChristmasArt';
import styles from './Wreath.module.css';

// Concept 3: The Braided Wreath. A gold line-art wreath of braided Christmas bread in Manna's arch,
// a nod to the German Christmas Market and old-world holiday baking.

// Glints sit around the braid and light up one after another, so a shimmer travels round the wreath.
const GLINT_COUNT = 12;
const GLINTS = Array.from({ length: GLINT_COUNT }, (_, i) => {
  const angle = (i / GLINT_COUNT) * 360 - 90;
  return { angle, size: i % 3 === 0 ? 12 : 8, delay: (i / GLINT_COUNT) * 6 };
});

// [left %, top %, size px, delay s, duration s, show on mobile]
const FLECKS = [
  [6, 70, 5, -2, 11, 1], [14, 30, 3, -7, 13, 0], [31, 82, 4, -4, 12, 0], [46, 18, 3, -9, 14, 0],
  [58, 76, 4, -1, 12, 1], [71, 34, 5, -6, 13, 0], [83, 72, 3, -3, 11, 1], [94, 26, 4, -8, 14, 1],
];

// [left %, width px, show on mobile]
const ARCHES = [[3, 120, 0], [13, 120, 0], [78, 120, 0], [88, 120, 0]];

export function WreathScene() {
  return (
    <>
      {ARCHES.map(([left, width]) => (
        <span key={left} className={styles.alcove} style={{ left: `${left}%`, width }} />
      ))}
      {FLECKS.map(([left, top, size, delay, duration, mobile]) => (
        <span key={left} className={`${styles.fleck} ${mobile ? '' : styles.desktopOnly}`} style={{
          left: `${left}%`, top: `${top}%`, width: size, height: size, '--delay': `${delay}s`, '--duration': `${duration}s`,
        } as CSSProperties} />
      ))}
    </>
  );
}

export function WreathEmblem() {
  return (
    <div className={styles.arch}>
      <div className={styles.wreathGlow} />
      <div className={styles.wreath}>
        <BraidedWreath />
        {GLINTS.map(({ angle, size, delay }) => (
          <span key={angle} className={styles.glintSpot} style={{ '--angle': `${angle}deg` } as CSSProperties}>
            <span className={styles.glint} style={{ width: size, height: size, '--delay': `${delay}s` } as CSSProperties}>
              <Glint />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

// A braid flourish that sits on a section divider.
export function WreathDivider() {
  return (
    <div className={styles.divider} aria-hidden="true">
      <BraidFlourish />
    </div>
  );
}
