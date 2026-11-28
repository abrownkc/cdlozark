/**
 * ─────────────────────────────────────────────────────────────
 *  CASA DEL LAGO — SITE CONTENT
 *  Almost everything you'd ever want to change lives in this file.
 *  Edit the text, save, and the site rebuilds automatically on deploy.
 *  Lines marked TODO need your input before launch.
 * ─────────────────────────────────────────────────────────────
 */
import exteriorLakeside from '../assets/photos/exterior-lakeside.jpg';
import sideDeck from '../assets/photos/side-deck.jpg';
import upperDeckView from '../assets/photos/upper-deck-view.jpg';
import livingRoom from '../assets/photos/living-room.jpg';
import privateDock from '../assets/photos/private-dock.jpg';

export const photos = {
  exteriorLakeside,
  sideDeck,
  upperDeckView,
  livingRoom,
  privateDock,
};

export const site = {
  name: 'Casa Del Lago',
  tagline: 'Your lakefront basecamp on the Lake of the Ozarks',
  description:
    'Lakefront 3-bedroom, 3-bath home with a private dock, swim ladder, sun deck and 12×32 boat slip in Gravois Mills, Lake of the Ozarks. Sleeps 9 in beds (up to 12). Book direct and save.',
  url: 'https://www.cdlozark.com',

  // Shown publicly. Many hosts only reveal the street address after booking, for security.
  publicLocation: 'Gravois Mills, MO · Lake of the Ozarks',
  // Used only for search engines (structured data) and the map. Leave street blank to hide it.
  address: {
    street: '', // e.g. '29461 Mill Creek Marina Rd' — left blank on purpose; see README
    city: 'Gravois Mills',
    region: 'MO',
    postalCode: '65037',
    country: 'US',
  },
  mapQuery: 'Gravois Mills, MO 65037',

  stats: {
    bedrooms: 3,
    bathrooms: 3,
    sleepsInBeds: 9,
    maxGuests: 12,
  },

  contact: {
    email: 'stay@cdlozark.com', // TODO: your real booking email
    phone: '', // optional, e.g. '(555) 555-5555'
  },

  social: {
    instagram: '', // TODO e.g. 'https://instagram.com/cdlozark'
    facebook: '',
  },

  /** Book-direct incentive shown in the banner and booking section. Set to '' to hide. */
  directOffer: 'Book direct & skip the Airbnb/VRBO service fees',

  booking: {
    /**
     * Paste the embed code from your booking system (OwnerRez, Hospitable, Lodgify…) here.
     * It powers the live availability calendar, pricing, rental agreement e-sign and payment.
     * Until it's set, the site shows an inquiry form plus Airbnb/VRBO buttons.
     */
    embedHtml: '',
    airbnbUrl: 'https://www.airbnb.com/p/cdlozark',
    vrboUrl: 'https://www.vrbo.com/1584269',
  },

  analytics: {
    ga4Id: '', // TODO e.g. 'G-XXXXXXXXXX'
    metaPixelId: '', // TODO e.g. '1234567890'
  },
};

export const highlights = [
  { icon: 'dock', title: 'Private dock', text: 'Covered dock with a big sun deck, loungers and shade — steps from the back door.' },
  { icon: 'boat', title: '12′ × 32′ boat slip', text: 'Bring your boat (or rent one nearby) and tie up right at the house.' },
  { icon: 'swim', title: 'Swim right off the dock', text: 'WetSteps ladder makes getting in and out of the lake easy for all ages.' },
  { icon: 'view', title: 'Two lakeview decks', text: 'Covered upper and lower decks with ceiling fans, dining and grill space.' },
];

export const sleeping = [
  { room: 'Primary suite', beds: 'King bed', note: 'Private en-suite bathroom' },
  { room: 'Bedroom 2', beds: 'King bed', note: '' },
  { room: 'Bedroom 3', beds: 'Queen bed', note: '' },
  { room: 'Extra guests', beds: 'Bring air mattresses', note: 'Room for up to 12 total' },
];

