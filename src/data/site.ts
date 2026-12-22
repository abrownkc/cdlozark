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
import andyHeadshot from '../assets/photos/andy.jpg';

export const photos = {
  exteriorLakeside,
  sideDeck,
  upperDeckView,
  livingRoom,
  privateDock,
  andyHeadshot,
};
export type PhotoKey = keyof typeof photos;

export const site = {
  name: 'Casa Del Lago',
  description:
    'Lakefront house in Gravois Mills, Lake of the Ozarks. 3 bedrooms, 3 baths, sleeps 9–12, private dock with a 12×32 slip and swim ladder. Lake Burger is a 60-second walk. Book direct.',
  url: 'https://www.cdlozark.com',

  publicLocation: 'Gravois Mills, Lake of the Ozarks',
  address: {
    street: '29461 Mill Creek Marina Rd',
    city: 'Gravois Mills',
    region: 'MO',
    postalCode: '65037',
    country: 'US',
  },
  /** Used for the live weather in the hero. */
  geo: { lat: 38.2856, lon: -92.8106 },

  map: {
    /** Zoom level for the basic map: 10 = whole lake, 11 = this part of the lake, 13 = the cove. */
    zoom: 11,
    /**
     * Optional: paste a Google "My Maps" embed link here to show your hot spots as pins
     * (see README → Map with hot spots). It replaces the basic single-pin map.
     */
    myMapsEmbedUrl: '',
  },

  stats: { bedrooms: 3, bathrooms: 3, sleepsInBeds: 9, maxGuests: 12 },

  contact: {
    email: 'andy@cdlozark.com',
    phone: '+19139082639',
    phoneDisplay: '913-908-ANDY (2639)',
  },
  social: {
    instagram: '', // TODO e.g. 'https://www.instagram.com/cdlozark'
    instagramHandle: '', // TODO e.g. 'cdlozark' (shown as @cdlozark)
    facebook: '', // TODO e.g. 'https://www.facebook.com/cdlozark'
    /**
     * Live Instagram feed (optional). Make a free feed at behold.so, connect your Instagram,
     * choose "JSON", and paste the feed URL here, e.g. 'https://feeds.behold.so/AbC123'.
     * Until then the section shows house photos linking to your profiles.
     */
    feedUrl: '',
  },

  /** "Last-minute list" email sign-up. See README → Email list. */
  emailList: {
    /** Leave blank to send sign-ups to your inbox via the inquiry form service. */
    provider: '' as '' | 'mailerlite' | 'kit',
    formAction: '',
  },

  /**
   * Inquiry form delivery (Web3Forms, free). Get a key at web3forms.com: enter the email
   * that should receive inquiries, and they email you the key. Paste it here.
   * The key is safe to be public; it only lets the form send to your inbox.
   */
  forms: {
    web3formsKey: 'c90db243-f41b-4221-97a4-caf5fc4ac165',
  },

  booking: {
    /**
     * Paste the embed code from your booking system (OwnerRez, Hospitable, Lodgify…) here.
     * Until it's set, the site shows an inquiry form plus Airbnb/VRBO links.
     */
    embedHtml: '',
    airbnbUrl: 'https://www.airbnb.com/p/cdlozark',
    vrboUrl: 'https://www.vrbo.com/1584269',
    /** Booked dates come from your Airbnb + Vrbo calendars (see README → Availability calendar). */
    availabilityUrl: '/api/availability',
    /**
     * Minimum stay, based on the arrival date.
     * Summer runs from the Friday of Memorial Day weekend through summerEnd (MM-DD).
     */
    minNights: { offSeason: 2, summer: 3, summerEnd: '09-15' },
  },

  /** Font style: 'boathouse' | 'pennant' | 'editorial'. See README for previews. */
  typePairing: 'pennant',

  analytics: {
    ga4Id: '', // TODO e.g. 'G-XXXXXXXXXX'
    metaPixelId: '', // TODO e.g. '1234567890'
  },
};

/* ── HOMEPAGE COPY ─────────────────────────────────────────── */

