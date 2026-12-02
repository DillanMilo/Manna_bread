export const BRAND = {
  name: 'Manna Bakery',
  tagline: 'Bread from Heaven',
  description: 'Handcrafted breads, pastries with character, and a space that feels like home.',
  founder: 'Christin',
};

export const FEATURES = {
  // Show ordering links to Manna's hosted Toast ordering page.
  onlineOrdering: true,
  // Kings Gambit chess night badge in the navbar. Set to false to hide it everywhere.
  chessClub: true,
} as const;

export const CHESS_CLUB = {
  name: 'Kings Gambit Chess Club',
  eyebrow: 'Chess Night at Manna',
  tagline: 'All are welcome · Reservations recommended · Limited space.',
  // Next chess night; update these two lines for future dates.
  nextDate: 'Monday, 7 December',
  nextTime: '6 to 8:30 PM',
  // Same link the flyer QR code uses.
  rsvpUrl: 'https://the.mov/e/AJowzFDbhbg56ziQC3np',
  logo: '/images/kings-gambit-logo-160.webp',
} as const;

export const CONTACT = {
  address: {
    street: '306 Commerce St',
    city: 'Tomball',
    state: 'TX',
    zip: '77375',
  },
  mapQuery: 'Manna+Bread+from+Heaven,+306+Commerce+St,+Tomball,+TX+77375',
  phone: '(832) 843-3999',
  email: 'support@mannabreadfromheaven.com',
  hours: {
    mondayThroughSaturday: '7:00 AM – 4:00 PM',
    sunday: 'Closed',
  },
};

export const SOCIAL = {
  instagram: 'https://www.instagram.com/manna_bakeries?igsh=am00OTF5cDB4aXAw',
  facebook: 'https://www.facebook.com/share/18HD2Sg3WV/?mibextid=wwXIfr',
};

export const TOAST = {
  restaurantId: '235277',
  slug: 'manna-bread-from-heaven-306-commerce-st',
  orderOnline: 'https://www.toasttab.com/local/order/manna-bread-from-heaven-306-commerce-st',
  menu: 'https://www.toasttab.com/local/order/manna-bread-from-heaven-306-commerce-st',
  giftCards: 'https://order.toasttab.com/egiftcards/manna-bread-from-heaven-306-commerce-st',
  rewards: 'https://www.toasttab.com/manna-bread-from-heaven-306-commerce-st/rewardsLookup',
  signIn: 'https://www.toasttab.com/local/order/manna-bread-from-heaven-306-commerce-st',
  cart: 'https://www.toasttab.com/local/order/manna-bread-from-heaven-306-commerce-st',
};

export const NAV_LINKS = [
  { label: 'Menu', href: '/menu' },
  { label: 'Story', href: '/our-story' },
  { label: 'Catering', href: '/catering' },
  { label: 'Gift Cards', href: '/gift-cards' },
  { label: 'Rentals', href: '/rentals' },
  { label: 'Join Our Team', href: '/careers' },
];
