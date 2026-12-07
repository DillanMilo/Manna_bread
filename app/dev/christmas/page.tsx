import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ChristmasBanner } from '@/components/christmas/ChristmasBanner';
import { LamplightTouches } from '@/components/christmas/Lamplight';
import { SnowfallTouches } from '@/components/christmas/Snowfall';
import { WreathDivider } from '@/components/christmas/Wreath';
import { CHRISTMAS_CONCEPTS, CHRISTMAS_CONCEPT_NAMES, type ChristmasConcept } from '@/lib/christmas';

// Dev-only side by side comparison of the three Christmas concepts. 404 outside `next dev`,
// never indexed, and not linked from the nav, footer or sitemap.
export const metadata: Metadata = {
  title: process.env.NODE_ENV === 'development' ? 'Christmas concepts (dev)' : undefined,
  robots: { index: false, follow: false },
};

const SUMMARIES: Record<ChristmasConcept, string> = {
  snowfall: 'Soft gold snow at three depths, a slowly turning gold snowflake in the arch. Site-wide: sparse gold snow in the page margins.',
  lamplight: 'A gold Victorian lamp glowing on a snowy evening, halo breathing. Site-wide: a warm lamplit glow at the screen edges and the odd snowflake.',
  wreath: 'A wreath of braided Christmas bread in Manna’s arch, a shimmer travelling round the braid. Site-wide: braid flourishes on section dividers.',
};

function MockSection({ tone }: { tone: 'cream' | 'forest' }) {
  const cream = tone === 'cream';
  return (
    <div className={`${cream ? 'bg-brand-soft-cream text-brand-charcoal' : 'bg-brand-forest text-brand-warm-white'} px-16 py-14 text-center`}>
      <p className={`font-body text-[11px] uppercase tracking-[0.2em] ${cream ? 'text-brand-cognac' : 'text-brand-gold'}`}>Sample section</p>
      <h3 className={`mt-2 font-display text-[34px] ${cream ? 'text-brand-walnut' : ''}`}>The rest of the page</h3>
      <p className={`mx-auto mt-3 max-w-xl font-body text-[15px] leading-[1.7] ${cream ? 'text-brand-olive' : 'text-[#EADFC9]'}`}>
        Stand-in content so you can see how the site-wide touch layer sits over real sections without covering text.
      </p>
    </div>
  );
}

function ConceptFrame({ concept }: { concept: ChristmasConcept }) {
  return (
    <section className="mb-20">
      <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h2 className="font-display text-[28px] text-brand-warm-white">{CHRISTMAS_CONCEPT_NAMES[concept]}</h2>
        <code className="font-body text-[12px] text-brand-gold">NEXT_PUBLIC_PREVIEW_CHRISTMAS={concept} npm run dev</code>
      </div>
      <p className="mb-5 max-w-3xl font-body text-[14px] leading-[1.7] text-[#EADFC9]">{SUMMARIES[concept]}</p>
      <div className="overflow-x-auto rounded-2xl border border-[#c9a84c55]">
        <div className="relative h-[760px] min-w-[1200px] overflow-hidden bg-brand-forest">
          <ChristmasBanner concept={concept} framed />
          {concept === 'wreath' && <div className="relative z-10 -my-[14px]"><WreathDivider /></div>}
          <MockSection tone="cream" />
          {concept === 'wreath' && <div className="relative z-10 -my-[14px]"><WreathDivider /></div>}
          <MockSection tone="forest" />
          {concept === 'snowfall' && <SnowfallTouches contained />}
          {concept === 'lamplight' && <LamplightTouches contained />}
        </div>
      </div>
    </section>
  );
}

export default function ChristmasConceptsPage() {
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  return (
    <main className="bg-[#18211c] px-6 pb-10 pt-28 sm:px-10">
      <div className="mx-auto max-w-[1440px]">
        <p className="font-body text-[11px] uppercase tracking-[0.2em] text-brand-gold">Dev only · MANNA-CHRISTMAS</p>
        <h1 className="mt-2 mb-3 font-display text-[40px] text-brand-warm-white">Christmas concepts</h1>
        <p className="mb-12 max-w-3xl font-body text-[15px] leading-[1.7] text-[#EADFC9]">
          Three directions shown at desktop width with their site-wide touches. Copy is sample copy for review.
          To check mobile, run the dev server with the preview variable and open the homepage at 390px.
        </p>
        {CHRISTMAS_CONCEPTS.map((concept) => (
          <ConceptFrame key={concept} concept={concept} />
        ))}
      </div>
    </main>
  );
}
