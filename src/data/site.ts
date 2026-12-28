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
import aerialDock from '../assets/photos/aerial-private-dock-lake-of-the-ozarks.jpg';
import coveredDeck from '../assets/photos/covered-deck-lake-view.jpg';
import diningView from '../assets/photos/dining-table-lake-view.jpg';
import kitchenIsland from '../assets/photos/kitchen-island.jpg';
import kitchen from '../assets/photos/kitchen-stainless-appliances.jpg';
import openKitchen from '../assets/photos/open-kitchen-dining.jpg';
import basementLiving from '../assets/photos/basement-living-room.jpg';
import garage from '../assets/photos/two-car-garage.jpg';
import flatheadCatch from '../assets/photos/flathead-catfish-45-lb-lake-of-the-ozarks.jpg';
import catfishCatch from '../assets/photos/catfish-32-lb-lake-of-the-ozarks.jpg';
import primaryBedroom from '../assets/photos/rooms/primary-bedroom.jpg';
import kingBedroom from '../assets/photos/rooms/king-bedroom.jpg';
import queenBedroom from '../assets/photos/rooms/queen-bedroom.jpg';
import basementFoldout from '../assets/photos/rooms/basement-foldout.jpg';
import upstairsCouch from '../assets/photos/rooms/upstairs-couch.jpg';
import bathEnsuite from '../assets/photos/rooms/bath-ensuite.jpg';
import bathWalkin from '../assets/photos/rooms/bath-walkin.jpg';
import bathTub from '../assets/photos/rooms/bath-tub.jpg';
import kitchenSink from '../assets/photos/kitchen-sink-dishwasher.jpg';
import primaryBedroom2 from '../assets/photos/rooms/primary-bedroom-2.jpg';
import laundryRoom from '../assets/photos/laundry-room.jpg';
import queenBedroom2 from '../assets/photos/rooms/queen-bedroom-2.jpg';
import kingBedroom2 from '../assets/photos/rooms/king-bedroom-2.jpg';
import basementBar from '../assets/photos/basement-bar.jpg';
import dockNoodles from '../assets/photos/dock-noodles.jpg';
import towels from '../assets/photos/towels.jpg';
import lakeBurger from '../assets/photos/lake-burger.jpg';
import millCreekCove from '../assets/photos/mill-creek-cove.jpg';
import millCreekCoveView from '../assets/photos/mill-creek-cove-view.jpg';
import millCreekCove2 from '../assets/photos/mill-creek-cove-2.jpg';

export const photos = {
  kitchenSink,
  primaryBedroom2,
  laundryRoom,
  queenBedroom2,
  kingBedroom2,
  basementBar,
  dockNoodles,
  towels,
  lakeBurger,
  millCreekCove,
  millCreekCoveView,
  millCreekCove2,

  exteriorLakeside,
  sideDeck,
  upperDeckView,
  livingRoom,
  privateDock,
  andyHeadshot,
  primaryBedroom,
  kingBedroom,
  queenBedroom,
  basementFoldout,
  upstairsCouch,
  bathEnsuite,
  bathWalkin,
  bathTub,
  aerialDock,
  coveredDeck,
  diningView,
  kitchenIsland,
  kitchen,
  openKitchen,
  basementLiving,
  garage,
  flatheadCatch,
  catfishCatch,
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
  geo: { lat: 38.2564163, lon: -92.7679432 },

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

  /** Fees beyond the nightly rate. Shown in the sleeping table and the FAQ. */
  fees: { extraGuest: 50, cleaning: 250, pet: 245, petMax: 2 },

  contact: {
    email: 'andy@cdlozark.com',
    phone: '+19139082639',
    phoneDisplay: '913-908-ANDY (2639)',
  },
  social: {
    instagram: 'https://www.instagram.com/cdlozark/',
    instagramHandle: 'cdlozark',
    facebook: 'https://www.facebook.com/cdlozark/',
    linkedin: 'https://www.linkedin.com/company/cdlozark/',
    /**
     * Live Instagram feed (optional). Make a free feed at behold.so, connect your Instagram,
     * choose "JSON", and paste the feed URL here, e.g. 'https://feeds.behold.so/AbC123'.
     * Until then the section shows house photos linking to your profiles.
     */
    feedUrl: 'https://feeds.behold.so/aD4CSTsKl00Vrff1zGYf',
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
    embedHtml: `<div class="ownerrez-widget" data-propertyId="0de5129b9e624cc38c5496c8888c1541" data-widget-type="Casa Del Lago - Booking - Booking/Inquiry" data-widgetId="b889e54ac5ce4b9faf53753139eb5038"></div>
<script src="https://app.ownerrez.com/widget.js"></script>`, // OwnerRez "Casa Del Lago - Booking" widget. Its styles live in OwnerRez (docs/ownerrez-booking-widget.css).
    /**
     * 'ownerrez' = the site's own calendar (nightly rates + booked dates from OwnerRez), live quote
     * and a Book now button that opens OwnerRez's secure checkout. If OwnerRez's data doesn't load,
     * the page falls back to the OwnerRez widget in embedHtml.
     * '' = the embedHtml widget if set, otherwise the inquiry form.
     */
    engine: 'ownerrez' as '' | 'ownerrez',
    airbnbUrl: 'https://www.airbnb.com/rooms/36483261',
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
    ga4Id: 'G-BTHH94QSXM', // Google Analytics 4 (public ID, safe to commit)
    metaPixelId: '', // TODO e.g. '1234567890'
  },
};