export const home = {
  hero: {
    headline: 'The dock’s open.',
    subhead: 'A stone house on the water in Gravois Mills. Your own dock, your own slip, and Lake Burger a 60-second walk up the road.',
  },
  dayIntro: {
    title: 'Today’s agenda',
    aside: '(subject to naps)',
    text: 'Nobody’s making you do anything. But if you want a plan, here’s the one we’d follow.',
  },
  day: [
    { time: '7:30a', icon: 'coffee', title: 'Upper deck, coffee', text: 'Best seat in the house. Ceiling fans, lake view, nobody talking yet.' },
    { time: '10a', icon: 'ship', title: 'Ski water', text: 'Morning is glass. Pull the boat out of the slip and get your runs in before the wake crowd shows up.' },
    { time: '2p', icon: 'sun', title: 'Dock hours', text: 'Six loungers, one umbrella, a ladder back out of the water. Repeat until hungry.' },
    { time: '7p', icon: 'flame', title: 'Grill’s on', text: 'Burgers on the deck. Or walk 60 seconds to Lake Burger for a milkshake and the band.' },
  ],
  dockSpecs: [
    ['Slip', '12′ × 32′'],
    ['Ladder', 'WetSteps'],
    ['Loungers', '6'],
    ['Shade', 'Covered + umbrella'],
    ['From the back door', 'One short ramp'],
    ['Biggest catch', '45 lb flathead (a guest’s son)'],
  ],
};

/**
 * Where everyone sleeps. Rows with the same `bath` are grouped together.
 * `sleeps` is [min, max]. Beds + couch add up to 9; air mattresses take it to 12.
 * icon: 'bed-king' | 'bed-queen' | 'bed-full' | 'sofa' | 'air-mattress'
 */
export const sleeping: { room: string; bed: string; icon: string; sleeps: [number, number]; bath?: string; overflow?: boolean }[] = [
  { room: 'Primary bedroom', bed: 'King', icon: 'bed-king', sleeps: [1, 2], bath: 'En-suite bath' },
  { room: 'Downstairs bedroom', bed: 'King', icon: 'bed-king', sleeps: [1, 2], bath: 'Hallway bath with walk-in shower' },
  { room: 'Downstairs bedroom', bed: 'Queen', icon: 'bed-queen', sleeps: [1, 2], bath: 'Hallway bath with shower/tub combo' },
  { room: 'Basement fold-out', bed: 'Full', icon: 'bed-full', sleeps: [1, 2], bath: 'Hallway bath with shower/tub combo' }, // TODO confirm which bath it shares
  { room: 'Upstairs deep couch', bed: 'Couch', icon: 'sofa', sleeps: [1, 1], overflow: true },
  { room: 'Air mattresses', bed: 'Bring your own', icon: 'air-mattress', sleeps: [1, 3], overflow: true },
];

/** Amenities, shown Airbnb-style with an icon each. Icons: any name from lucide.dev/icons. */
export const amenities: { label: string; icon: string }[] = [
  { label: 'Private covered dock', icon: 'anchor' },
  { label: '12′ × 32′ boat slip', icon: 'ship' },
  { label: 'WetSteps swim ladder', icon: 'waves' },
  { label: 'Sun deck & loungers', icon: 'sun' },
  { label: 'Covered upper & lower decks', icon: 'umbrella' },
  { label: 'Gas grill', icon: 'flame' },
  { label: 'Gas fireplace', icon: 'flame-kindling' },
  { label: '3 full baths', icon: 'bath' },
  { label: 'Full kitchen (yes, good utensils)', icon: 'chef-hat' },
  { label: 'Downstairs TV & bar area', icon: 'tv' },
  { label: 'Games', icon: 'dice-5' },
  { label: 'Fishing off the dock', icon: 'fish' },
  { label: 'Full-size garage', icon: 'warehouse' },
  { label: 'Wi-Fi', icon: 'wifi' },
  { label: 'Washer & dryer', icon: 'washing-machine' },
  { label: 'Self check-in', icon: 'key' },
  { label: 'Beach towels', icon: 'shirt' },
  { label: 'Pet friendly', icon: 'paw-print' },
]; // TODO confirm Wi-Fi, washer/dryer, towels

