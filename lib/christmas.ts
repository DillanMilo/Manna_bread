// Christmas (MANNA-CHRISTMAS). Three concepts were built; Christin chose Golden Snowfall and it is live.
// See docs/christmas-design-handoff.md for how to preview each one and how to switch one on.

export const CHRISTMAS_CONCEPTS = ['snowfall', 'lamplight', 'wreath'] as const;
export type ChristmasConcept = (typeof CHRISTMAS_CONCEPTS)[number];

export const CHRISTMAS_CONCEPT_NAMES: Record<ChristmasConcept, string> = {
  snowfall: 'Golden Snowfall',
  lamplight: 'Lamplight in the Snow',
  wreath: 'The Braided Wreath',
};

// 11:59 PM Central (CST, UTC-6) on Friday 1 Jan 2027. Christmas switches itself off here.
export const CHRISTMAS_ENDS_AT_CENTRAL = '2027-01-01T23:59:00-06:00';

// Going live is a one-line decision: set CHRISTMAS_LIVE to true and pick the concept below.
// While this is false, production renders exactly what it did before the exploration.
export const CHRISTMAS_LIVE = true;
export const CHRISTMAS_LIVE_CONCEPT: ChristmasConcept = 'snowfall';

function isChristmasConcept(value: string | undefined): value is ChristmasConcept {
  return CHRISTMAS_CONCEPTS.includes(value as ChristmasConcept);
}

// Local review only: `NEXT_PUBLIC_PREVIEW_CHRISTMAS=snowfall|lamplight|wreath npm run dev` shows that
// concept on the homepage (banner) and site-wide (touches).
// Client review: a Vercel preview built from CHRISTMAS_REVIEW_BRANCH shows CHRISTMAS_REVIEW_CONCEPT.
// Production ignores both, so with CHRISTMAS_LIVE false the live site is unchanged.
export const CHRISTMAS_REVIEW_BRANCH = 'ops/manna-christmas-design';
export const CHRISTMAS_REVIEW_CONCEPT: ChristmasConcept = 'snowfall';

export function getChristmasPreview(): ChristmasConcept | null {
  if (
    process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview' &&
    process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF === CHRISTMAS_REVIEW_BRANCH
  ) {
    return CHRISTMAS_REVIEW_CONCEPT;
  }
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }
  const value = process.env.NEXT_PUBLIC_PREVIEW_CHRISTMAS;
  return isChristmasConcept(value) ? value : null;
}

// The concept to show right now, or null for none.
export function getActiveChristmasConcept(now = Date.now()): ChristmasConcept | null {
  const preview = getChristmasPreview();
  if (preview) {
    return preview;
  }
  return CHRISTMAS_LIVE && now < Date.parse(CHRISTMAS_ENDS_AT_CENTRAL) ? CHRISTMAS_LIVE_CONCEPT : null;
}