/* ── HOMEPAGE COPY ─────────────────────────────────────────── */

export const home = {
  hero: {
    headline: 'The dock’s open.',
    headlineAccent: 'Bring the cooler.',
    subhead: 'Your private getaway on Mill Creek Cove at Lake of the Ozarks (Gravois Mills, MO). Your own dock with a boat slip and sun deck, and Lake Burger a 60-second walk up the road.',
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
    { time: '7p', icon: 'grill-hot', title: 'Grill’s on', text: 'Burgers on the deck. Or walk 60 seconds to Lake Burger for a milkshake and the band.' },
  ],
  dockSpecs: [
    ['Slip', '12′ × 32′'],
    ['Ladder', 'WetSteps'],
    ['Seating', '6 loungers & 1 table for 4'],
    ['Shade', 'Covered + umbrella'],
    ['From the back door', 'One short ramp'],
  ],
  /** Photos that pop up when someone hovers (or taps) a dock spec. Keyed by the spec's label. */
  catches: {
  } as Record<string, { photo: PhotoKey; caption: string; alt: string; post: string }>,
};

/**
 * The three bathrooms, numbered in the sleeping table and photo grid.
 * `id` is what each sleeping spot below points to with `bath`.
 */
export const baths: { id: string; name: string; icon: string; photo: PhotoKey; alt: string }[] = [
  { id: 'ensuite', name: 'En-suite bath with walk-in shower', icon: 'shower', photo: 'bathEnsuite', alt: 'Primary en-suite bathroom with vanity and white towels' },
  { id: 'tub', name: 'Hallway bath with shower/tub combo', icon: 'bath', photo: 'bathTub', alt: 'Hallway bathroom with a shower and tub combo behind glass doors' },
  { id: 'walkin', name: 'Hallway bath with walk-in shower', icon: 'shower', photo: 'bathWalkin', alt: 'Downstairs bathroom with a long vanity and glass walk-in shower' },
];

/**
 * Where everyone sleeps, in the order shown (and numbered) on the site.
 * Spots that share a bath sit next to each other so they're grouped.
 * icon: 'bed-king' | 'bed-queen' | 'bed-full' | 'sofa' | 'sofa-bed' | 'air-mattress'
 */
export const sleeping: {
  room: string; bed: string; icon: string; sleeps: number;
  bath?: string; photo?: PhotoKey; alt?: string; overflow?: boolean;
}[] = [
  { room: 'Primary bedroom', bed: 'King', icon: 'bed-king', sleeps: 2, bath: 'ensuite', photo: 'primaryBedroom', alt: 'Primary bedroom with a king bed, lamps on both nightstands and a ceiling fan' },
  { room: 'Upstairs bedroom', bed: 'Queen', icon: 'bed-queen', sleeps: 2, bath: 'tub', photo: 'queenBedroom', alt: 'Upstairs bedroom with a queen bed, upholstered headboard and lake-themed prints' },
  { room: 'Downstairs bedroom', bed: 'King', icon: 'bed-king', sleeps: 2, bath: 'walkin', photo: 'kingBedroom', alt: 'Downstairs bedroom with a king bed and round mirrors on the wall' },
  { room: 'Basement fold-out', bed: 'Full', icon: 'sofa-bed', sleeps: 2, bath: 'walkin', photo: 'basementFoldout', alt: 'Basement living room with the full-size fold-out bed opened up and the bar behind it' },
  { room: 'Upstairs deep couch', bed: 'Couch', icon: 'sofa', sleeps: 1, overflow: true, photo: 'upstairsCouch', alt: 'Upstairs living room with a deep gray couch, gas fireplace and lake view' },
];
/** Extra guests on air mattresses (bring your own), on top of the beds above. */
export const airMattress = { label: 'Air mattresses', note: 'Bring your own', extra: 3 };