/**
 * Hot spots. `car` and `water` are rough travel times from the house. TODO: Andy, check these.
 * Links open in a new tab; leave any blank to hide that icon.
 */
export const localSpots: {
  name: string; note: string; car: string; water: string;
  links: { website?: string; facebook?: string; instagram?: string };
}[] = [
  {
    name: 'Lake Burger', car: '60-sec walk', water: 'Next door',
    note: 'Milkshakes, live music, even a water park. Far enough that you won’t hear the band from the dock.',
    links: { website: 'https://www.lakeburger.com/' },
  },
  {
    name: 'Lil Bass Hole', car: '~5 min', water: '~10 min',
    note: 'Our local pick for food and drinks.',
    links: { facebook: 'https://www.facebook.com/profile.php?id=100064731050553', instagram: 'https://www.instagram.com/lilbassholeloz' },
  },
  {
    name: 'Coconuts', car: '~15 min', water: '~10 min',
    note: 'Beach bar on the Gravois Arm. Pull the boat up and stay a while.',
    links: { website: 'https://www.coconutsatthelake.com/', facebook: 'https://www.facebook.com/coconutsatthelake', instagram: 'https://www.instagram.com/coconutsloz/' },
  },
  {
    name: 'Jolly Rogers', car: '~25 min', water: '~10 min',
    note: 'Pirate-themed grub and grog across the arm. Big red roof; you can’t miss it.',
    links: { website: 'https://www.jollyrogersgrubandgrog.com/', facebook: 'https://www.facebook.com/jollyrogersgrubngrog', instagram: 'https://www.instagram.com/jollyrogersgrub/' },
  },
  {
    name: 'Maggie’s on the Lake', car: '~10 min', water: '~10 min',
    note: 'Waterfront bar and grill with a view.',
    links: { facebook: 'https://www.facebook.com/people/Maggies-on-the-lake/100063252129346/' },
  },
];

/** "About" section. */
export const about = {
  title: 'About Casa Del Lago',
  text: [
    'Casa Del Lago was established in 2019 by Andy Brown to be able to give you, your friends and your family a place to go to unwind, relax, and enjoy the lake.',
    'Andy has been coming down since 2014 and he wants you to enjoy it as much as he does. While Andy lives in Kansas City, he will do what he can for prompt service.',
  ],
};

/** Real guest reviews, word for word. Add more any time. The section hides itself if empty. */
export const reviewsEmbedHtml = ''; // or paste a review-widget embed code (see README)
/** Badges shown with the reviews and in the hero. Only list ones you can back up. */
/**
 * Platform ratings shown in the reviews section and hero. Update these every few months
 * from your Airbnb and Vrbo listings (numbers only; the wording is ours).
 */
export const ratings = {
  airbnb: {
    score: '4.96',
    outOf: 5,
    count: 81,
    badge: 'Guest favorite',
    blurb: 'One of the most loved homes on Airbnb, according to guests.',
    url: 'https://www.airbnb.com/rooms/36483261#reviews',
  },
  vrbo: {
    score: '10',
    outOf: 10,
    count: 52,
    badge: 'Loved by Guests',
    blurb: 'Top 10% of guest reviews in the area. Premier Host.',
    url: 'https://www.vrbo.com/1584269',
  },
  google: {
    score: '5.0',
    outOf: 5,
    count: 22,
    badge: '22 for 22',
    blurb: 'Every Google review is five stars.',
    // TODO: swap for your Google Business "share" link so it opens straight to your reviews.
    url: 'https://www.google.com/maps/search/?api=1&query=Casa+Del+Lago+Gravois+Mills+MO',
  },
};

