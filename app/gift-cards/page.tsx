import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GiftCardVine } from '@/components/ui/ScrollVine';
import { HeadingPumpkin } from '@/components/sections/PumpkinTouches';
import { CONTACT, TOAST } from '@/lib/constants';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata(
  'Bakery Gift Cards',
  'Send a Manna Bakery digital gift card by text or email, or schedule it for a birthday or Christmas morning. Use it at 306 Commerce St in Old Town Tomball.',
  '/gift-cards',
);

interface GiftCardStep {
  title: string;
  body: string;
}

interface GiftCardQuestion {
  question: string;
  answer: ReactNode;
}

const STEPS: GiftCardStep[] = [
  {
    title: 'Pick an amount',
    body: 'Choose $25, $50, $100 or $200, or type in your own amount. You can add a personal message too.',
  },
  {
    title: 'Send it',
    body: 'We can text or email it to them, or send it to you so you can hand it over yourself.',
  },
  {
    title: 'Use it at Manna',
    body: `Show it on your phone at the counter at ${CONTACT.address.street}. We'll scan it or type in the card number.`,
  },
];

const QUESTIONS: GiftCardQuestion[] = [
  {
    question: 'Can I send it on a certain day?',
    answer: "Yes. Pick Later at checkout and choose the date and time. It's a nice way to have it land on a birthday or on Christmas morning.",
  },
  {
    question: 'How do I check the balance?',
    answer: (
      <>
        Use the{' '}
        <a
          href={TOAST.giftCards}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-gold underline underline-offset-4 hover:text-brand-cognac-light transition-colors"
        >
          Check Balance link
        </a>{' '}
        at the top of our gift card page, or just ask us at the counter.
      </>
    ),
  },
  {
    question: 'Where can I use it?',
    answer: `Here at Manna, ${CONTACT.address.street} in Old Town Tomball. It works on anything we sell, from a loaf to your morning coffee.`,
  },
];

export default function GiftCardsPage() {
  return (
    <main className="bg-brand-forest pb-14 sm:pb-20 md:pb-28">
      <div className="relative isolate grid min-h-[85svh] place-items-center overflow-hidden px-6 pt-24 pb-10 lg:pt-32 lg:pb-16">
        <GiftCardVine className="-z-10 opacity-45" />
        <div className="grid w-full max-w-5xl items-center justify-items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div aria-hidden="true" className="relative w-[min(75vw,35svh,22rem)] -rotate-5 lg:w-full">
            <div className="absolute -inset-10 -z-10 rounded-full bg-brand-gold/15 blur-3xl" />
            <Image
              src="/images/Bread from Heaven.PNG"
              alt=""
              width={1050}
              height={600}
              sizes="(min-width: 1024px) 472px, (min-width: 480px) 352px, 75vw"
              className="w-full rounded-2xl border border-brand-gold/75 shadow-2xl shadow-black/50"
            />
            <div className="absolute inset-2 rounded-[10px] border border-brand-gold/35" />
          </div>
          <div className="max-w-md text-center lg:text-left">
            <HeadingPumpkin />
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
              Digital gift cards
            </p>
            <h1 className="font-display text-4xl leading-[1.14] text-balance sm:text-5xl lg:text-6xl">
              Give the gift of Manna
            </h1>
            <p className="mt-5 text-[15px] leading-[1.75] text-pretty text-brand-soft-cream/90 sm:text-base">
              Choose an amount and write a little note. Send it by email or text today, or pick a date for it to arrive.
            </p>
            <a
              data-gift-card-purchase
              href={TOAST.giftCards}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-[#ebcf90] px-7 py-3.5 text-sm font-semibold text-brand-forest transition-colors hover:bg-[#f6dfad] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-warm-white"
            >
              Purchase Gift Card <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="mt-3 text-xs text-brand-sage-light">Opens Toast in a new tab</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
        <section className="mt-16 sm:mt-20 md:mt-24" aria-labelledby="gift-card-steps">
          <SectionHeader label="Gift Cards" title="How it works" light />
          <ol id="gift-card-steps" className="grid gap-4 sm:gap-6 md:grid-cols-3 text-left">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="bg-brand-forest-mid/50 border border-white/10 rounded-2xl p-6 sm:p-7"
              >
                <p className="font-display text-2xl text-brand-gold mb-3">{index + 1}</p>
                <h3 className="font-display text-xl font-medium text-white mb-2">{step.title}</h3>
                <p className="font-body text-[15px] text-white/70 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 sm:mt-20 md:mt-24" aria-labelledby="gift-card-questions">
          <SectionHeader label="Questions" title="Common questions" light />
          <dl id="gift-card-questions" className="max-w-2xl mx-auto text-left divide-y divide-white/10 border-y border-white/10">
            {QUESTIONS.map((item) => (
              <div key={item.question} className="py-5 sm:py-6">
                <dt className="font-display text-lg sm:text-xl font-medium text-white mb-2">{item.question}</dt>
                <dd className="font-body text-[15px] text-white/70 leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