/** Amenities, grouped Airbnb-style with an icon each. Icons: any name from lucide.dev/icons (or the custom ones in Icon.astro). */
export const amenityGroups: { title: string; items: { label: string; icon: string }[] }[] = [
  {
    title: 'The basics',
    items: [
      { label: '3 bedrooms (2 kings, 1 queen)', icon: 'bed-double' },
      { label: 'Sleeps 9 (12 with air mattresses)', icon: 'users' },
      { label: '3 full baths', icon: 'bath' },
      { label: 'High-speed Wi-Fi (up to 100 Mbps)', icon: 'wifi' },
      { label: 'Parking for 3–4 cars (2-car garage + driveway)', icon: 'car-front' },
      { label: 'Self check-in', icon: 'key' },
      { label: 'Washer & dryer', icon: 'washing-machine' },
      { label: 'Pets welcome ($245, up to 2)', icon: 'paw-print' },
    ],
  },
  {
    title: 'On the water',
    items: [
      { label: 'Private covered dock', icon: 'anchor' },
      { label: '12′ × 32′ boat slip', icon: 'ship' },
      { label: 'PWC lift', icon: 'jet-ski' },
      { label: 'WetSteps swim ladder', icon: 'waves' },
      { label: 'Sun deck with 6 loungers', icon: 'sun' },
      { label: '6 adult-size noodle floats', icon: 'life-buoy' },
      { label: 'Fishing off the dock', icon: 'fish' },
      { label: 'Covered upper & lower decks', icon: 'smile-shades' },
      { label: 'Bluetooth speakers on the upper deck and dock', icon: 'speaker' },
      { label: 'Weber gas grill + grilling tools', icon: 'grill-hot' },
    ],
  },
  {
    title: 'Kitchen & coffee',
    items: [
      { label: 'Full kitchen (yes, good utensils)', icon: 'chef-hat' },
      { label: '2 refrigerator/freezers', icon: 'refrigerator' },
      { label: 'Oven & electric range', icon: 'cooking-pot' },
      { label: 'Microwave', icon: 'microwave' },
      { label: 'Coffee station (Dunkin’ coffee included)', icon: 'coffee' },
      { label: 'Dishes, glasses & flatware for 12+', icon: 'utensils' },
      { label: 'Wine & beer glasses', icon: 'wine' },
      { label: 'Serving ware & cutting boards', icon: 'hand-platter' },
      { label: 'Foil, plastic wrap & kitchen towels', icon: 'scroll' },
    ],
  },
  {
    title: 'Inside',
    items: [
      { label: 'Indoor gas fireplace', icon: 'fireplace' },
      { label: 'Upstairs kitchen TV', icon: 'tv-minimal' },
      { label: 'Downstairs TV & bar area', icon: 'tv' },
      { label: 'Games', icon: 'dice-5' },
      { label: 'Extra pillows', icon: 'pillow' },
      { label: 'Extra blankets', icon: 'blanket' },
      { label: '12 Turkish towels', icon: 'towel-rack' },
      { label: 'Bath basics (soap, shampoo, conditioner)', icon: 'soap-dispenser-droplet' },
    ],
  },
];

/**
 * Hot spots. `car` and `water` are rough travel times from the house. TODO: Andy, check these.
 * Links open in a new tab; leave any blank to hide that icon.
 */