export type Review = { quote: string; pull?: string; name: string; source: 'Airbnb' | 'VRBO' | 'Google' | 'Direct'; date?: string; tags?: ('family' | 'group' | 'offseason')[] };
export const reviews: Review[] = [
  // The first one is shown big. Reorder to change which one leads. All quotes are word for word (trimmed).
  { pull: 'The best place to stay at LOTO.', quote: 'The best place to stay at LOTO. The boat slip was awesome. Extremely comfortable beds and awesome layout with great views on both levels. My friends that came with me couldn’t get over how nice it was.', name: 'Brian, Nashville', source: 'Airbnb', date: 'Jun 2026', tags: ['group'] },
  { quote: 'We spent most of our time in the water and on the dock. Caught some fish from the dock. Lots of herons and ducks. Quick walk to Lake Burger for a meal or drink.', name: 'Jan, Schaumburg', source: 'Airbnb', date: 'Jun 2026', tags: ['family'] },
  { quote: 'Our son caught a 45 lb flathead catfish so he was thrilled! The table with an umbrella and the chairs on the dock were perfect for watching the sunset. This home is ideal for large groups, especially with the 3 bathrooms.', name: 'Kylle, Kansas City', source: 'Airbnb', date: 'Aug 2025', tags: ['family'] },
  { quote: 'The house feels like a boutique contemporary bed and breakfast! The beds are so comfortable, great mattresses, & luxurious sheets. Each bathroom had hotel size high end soaps and shampoo.', name: 'Scott M.', source: 'Google', tags: ['group'] },
  { quote: 'The house itself is bigger than it looked in the pictures. Right on the water and the dock is awesome. 7 of us had no issues.', name: 'Connor, Denver', source: 'Airbnb', date: 'Sep 2025', tags: ['group'] },
  { quote: 'We actually loved the pillows so much we ordered some for our house, if we could we’d get the mattress and bedding to go along with it!', name: 'Courtney, Omaha', source: 'Airbnb', date: 'Jul 2021', tags: ['family'] },
  { quote: 'This place was just perfect for our family of 7 (2 little kids). It was very nicely stocked, from beach towels to all the cooking/kitchen utensils we needed to host a dinner party.', name: 'Gunn L.', source: 'Google', tags: ['family'] },
  { quote: 'The dock is easily accessible, sturdy, HUGE, and great for fishing. Andy is the very best host we have ever dealt with.', name: 'Janet', source: 'Airbnb', date: 'Oct 2022', tags: ['group'] },
  { quote: 'Spent the weekend here with the guys and everything was great. Andy was very professional and timely with anything we needed. Location is great for getting to some of the bars around the lake as well.', name: 'Kevin H.', source: 'VRBO', date: 'Jun 2020', tags: ['group'] },
  { quote: 'CDL was more than big enough for our group of friends to sit around and play some Uno Flip with a few cocktails.', name: 'Travis K.', source: 'Google', tags: ['group'] },
  { quote: 'Super impressed by the kitchen utensils. Also the beds 12/10 on the comfy scale! Will definitely be back!', name: 'Michelle, Cedar Rapids', source: 'Airbnb', date: 'Aug 2026' },
  { quote: 'We have stayed at many VRBO properties but this was the cleanest and most well equipped of them all.', name: 'Verified traveler', source: 'VRBO', date: 'May 2022' },
  { quote: 'Our second visit to CDL was as exceptional as the first and by unanimous consent has now become an annual tradition! We are six older adults looking for a 4-5 day escape to do a little fishing and r and r. This is the PERFECT place!', name: 'Janet R.', source: 'Google', tags: ['group'] },
  { quote: 'Loved the house, plenty of room. The dock was awesome to hang out on both day and night as well.', name: 'Ethan, Paragould', source: 'Airbnb', date: 'Sep 2026', tags: ['group'] },
  { quote: 'From the balcony we caught very beautiful sunrises and sets. Andy was the perfect host. Very responsive and proactive checking in on you at times.', name: 'Ebony, Kansas City', source: 'Airbnb', date: 'Dec 2025', tags: ['offseason'] },
  { quote: 'We had 6 adults and 3 children staying there and had plenty of space. We didn’t feel crowded at all.', name: 'Roger C.', source: 'Google', tags: ['family'] },
  { quote: 'My family and I had such a wonderful vacation! Andy is an incredible host, the house is beautiful, and we loved all the amenities that are included!', name: 'Steven', source: 'Airbnb', date: 'Jul 2026', tags: ['family'] },
  { quote: 'We loved the house and the location. All of the girls loved it and we had a great time staying here.', name: 'Makala N.', source: 'VRBO', date: 'Mar 2025', tags: ['group'] },
  { quote: 'We stayed with three couples (Six adults) and each enjoyed our own room and bathroom which came stocked with towels, shampoo, body wash, and lotion.', name: 'Dalton H.', source: 'Google', tags: ['group'] },
  { quote: 'Spent 8 nights and felt right at home. Everything was clean and we had plenty of dishes/towels/toiletries etc to last us the whole time.', name: 'Nikkie', source: 'Airbnb', date: 'Apr 2026', tags: ['offseason'] },
  { quote: 'Great places. Great veiw. Location is quiet. (Off season). Host was super pleasant.', name: 'Mike, St. Louis', source: 'Airbnb', date: 'Oct 2026', tags: ['offseason', 'group'] },
  { quote: 'The house on the lake was perfect for us 4 seniors! Great private dock & slip for our boat and super clean, nice place! Super comfy beds!', name: 'Darrell & Janet S.', source: 'Google' },
  { quote: 'It was so nice being able to walk to Lake Burger to let the kids get a milkshake for desert, listen to the band & enjoy a cocktail! The beds were the most comfortable I’ve ever slept on.', name: 'Mackenzie, Lawson', source: 'Airbnb', date: 'May 2023', tags: ['family'] },
  { quote: 'I cannot recommend this place enough and can only imagine how great of a stay it would be in the warmer months. Andy’s place had everything we needed and then some.', name: 'Emma, Lenexa', source: 'Airbnb', date: 'Jan 2023', tags: ['offseason'] },
  { quote: 'The beds were some of the most comfortable beds I’ve ever slept in! The dock was great and the location to Lake Burger was super convenient and made for easy dinner plans.', name: 'Angie M.', source: 'VRBO', date: 'Jun 2022', tags: ['family'] },
  { quote: 'Beautiful view, clean, spacious, fun and quiet.', name: 'Kerry', source: 'Google' },
  { quote: 'One of the most comfortable and well stocked VRBOs we’ve ever stayed at. Super clean. Great location. Wonderful host.', name: 'Kimberly D.', source: 'VRBO', date: 'Sep 2022' },
  { quote: 'We’re frequent Lake of the Ozark go’ers and this place did not disappoint. The house, dock, and everything was just perfect!', name: 'David S.', source: 'VRBO', date: 'Aug 2022' },
  { quote: 'Amazing property very clean. The kitchen is next to deck overlooking dock set up very nicely.', name: 'Brandon B.', source: 'VRBO', date: 'Jun 2026', tags: ['family'] },
  { quote: 'Within walking to a burger joint. The house itself was perfect for friends and myself. Can’t wait to come back!', name: 'Trevor M.', source: 'VRBO', date: 'Mar 2023', tags: ['group'] },
];

