import type { ReactNode } from 'react';
import type { ChristmasConcept } from '@/lib/christmas';
import { LamplightEmblem, LamplightScene } from './Lamplight';
import { SnowfallEmblem, SnowfallScene } from './Snowfall';
import { WreathEmblem, WreathScene } from './Wreath';
import styles from './ChristmasBanner.module.css';

interface ConceptParts {
  heading: string;
  line: string;
  scene: ReactNode;
  emblem: ReactNode;
  className: string;
}

// Copy approved by Christin (Dec 2026) with the Golden Snowfall concept. No offers, prices, hours or dates on purpose.
const CONCEPTS: Record<ChristmasConcept, ConceptParts> = {
  snowfall: {
    heading: 'Merry Christmas',
    line: 'Warm bread, good company and a seat at our table this season.',
    scene: <SnowfallScene />,
    emblem: <SnowfallEmblem />,
    className: styles.snowfall,
  },
  lamplight: {
    heading: 'Come in from the cold',
    line: 'A warm light, fresh bread and a seat at our table, kept for you this Christmas.',
    scene: <LamplightScene />,
    emblem: <LamplightEmblem />,
    className: styles.lamplight,
  },
  wreath: {
    heading: 'Merry Christmas',
    line: 'Bread braided by hand, shared around one table. Ours is set for you this season.',
    scene: <WreathScene />,
    emblem: <WreathEmblem />,
    className: styles.wreath,
  },
};

interface ChristmasBannerProps {
  concept: ChristmasConcept;
  // The dev comparison page renders banners inside a frame, without the space reserved for the fixed navbar.
  framed?: boolean;
}

export function ChristmasBanner({ concept, framed = false }: ChristmasBannerProps) {
  const { heading, line, scene, emblem, className } = CONCEPTS[concept];
  const headingId = `christmas-heading-${concept}`;

  return (
    <section aria-labelledby={headingId} className={`relative bg-brand-forest ${framed ? '' : 'pt-16 lg:pt-20'}`}>
      <div className={`${styles.banner} ${className}`} data-christmas-banner={concept}>
        <div className={styles.scene} aria-hidden="true">
          {scene}
        </div>
        <div className={styles.content}>
          <div className={styles.emblem} aria-hidden="true">
            {emblem}
          </div>
          <div className={`${styles.copy} relative text-center sm:text-left`}>
            <p className="mb-2 font-body text-[10px] font-medium uppercase tracking-[0.23em] text-[#E2C27A]">Christmas at Manna</p>
            <h2 id={headingId} className="font-display text-[29px] leading-tight text-brand-warm-white sm:text-[36px]">{heading}</h2>
            <span className={styles.rule} aria-hidden="true" />
            <p className="max-w-[440px] font-accent text-[13px] italic leading-relaxed text-[#EADFC9] sm:text-[15px]">{line}</p>
          </div>
        </div>
        <div className={styles.frost} aria-hidden="true" />
      </div>
    </section>
  );
}