export const localSpots: {
  name: string; category: string; icon: string; address: string; lat: number; lon: number; note: string; car: string; water: string;
  links: { website?: string; facebook?: string; instagram?: string };
}[] = [
  {
    name: 'Lake Burger', category: 'Restaurant & gas (water)', icon: '🍔', address: '29475 Mill Creek Marina Rd, Gravois Mills, MO 65037', lat: 38.2555081, lon: -92.7680635, car: '60-sec walk', water: 'Next door',
    note: 'Milkshakes, live music, even a water park. Far enough that you won’t hear the band from the dock.',
    links: { website: 'https://www.lakeburger.com/', facebook: 'https://www.facebook.com/lakeburgerloz', instagram: 'https://www.instagram.com/lakeburgerloz' },
  },
  {
    name: 'Lil Bass Hole', category: 'Bar & grill', icon: '🍺', address: '14160 Hwy P, Gravois Mills, MO 65037', lat: 38.2647628, lon: -92.8188781, note: 'Cocktails, live music, and a swim-up vibe.', car: '~5 min', water: '~10 min',
    note: 'Our local pick for food and drinks.',
    links: { facebook: 'https://www.facebook.com/profile.php?id=100064731050553', instagram: 'https://www.instagram.com/lilbassholeloz' },
  },
  {
    name: 'Coconuts', category: 'Beach bar', icon: '🌴', address: '15208 Red Hollow Rd, Gravois Mills, MO 65037', lat: 38.2909131, lon: -92.7988358, car: '13 min', water: '13 min',
    note: 'Beach bar on the Gravois Arm. Pull the boat up and stay a while.',
    links: { website: 'https://www.coconutsatthelake.com/', facebook: 'https://www.facebook.com/coconutsatthelake', instagram: 'https://www.instagram.com/coconutsloz/' },
  },
  {
    name: 'Jolly Rogers', category: 'Restaurant & bar', icon: '🏴‍☠️', address: '28443 Polk Dr, Rocky Mount, MO 65072', lat: 38.2707746, lon: -92.7666635, car: '~1 hr', water: '~5 min',
    note: 'Pirate-themed grub and grog across the arm. Big red roof; you can’t miss it.',
    links: { website: 'https://www.jollyrogersgrubandgrog.com/', facebook: 'https://www.facebook.com/jollyrogersgrubngrog', instagram: 'https://www.instagram.com/jollyrogersgrub/' },
  },
  {
    name: 'Maggie’s on the Lake', category: 'Bar & grill', icon: '🍹', address: '15251 Fleener Dr, Gravois Mills, MO 65037', lat: 38.303978, lon: -92.7966947, car: '~10 min', water: '~10 min',
    note: 'Waterfront bar and grill with a view.',
    links: { facebook: 'https://www.facebook.com/people/Maggies-on-the-lake/100063252129346/' },
  },
];