export const faqs = [
  { q: 'How many people fit?', a: 'Nine in real beds: two kings and a queen. Up to 12 if the extras bring air mattresses.' },
  { q: 'Can I bring my boat?', a: 'Yes. The slip is 12′ × 32′. Check your boat’s length and beam before you tow it four hours.' },
  { q: 'Can we swim off the dock?', a: 'That’s what the ladder’s for. No lifeguard, so keep an eye on the kids, and life jackets are a good idea.' },
  { q: 'Bachelorette, birthday, guys’ trip?', a: 'Yep. Everyone staying has to be on the reservation, quiet hours start at 10pm, and no outside party guests. The neighbors are close and we’d like to keep saying yes to groups.' }, // TODO confirm policy
  { q: 'What about the Fourth of July?', a: 'Best seat on the lake. Between the big professional shows and everybody’s backyard ones, you’ll catch at least two from the dock without going anywhere.' },
  { q: 'Why book here instead of Airbnb?', a: 'Same house, same people, no platform fees. And you text us, not a call center.' },
  { q: 'Check-in and check-out?', a: 'In at 4pm, out at 10am. Need early or late? Ask. If the calendar allows, we say yes, even last minute.' },
  { q: 'Is there a minimum stay?', a: '3 nights from Memorial Day weekend through mid-September, 2 nights the rest of the year. The calendar applies it for you.' },
  { q: 'Can the dog come?', a: 'Plenty of our guests have brought theirs. Just tell us when you book so we can go over the details.' }, // TODO add pet fee / limits
];