export const amenities = [
  {
    group: 'On the water',
    items: ['Private covered dock', '12′ × 32′ boat slip', 'WetSteps swim ladder', 'Sun deck with loungers', 'Shaded dock dining table'],
  },
  {
    group: 'Outdoors',
    items: ['Covered upper deck', 'Covered lower deck', 'Gas grill', 'Outdoor dining for the whole crew', 'Ceiling fans on both decks'],
  },
  {
    group: 'Inside',
    items: ['Gas fireplace', 'Open living & dining', 'Fully equipped kitchen', '3 full bathrooms', 'Fast Wi-Fi'], // TODO confirm
  },
  {
    group: 'Practical',
    items: ['Self check-in', 'Free parking', 'Washer & dryer', 'Linens & towels provided', 'Beach towels for the dock'], // TODO confirm
  },
];

/**
 * REVIEWS — two options:
 * 1) AUTO FEED (recommended): paste the embed code from a reviews widget into `reviewsEmbedHtml`.
 *    It pulls Airbnb, VRBO & Google reviews automatically and updates itself. See README.
 * 2) MANUAL: paste your favorite reviews into `reviews` below. Used when no embed is set.
 * The section hides itself if both are empty.
 */
export const reviewsEmbedHtml = '';

export const reviews: { quote: string; name: string; source: 'Airbnb' | 'VRBO' | 'Direct'; date?: string }[] = [
  // { quote: 'The dock was the highlight of our trip…', name: 'Sarah', source: 'Airbnb', date: 'July 2026' },
];

export const faqs = [
  {
    q: 'How many people does Casa Del Lago sleep?',
    a: 'Nine comfortably in beds: two king rooms and a queen room. There’s space for up to 12 total if the extra guests bring air mattresses.',
  },
  {
    q: 'Can we bring our boat?',
    a: 'Yes. The private dock has a 12′ × 32′ slip. Please check that your boat fits (with its beam) before you arrive.',
  },
  {
    q: 'Can we swim off the dock?',
    a: 'Absolutely. The dock has a WetSteps ladder for easy in-and-out. There’s no lifeguard, so please supervise kids and non-swimmers, and life jackets are strongly encouraged.',
  },
  {
    q: 'Are bachelor/bachelorette and group trips welcome?',
    a: 'Yes, celebration weekends and friend trips are welcome. Everyone staying must be on the reservation, quiet hours start at 10pm, and no outside events or extra visitors. (Neighbors are close and we want to keep hosting groups like yours!)', // TODO confirm your policy
  },
  {
    q: 'Why book direct instead of Airbnb or VRBO?',
    a: 'Same house, same host, no platform service fees. You’ll also get faster answers since you deal with us directly.',
  },
  {
    q: 'What are check-in and check-out times?',
    a: 'Check-in is 4:00pm and check-out is 10:00am. Ask us about early check-in or late check-out; we’ll accommodate when the calendar allows.', // TODO confirm times
  },
  {
    q: 'Are pets allowed?',
    a: 'Sorry, no pets.', // TODO confirm policy
  },
];

/**
 * Landing pages for ads: each becomes /stay/<slug>.
 * Point each ad campaign at the page that matches the audience.
 * To add a new one, copy a block and change the text. That's it.
 */
