import { createPageMetadata } from '@/lib/seo';
import { Hero } from '@/components/sections/Hero';
import { TimedVisibility } from '@/components/ui/TimedVisibility';
import { CoffeeDayBanner } from '@/components/sections/CoffeeDayBanner';
import { PumpkinDayBanner } from '@/components/sections/PumpkinDayBanner';
import { ThanksgivingBanner } from '@/components/sections/ThanksgivingBanner';
import { ChristmasGift } from '@/components/christmas/ChristmasGift';
import { ChristmasBanner } from '@/components/christmas/ChristmasBanner';
import { Story } from '@/components/sections/Story';
import { WelcomeInterlude } from '@/components/sections/WelcomeInterlude';
import { FeaturedMenu } from '@/components/sections/FeaturedMenu';

import { KeywordCarousel } from '@/components/sections/KeywordCarousel';
import { Experience } from '@/components/sections/Experience';
import { Testimonials } from '@/components/sections/Testimonials';
import { FounderInterlude } from '@/components/sections/FounderInterlude';
import { Services } from '@/components/sections/Services';
import { Contact } from '@/components/sections/Contact';
import { isPumpkinDayPreview, PUMPKIN_DAY_ENDS_AT_CENTRAL } from '@/lib/pumpkinDay';
import { isThanksgivingPreview, THANKSGIVING_ENDS_AT_CENTRAL } from '@/lib/thanksgiving';
import { CHRISTMAS_ENDS_AT_CENTRAL, getActiveChristmasConcept, getChristmasPreview } from '@/lib/christmas';

const COFFEE_DAY_BANNER_ENDS_AT_CENTRAL = '2026-09-29T20:00:00-05:00';

// Gift cards stay available year-round. The invitation ends after Christmas Day in Tomball.
const CHRISTMAS_GIFT_ENDS_AT_CENTRAL = '2026-12-26T00:00:00-06:00';

// Rebuild the static HTML hourly so expired timed banners drop out of the server HTML.
export const revalidate = 3600;

export const metadata = createPageMetadata(
  'Tomball Bakery, Breakfast & Coffee',
  'Manna Bakery is a handcrafted bakery, café, and gathering place in Old Town Tomball, Texas—made for good food, unhurried moments, and community.',
  '/',
);

// Skip expired promos at render time so their text never reaches the server HTML.
// TimedVisibility still handles the live client-side cutoff while a promo is running.
function hasNotEnded(endsAt: string) {
  return Date.now() < Date.parse(endsAt);
}

export default function HomePage() {
  const showCoffeeDayBanner = hasNotEnded(COFFEE_DAY_BANNER_ENDS_AT_CENTRAL);
  const previewPumpkinDayBanner = isPumpkinDayPreview();
  const showPumpkinDayBanner = previewPumpkinDayBanner || hasNotEnded(PUMPKIN_DAY_ENDS_AT_CENTRAL);
  const previewThanksgivingBanner = isThanksgivingPreview();
  const showThanksgivingBanner = previewThanksgivingBanner || hasNotEnded(THANKSGIVING_ENDS_AT_CENTRAL);
  // Null unless CHRISTMAS_LIVE is on or a dev preview is set, so production output is unchanged for now.
  const christmasConcept = getActiveChristmasConcept();

  return (
    <main>
      {showCoffeeDayBanner && (
        <TimedVisibility endsAt={COFFEE_DAY_BANNER_ENDS_AT_CENTRAL}>
          <CoffeeDayBanner />
        </TimedVisibility>
      )}
      {showPumpkinDayBanner && (
        previewPumpkinDayBanner ? <PumpkinDayBanner /> : (
          <TimedVisibility endsAt={PUMPKIN_DAY_ENDS_AT_CENTRAL}>
            <PumpkinDayBanner />
          </TimedVisibility>
        )
      )}
      {showThanksgivingBanner && (
        previewThanksgivingBanner ? <ThanksgivingBanner /> : (
          <TimedVisibility endsAt={THANKSGIVING_ENDS_AT_CENTRAL}>
            <ThanksgivingBanner />
          </TimedVisibility>
        )
      )}
      {christmasConcept && (
        getChristmasPreview() ? <ChristmasBanner concept={christmasConcept} /> : (
          <TimedVisibility endsAt={CHRISTMAS_ENDS_AT_CENTRAL}>
            <ChristmasBanner concept={christmasConcept} />
          </TimedVisibility>
        )
      )}
      <Hero />
      {hasNotEnded(CHRISTMAS_GIFT_ENDS_AT_CENTRAL) && (
        <TimedVisibility endsAt={CHRISTMAS_GIFT_ENDS_AT_CENTRAL}>
          <ChristmasGift />
        </TimedVisibility>
      )}
      <Story />
      <WelcomeInterlude />
      <FeaturedMenu />
      <KeywordCarousel />
      <Experience />
      <Testimonials />
      <FounderInterlude />
      <Services />
      <Contact />
    </main>
  );
}