/**
 * Landing pages for ads: each becomes /stay/<slug>.
 * To add one, copy a block and change the text.
 */
export const landingPages = [
  {
    slug: 'family-lake-vacation',
    audience: 'Families',
    title: 'Family Lake House at Lake of the Ozarks',
    metaDescription: 'Lakefront family house with a private dock and swim ladder in Gravois Mills, Lake of the Ozarks. 3 bedrooms, 3 full baths, sleeps 9–12. Book direct.',
    headline: 'The kids will ask to come back before you’ve left.',
    subhead: 'Swim off your own dock, Lake Burger a 60-second walk away, three full baths so nobody fights over the shower.',
    heroImage: 'privateDock',
    points: ['Easy WetSteps ladder in and out of the lake', 'Three full bathrooms', 'Shaded dock for the grown-ups', 'Bring the boat: 12′ × 32′ slip'],
    noindex: false,
  },
  {
    slug: 'bachelorette-weekend',
    audience: 'Bachelorette & bachelor',
    title: 'Bachelorette & Bachelor Party Lake House, Lake of the Ozarks',
    metaDescription: 'Bachelorette or bachelor weekend at the lake. Private dock, sun deck, boat slip, sleeps up to 12. Coconuts, Jolly Rogers and Maggie’s are minutes by boat. Book direct.',
    headline: 'The group chat finally picked a weekend.',
    subhead: 'Tie the party barge up at the house, boat over to Coconuts or Jolly Rogers, and be back on the dock by sunset.',
    heroImage: 'upperDeckView',
    points: ['Sun deck with six loungers', 'Dock a rental boat right at the house', 'Two kings, a queen, room for 12', 'Coconuts, Jolly Rogers & Maggie’s by boat'],
    noindex: true,
  },
  {
    slug: 'friends-getaway',
    audience: 'Friend groups',
    title: 'Lake of the Ozarks Group Rental with Private Dock',
    metaDescription: 'Lakefront group rental in Gravois Mills with private dock and 12×32 boat slip. 3 bedrooms, 3 baths, sleeps up to 12. Book direct.',
    headline: 'Bring the boat. Bring the crew. We’ve got the dock.',
    subhead: 'Ski in the morning, Lil Bass Hole for lunch, grill on the deck at night. Three bathrooms means nobody waits long.',
    heroImage: 'exteriorLakeside',
    points: ['12′ × 32′ slip at the house', 'Swim straight off the dock', 'Three full bathrooms', 'No platform fees when you book here'],
    noindex: true,
  },
  {
    slug: 'off-season-escape',
    audience: 'Off-season',
    title: 'Off-Season Lake of the Ozarks Rental with Fireplace',
    metaDescription: 'Quiet lake, gas fireplace and off-season rates at this lakefront house in Gravois Mills, Lake of the Ozarks. Book direct.',
    headline: 'Same view. No boat traffic.',
    subhead: 'The lake gets quiet after Labor Day. Fireplace on, coffee on the deck, and you’ll have the water mostly to yourself.',
    heroImage: 'livingRoom',
    points: ['Gas fireplace in the living room', 'Covered decks for cold-morning coffee', 'Good Wi-Fi for a work-from-the-lake week', 'Ask about weekly rates'],
    noindex: true,
  },
] as const;

export const gallery: { key: PhotoKey; alt: string; caption: string }[] = [
  { key: 'privateDock', alt: 'Covered private dock with sun loungers and umbrella table on the lake', caption: 'The dock' },
  { key: 'upperDeckView', alt: 'View of the lake from the covered upper deck with blue Adirondack chairs', caption: 'Upper deck' },
  { key: 'exteriorLakeside', alt: 'Lakeside view of the stone house with two covered decks and walkway to the dock', caption: 'From the water' },
  { key: 'livingRoom', alt: 'Main upstairs living area with a gas fireplace and a view out to the lake', caption: 'Upstairs living area' },
  { key: 'sideDeck', alt: 'Side deck with modern black railing leading toward the lake', caption: 'Side deck' },
];