export const landingPages = [
  {
    slug: 'family-lake-vacation',
    audience: 'Families',
    title: 'Family Lake House at Lake of the Ozarks',
    metaDescription:
      'Lakefront family vacation home with private dock, swim ladder and 3 bedrooms. Sleeps 9–12 in Gravois Mills, Lake of the Ozarks. Book direct.',
    eyebrow: 'Family lake vacations',
    headline: 'Lake days the kids will talk about all year',
    subhead: 'Swim off your own dock, grill on the deck, and gather around the fireplace. Three bedrooms, three full baths, room for the whole family.',
    heroImage: 'privateDock',
    perks: [
      'Easy-entry WetSteps ladder for swimmers of all ages',
      'Three full bathrooms, so no morning bathroom line',
      'Shaded dock with loungers for the grown-ups',
      'Bring the boat: 12′ × 32′ slip at the house',
    ],
    noindex: false,
  },
  {
    slug: 'bachelorette-weekend',
    audience: 'Bachelorette & bachelor groups',
    title: 'Bachelorette & Bachelor Party Lake House, Lake of the Ozarks',
    metaDescription:
      'Celebrate at the lake. Private dock, sun deck and two lakeview decks for your bachelorette or bachelor weekend. Sleeps up to 12. Book direct.',
    eyebrow: 'Bachelorette & bachelor weekends',
    headline: 'The lake weekend your group chat has been planning',
    subhead: 'Sun deck by day, lakeview deck by night. Dock the party barge at the house and make Casa Del Lago your crew’s home base.',
    heroImage: 'upperDeckView',
    perks: [
      'Private sun deck & loungers for the whole crew',
      'Dock a rental pontoon or party barge right at the house',
      'Two king suites + queen room, up to 12 guests',
      'Two covered decks for sunset drinks',
    ],
    noindex: true,
  },
  {
    slug: 'friends-getaway',
    audience: 'Friend groups',
    title: 'Lake of the Ozarks Group Rental with Private Dock',
    metaDescription:
      'Lakefront group rental at Lake of the Ozarks with private dock and boat slip. 3 bedrooms, 3 baths, sleeps up to 12. Book direct.',
    eyebrow: 'Friends’ getaways',
    headline: 'Round up the crew. The lake’s waiting.',
    subhead: 'Boat all day, grill all night, and wake up to lake views. Everything a group trip needs, minus the planning headaches.',
    heroImage: 'exteriorLakeside',
    perks: [
      '12′ × 32′ slip: bring the boat or rent one',
      'Swim, float and sunbathe straight off the dock',
      'Three full baths for a big group',
      'Book direct and skip the platform fees',
    ],
    noindex: true,
  },
  {
    slug: 'off-season-escape',
    audience: 'Fall/winter travelers',
    title: 'Cozy Lake of the Ozarks Off-Season Getaway',
    metaDescription:
      'Quiet lake views, a gas fireplace and off-season rates at this Lake of the Ozarks home in Gravois Mills. Book direct.',
    eyebrow: 'Fall & winter escapes',
    headline: 'Quiet lake. Crackling fireplace. Zero crowds.',
    subhead: 'The Ozarks are beautiful in the off-season. Settle in by the fireplace, watch the lake from the deck, and enjoy the calm.',
    heroImage: 'livingRoom',
    perks: [
      'Gas fireplace in the open living room',
      'Covered lakeview decks for morning coffee',
      'Great for remote-work weeks and long weekends',
      'Ask about off-season and weekly rates',
    ],
    noindex: true,
  },
] as const;

export type PhotoKey = keyof typeof photos;

export const gallery: { key: PhotoKey; alt: string; caption: string }[] = [
  { key: 'privateDock', alt: 'Covered private dock with sun loungers and umbrella table on the lake', caption: 'Your private dock & sun deck' },
  { key: 'upperDeckView', alt: 'View of the lake from the covered upper deck with blue Adirondack chairs', caption: 'Upper deck lake view' },
  { key: 'exteriorLakeside', alt: 'Lakeside view of the stone house with two covered decks and walkway to the dock', caption: 'Two covered lakeview decks' },
  { key: 'livingRoom', alt: 'Living room with gas fireplace, navy rug and Casa Del Lago sign', caption: 'Living room & fireplace' },
  { key: 'sideDeck', alt: 'Side deck with modern black railing leading toward the lake', caption: 'Easy walk-down to the water' },
];