/** "About" section. */
export const about = {
  title: 'Meet your host,',
  titleAccent: 'Andy.',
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
    url: 'https://maps.google.com/?cid=2886164662307295953', // the Casa Del Lago Google listing (reviews are on it)
    reviewUrl: 'https://g.page/r/CdGSHAR4tw0oEAE/review', // opens Google's "write a review" box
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

export const faqs: { q: string; a: string; bullets?: string[] }[] = [  {    q: 'What is the cancellation policy for direct bookings?',    a: '100% refund more than 45 days before check-in, 50% refund 14–45 days before check-in, and no refund within 14 days of check-in.',  },
  { q: 'How many people fit?', a: 'Nine sleep comfortably: two kings, a queen, a full fold-out and the deep couch. Up to 12 if the extras bring air mattresses. Each guest over 9 is $50 per night.' },
  { q: 'Can I bring my boat?', a: 'Yes. The slip is 12′ × 32′. Check your boat’s length and beam before you tow it four hours.' },
  { q: 'Can we swim off the dock?', a: 'That’s what the ladder’s for. Rather float? There are 6 big noodle floats that hold up adults just fine. No lifeguard, so keep an eye on the kids, and life jackets are a good idea.' },
  { q: 'Bachelor, bachelorette, birthday, guys’ trip?', a: 'Yep. We’ve hosted plenty of bachelor and bachelorette parties, plus family and friend-group trips. Everyone staying has to be on the reservation, quiet hours are 10pm–8am, and no outside party guests. The neighbors are close and we’d like to keep saying yes to groups.' },
  { q: 'What about the Fourth of July?', a: 'Best seat on the lake. Between the big professional shows and everybody’s backyard ones, you’ll catch at least two from the dock without going anywhere.' },
  { q: 'Why book here instead of Airbnb?', a: 'Same house, same people, no platform fees. And you text us, not a call center.' },
  { q: 'Check-in and check-out?', a: 'In at 4pm, out at 10am. Need early or late? Ask. If the calendar allows, we say yes, even last minute.' },
  { q: 'Is there a minimum stay?', a: '3 nights from Memorial Day weekend through mid-September, 2 nights the rest of the year. The calendar applies it for you.' },
  { q: 'Can the dog come?', a: 'Yes, with approval. There’s a $245 pet fee that covers up to two furry friends for the whole stay. It pays for shampooing the couches and carpets afterward, so the next guests (and their allergies) never know you were here. Tell us when you book.' },
  {
    q: 'What fees are there besides the nightly rate?',
    a: 'Just these — and only the cleaning fee applies to every stay:',
    bullets: [
      'Cleaning: $250 per stay (every stay).',
      'Pets: $245 per stay, covers up to 2 pets — only if you bring them, with approval.',
      'Extra guests: $50 per guest, per night, for each guest over 9 (up to 12 total).',
      'Platform fees: $0 when you book direct here. Airbnb and Vrbo add their own fees on top.',
    ],
  },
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
    noindex: true,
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

export const gallery: GalleryPhoto[] = [
  { key: 'aerialDock', alt: "Private covered dock with boat slip and swim platform", caption: "Private covered dock with boat slip and swim platform" },
  { key: 'exteriorLakeside', alt: "Lakeside exterior with two covered decks", caption: "Lakeside exterior with two covered decks" },
  { key: 'upstairsCouch', alt: "Upstairs living room with fireplace", caption: "Upstairs living room with fireplace" },
  { key: 'diningView', alt: "Dining area with lake views", caption: "Dining area with lake views" },
  { key: 'openKitchen', alt: "Open kitchen and dining area", caption: "Open kitchen and dining area" },
  { key: 'primaryBedroom', alt: "Primary king bedroom", caption: "Primary king bedroom" },
  { key: 'bathEnsuite', alt: "Primary ensuite bathroom", caption: "Primary ensuite bathroom" },
  { key: 'basementLiving', alt: "Basement living area", caption: "Basement living area" },
  { key: 'kitchenIsland', alt: "Fully stocked kitchen with island", caption: "Fully stocked kitchen with island" },
  { key: 'coveredDeck', alt: "Covered upper deck", caption: "Covered upper deck" },
  { key: 'livingRoom', alt: "Living room with fireplace and lake views", caption: "Living room with fireplace and lake views" },
  { key: 'kitchenSink', alt: "Kitchen sink, dishwasher and stove", caption: "Kitchen sink, dishwasher and stove" },
  { key: 'kitchen', alt: "Kitchen with stainless appliances", caption: "Kitchen with stainless appliances" },
  { key: 'upperDeckView', alt: "Upper deck seating with lake views", caption: "Upper deck seating with lake views" },
  { key: 'primaryBedroom2', alt: "Primary king bedroom, another angle", caption: "Primary king bedroom, another angle" },
  { key: 'laundryRoom', alt: "Laundry room", caption: "Laundry room" },
  { key: 'queenBedroom', alt: "Queen bedroom", caption: "Queen bedroom" },
  { key: 'queenBedroom2', alt: "Queen bedroom, another angle", caption: "Queen bedroom, another angle" },
  { key: 'bathTub', alt: "Bathroom with tub", caption: "Bathroom with tub" },
  { key: 'kingBedroom2', alt: "Basement king bedroom", caption: "Basement king bedroom" },
  { key: 'kingBedroom', alt: "Basement king bedroom, another angle", caption: "Basement king bedroom, another angle" },
  { key: 'bathWalkin', alt: "Bathroom with walk-in shower", caption: "Bathroom with walk-in shower" },
  { key: 'basementFoldout', alt: "Basement foldout sleeping area", caption: "Basement foldout sleeping area" },
  { key: 'basementBar', alt: "Basement bar", caption: "Basement bar" },
  { key: 'sideDeck', alt: "Lower covered deck", caption: "Lower covered deck" },
  { key: 'garage', alt: "Garage and parking", caption: "Garage and parking" },
  { key: 'dockNoodles', alt: "Pool noodles at the private dock", caption: "Pool noodles at the private dock" },
  { key: 'towels', alt: "Towels provided", caption: "Towels provided" },
  { key: 'privateDock', alt: "Private dock with lounge chairs", caption: "Private dock with lounge chairs" },
  { key: 'lakeBurger', alt: "Lake Burger nearby on Mill Creek Cove", caption: "Lake Burger nearby on Mill Creek Cove" },
  { key: 'millCreekCove', alt: "Mill Creek Cove aerial view", caption: "Mill Creek Cove aerial view" },
  { key: 'millCreekCoveView', alt: "View from Mill Creek Cove toward the Gravois Arm", caption: "View from Mill Creek Cove toward the Gravois Arm" },
  { key: 'millCreekCove2', alt: "Mill Creek Cove at golden hour", caption: "Mill Creek Cove at golden hour" },
  { key: 'flatheadCatch', alt: "45-lb flathead catfish caught at the dock", caption: "45-lb flathead catfish caught at the dock" },
  { key: 'catfishCatch', alt: "32-lb catfish caught at the dock", caption: "32-lb catfish caught at the dock" },
];
