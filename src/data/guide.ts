/**
 * "During your stay" guest guide (/during-your-stay). Content comes from Andy's original
 * guide on the old site. Edit freely; each list renders in order.
 * Directions links open Google Maps from the guest's own location.
 */
import lakeBurger from '../assets/guide/lake-burger-gravois-mills-logo.png';
import jollyRogers from '../assets/guide/jolly-rogers-grub-and-grog-logo.png';
import coconuts from '../assets/guide/coconuts-caribbean-beach-bar-logo.png';
import tavern from '../assets/guide/tavern-trattoria-logo.jpg';
import outerLimits from '../assets/guide/outer-limits-lake-of-the-ozarks-logo.jpg';
import tapGrill from '../assets/guide/tap-and-grill-logo.jpg';
import frankyLouies from '../assets/guide/franky-and-louies-logo.png';
import reserve1932 from '../assets/guide/1932-reserve-logo.png';
import mermaidCove from '../assets/guide/mermaid-cove-marina-logo.png';
import mdc from '../assets/guide/missouri-department-of-conservation-logo.jpg';
import townCountry from '../assets/guide/town-and-country-supermarket-laurie-mo.jpg';
import woods from '../assets/guide/woods-supermarket-sunrise-beach-mo.jpg';
import laptopMenu from '../assets/guide/laptop-menu-casa-del-lago.jpg';
import moffitt from '../assets/guide/moffitt-point-market-logo.png';
import carmelitas from '../assets/guide/carmelitas-mexican-restaurant-laurie-logo.jpg';
import bombay from '../assets/guide/bombay-boat-rental-logo.png';
import sandman from '../assets/guide/sandman-charters-logo.png';
import waterTaxi from '../assets/guide/lake-of-the-ozarks-water-taxi-logo.png';
import playinHooky from '../assets/guide/playin-hooky-water-taxi-charters-logo.png';
import grill from '../assets/guide/weber-gas-grill-on-the-deck.jpg';
import dockSpeakers from '../assets/guide/dock-bluetooth-speaker-instructions.jpg';

const dir = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export type GuideItem = {
  art?: 'wifi'; // draw a built-in illustration instead of a photo
  title: string;
  icon: string;
  photo?: string; // key in photos (site.ts)
  img?: ImageMetadata; // or an image from src/assets/guide
  anim?: { src: string; still: string }; // animated image in /public (still frame for reduced motion)
  pos?: string; // object-position for the crop
  alt?: string;
  text?: string[];
  steps?: string[]; // numbered steps
  after?: string; // paragraph after the steps
  tip?: string; // highlighted note
  code?: { label: string; value: string; icon?: string }; // e.g. Bluetooth name
};

export type Place = {
  name: string;
  icon: string; // badge icon (Lucide name)
  logo?: ImageMetadata; // logo or storefront photo from the old site
  logoType?: 'logo' | 'photo';
  travel: { walk?: string; car?: string; boat?: string; note?: string }; // Andy's numbers
  tags?: string[]; // short highlights shown as chips
  notes: string[];
  address?: string;
  links?: { label: string; href: string }[];
};

/** Practical pins for the During Your Stay map. Coordinates verified on Google Maps place pages, Dec 2026. */ export const practicalSpots = [   { name: 'Moffitt Point Market', category: 'Grocery & bait', icon: '🛒', address: '29049 Moffitt Point, Gravois Mills, MO 65037', lat: 38.2641046, lon: -92.7885043, note: 'Closest groceries, ice, and bait.' },   { name: 'Gas Hole', category: 'Gas (land)', icon: '⛽', address: '27925 Beautyview Ln, Gravois Mills, MO 65037', lat: 38.275845, lon: -92.7998876, note: 'Closest road fuel.' },   { name: 'Lake Burger', category: 'Gas (water) — boats & jet skis', icon: '⛽', address: '29475 Mill Creek Marina Rd, Gravois Mills, MO 65037', lat: 38.2555081, lon: -92.7680635, note: 'Gas dock next door for boats and jet skis (87 & 91).' },   { name: 'Mermaid Cove Marina', category: 'Bait & gas (water)', icon: '🎣', address: '16319 P Rd, Gravois Mills, MO 65037', lat: 38.2644792, lon: -92.7787483, note: 'Marina, fuel, and supplies on the water.' },   { name: 'Gravois Mills Public Boat Access', category: 'Boat ramp', icon: '🛥️', address: 'Gravois Mills, MO 65037', lat: 38.30931, lon: -92.8191817, note: 'Public launch ramp.' },   { name: 'Deer Valley Marine', category: 'Boat repair', icon: '🔧', address: '77 Grey House Rd, Sunrise Beach, MO 65079', lat: 38.155734, lon: -92.757576, note: 'Boat repair and service.' },   { name: 'Woods Pharmacy', category: 'Pharmacy', icon: '💊', address: '13655 MO-5, Sunrise Beach, MO 65079', lat: 38.1487144, lon: -92.7764404, note: 'Pharmacy inside Woods Supermarket.' },   { name: 'Lake Regional Express Care', category: 'Urgent care', icon: '🏥', address: '226 US-54, Camdenton, MO 65020', lat: 38.0106704, lon: -92.7416495, note: 'Urgent care. For emergencies call 911.' },   { name: 'Porters Building Centers Ace Hardware', category: 'Hardware (Ace)', icon: '🔨', address: '223 N Main St, Laurie, MO 65038', lat: 38.2004927, lon: -92.8365583, note: 'Nearest Ace Hardware.' }, ];  export const guide = {
  intro:
    'Here’s how to use things inside and outside the house, where to rent a boat, and where to eat, shop and launch. Call or text Andy any time if something isn’t covered.',

  inside: [
    {
      title: 'Wi-Fi',
      icon: 'wifi',
      art: 'wifi',
      code: { label: 'Network', value: 'Casa Del Lago', icon: 'wifi' },
      text: ['The password is in your welcome email. High-speed internet, up to 100 Mbps, so streaming and video calls are no problem.'],
    },
    {
      title: 'Smart TVs',
      icon: 'tv',
      img: laptopMenu,
      alt: 'Laptop AirPlay menu listing the Casa Del Lago Basement and Casa Del Lago Kitchen TVs',
      text: [
        'There are two: a 55″ TV in the basement and a 34″ TV in the kitchen. There’s no cable at the lake, so sign in to your own Netflix, Hulu and so on, or stream music to set the mood.',
        'To cast from your phone, tablet or laptop, use Apple AirPlay or Google Chromecast. Turn the TV on first, then look for “Casa Del Lago Basement” or “Casa Del Lago Kitchen”.',
      ],
      tip: 'Please sign out of your streaming accounts before you leave.',
    },
    {
      title: 'Gas fireplace',
      icon: 'fireplace',
      anim: { src: '/guide/fireplace.webp', still: '/guide/fireplace-still.webp' },
      alt: 'The gas fireplace lit',
      text: ['Chilly night? Flip the wall switch to the right of the fireplace. That’s it.'],
      tip: 'Turn it off whenever you leave the house.',
    },
  ] as GuideItem[],

  outside: [
    {
      title: 'Upper deck speakers',
      icon: 'speaker',
      photo: 'coveredDeck',
      alt: 'Covered upper deck looking out over the cove',
      code: { label: 'Bluetooth name', value: 'QCC3003' },
      text: ['Connect from your phone, tablet or laptop and play from any streaming app. Only one device can connect at a time, so disconnect before someone else takes a turn.'],
      tip: 'Keep it neighbor-friendly: reasonable volume, and no music after 10p.',
    },
    {
      title: 'Dock speakers',
      icon: 'speaker',
      img: dockSpeakers,
      pos: '50% 55%',
      alt: 'Sign on the dock speaker box: connect to Fosi Audio over Bluetooth and keep the volume reasonable',
      code: { label: 'Bluetooth name', value: 'Fosi Audio' },
      text: ['Instructions are posted on the dock. Same deal: one device at a time, so disconnect before someone else connects.'],
      tip: 'Sound carries over the water: reasonable volume, and no music after 10p.',
    },
    {
      title: 'Weber gas grill',
      icon: 'grill-hot',
      img: grill,
      alt: 'The Weber gas grill on the deck overlooking the lake',
      text: ['All the grilling tools are here: flipper, tongs and grill scraper.'],
      steps: [
        'Take off the grill cover and set it aside.',
        'Open the grill lid.',
        'Open the cabinet below the grill.',
        'Open the propane tank (lefty loosey).',
        'Push in a knob and turn it left. You’ll hear the igniter click.',
      ],
      after: 'When you’re done: knobs off, propane tank closed (righty tighty), grates cleaned, lid closed and cover back on.',
    },
  ] as GuideItem[],

  boats: {
    ramp: {
      name: 'Gravois Mills Public Access',
      icon: 'pontoon',
      logo: mdc,
      travel: { car: '8–10 min' },
      tags: ['Free boat ramp', 'Parking', 'Picnic tables'],
      address: '25705 MO-5, Gravois Mills, MO 65037',
      notes: ['Turn east off Highway 5 at the brown Conservation sign, at the north end of Gravois Mills.'],
      links: [
        { label: 'Website', href: 'https://mdc.mo.gov/discover-nature/places/gravois-mills-access' },
        { label: 'Directions', href: dir('Gravois Mills Access, 25705 MO-5, Gravois Mills, MO 65037') },
      ],
    } as Place,
    rent: {
      text: 'Book early so one’s waiting when you arrive. These are companies our guests have used:',
      types: [
        { label: 'Pontoons', icon: 'pontoon' },
        { label: 'Tritoons', icon: 'pontoon' },
        { label: 'Ski boats', icon: 'ship' },
        { label: 'Jet skis', icon: 'jet-ski' },
      ],
      list: [
        { label: 'Coconuts', href: 'https://www.coconutsrvresort.com/book-online/?availability_facility_hire', logo: coconuts, note: 'Rentals from the Coconuts RV Resort marina on the Gravois Arm. Book online.' },
        { label: 'BomBay Boat Rental', href: 'https://www.bombayboatrental.com/', logo: bombay, note: 'Tritoons, Cobalt ski boats and WaveRunners from five docks around the lake. Drivers 21+.' },
        { label: 'Franky & Louie’s', href: 'https://www.frankyandlouies.com/boat-rentals', logo: frankyLouies, note: 'Full- and half-day rentals, including new tritoons, from their beachfront marina at the 10 mile marker.' },
      ] as { label: string; href: string; logo?: ImageMetadata; icon?: string; note?: string }[],
      tip: 'Renting a boat or jet ski? Keep it in our slip or on the PWC lift for your whole stay.',
    },
    ride: {
      text: 'Rather not drive? Let a captain handle it. A few good options:',
      types: [
        { label: 'Private charters', icon: 'ship' },
        { label: 'Water taxis', icon: 'pontoon' },
        { label: 'Bar-hop cruises', icon: 'party-popper' },
      ],
      // Each shows as a logo card like the rental companies.
      list: [
        { label: 'Sandman Charters', icon: 'ship', logo: sandman, href: 'https://www.sandman-charters.com/', note: 'Private charters on a 42′ yacht for up to 12, with a licensed captain and first mate.' },
        { label: 'LOZ Water Taxi', icon: 'pontoon', logo: waterTaxi, href: 'https://www.lakeozarkswatertaxi.com/', note: 'Point A to point B by boat.' },
        { label: 'Playin’ Hooky', icon: 'party-popper', logo: playinHooky, href: 'https://playinhookyatthelake.com/', note: 'Group bar-hopping charters, several a day on in-season weekends.' },
      ],
    },
  },

  // Ordered closest first.
  supplies: [
    {
      name: 'Moffitt Point Market',
      icon: 'store',
      logo: moffitt,
      travel: { note: 'Right up the street' },
      tags: ['New', 'Hunt Brothers Pizza', 'Beer & ice', 'Grocery staples'],
      address: '29049 Moffitt Point, Gravois Mills, MO 65037',
      notes: ['A newer, family-owned market right up the street from the house.'],
      links: [
        { label: 'Website', href: 'https://www.moffittpointmarket.com/' },
        { label: 'Directions', href: dir('Moffitt Point Market, 29049 Moffitt Point, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61577368760992' },
        { label: 'Instagram', href: 'https://www.instagram.com/moffittpointmarket/' },
      ],
    },
    {
      name: 'Mermaid Cove Sea Store',
      icon: 'store',
      logo: mermaidCove,
      travel: { car: '2–4 min' },
      tags: ['Snacks & drinks', 'Beer & ice', 'Lake gear'],
      address: '16319 P Rd., Gravois Mills, MO 65037',
      notes: ['The marina’s store, for anything you forgot. Their boat ramp is no longer open to the public.'],
      links: [
        { label: 'Website', href: 'https://mermaidcovemarinarvresort.com/sea-store/' },
        { label: 'Directions', href: dir('Mermaid Cove Marina & RV Resort, 16319 P Rd, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/mermaidcoveozarks' },
        { label: 'Instagram', href: 'https://www.instagram.com/mermaidcoveozarks/' },
      ],
    },
    {
      name: 'Town & Country Supermarket',
      icon: 'shopping-cart',
      logo: townCountry, logoType: 'photo',
      travel: { car: '13 min' },
      tags: ['Groceries', 'Liquor', 'Beer'],
      address: '220 North Main St., Laurie, MO 65038',
      notes: ['Formerly G2M. The closest full grocery store, with just about everything you need.'],
      links: [
        { label: 'Website', href: 'https://tcmarkets.com/store-finder/laurie/' },
        { label: 'Directions', href: dir('Town & Country Supermarket, 220 N Main St, Laurie, MO 65038') },
        { label: 'Facebook', href: 'https://www.facebook.com/mytcmarkets' },
        { label: 'Instagram', href: 'https://www.instagram.com/tcmarkets' },
      ],
    },
    {
      name: 'Woods Supermarket',
      icon: 'shopping-basket',
      logo: woods, logoType: 'photo',
      travel: { car: '23 min' },
      tags: ['Groceries', 'Produce', 'Meat'],
      address: '13655 MO-5, Sunrise Beach, MO 65079',
      notes: ['A bit farther, in case Town & Country doesn’t have it.'],
      links: [
        { label: 'Website', href: 'https://www.woodssupermarket.com/store/woods-supermarket/storefront' },
        { label: 'Directions', href: dir('Woods Supermarket, 13655 MO-5, Sunrise Beach, MO 65079') },
        { label: 'Facebook', href: 'https://www.facebook.com/WoodsSupermarket' },
        { label: 'Instagram', href: 'https://www.instagram.com/woodssupermarket/' },
      ],
    },
  ] as Place[],

  // Ordered closest first (quickest way there, by boat or car).
  food: [
    {
      name: 'Lake Burger',
      icon: 'hamburger',
      logo: lakeBurger,
      travel: { walk: '60 sec', note: 'we timed it' },
      tags: ['Huge burgers', 'Lazy river & slides', 'Splash pad', 'April–October'],
      address: '29475 Mill Creek Marina Rd., Gravois Mills, MO 65037',
      notes: ['A fun spot day or night, with a lazy river, water slides and a splash pad (new in 2025). Open April–October, 11a until close; check Facebook for specials and events.'],
      links: [
        { label: 'Website', href: 'https://lakeburger.com/' },
        { label: 'Directions', href: dir('Lake Burger, 29475 Mill Creek Marina Rd, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/lakeburgerloz/' },
      ],
    },
    {
      name: 'Jolly Rogers',
      icon: 'skull',
      logo: jollyRogers,
      travel: { boat: '~5 min', car: '~1 hr' },
      tags: ['Best onion rings', 'Kid-friendly', 'Pirate ship', 'Live music'],
      address: '28443 Polk Dr., Rocky Mount, MO 65072',
      notes: ['Probably the best onion rings on the lake. Great for kids: photos with the parrot and a pirate ship (also available for private charter). Specials and live music.'],
      links: [
        { label: 'Website', href: 'https://www.grubngrog.com/' },
        { label: 'Directions', href: dir('Jolly Rogers Grub & Grog, 28443 Polk Dr, Rocky Mount, MO 65072') },
        { label: 'Facebook', href: 'https://www.facebook.com/jollyrogersgrubngrog/' },
      ],
    },
    {
      name: 'The Tavern Trattoria',
      icon: 'utensils-crossed',
      logo: tavern,
      travel: { car: '12 min', note: 'land only' },
      tags: ['Italian', 'Wine', 'Dinner', 'New in 2024'],
      address: '630 N. Main St., Laurie, MO 65037',
      notes: ['Italian spot that opened in 2024. We haven’t been yet; tell us how it is.'],
      links: [
        { label: 'Website', href: 'https://www.taverntrattoria.com/' },
        { label: 'Directions', href: dir('The Tavern Trattoria, 630 N Main St, Laurie, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/taverntrattoria' },
      ],
    },
    {
      name: 'Outer Limits',
      icon: 'pizza',
      logo: outerLimits,
      travel: { boat: '10–15 min', car: '22 min' },
      tags: ['Waterfront', 'Pizza & wings', 'Pool', 'Gas dock'],
      address: '32701 Green Hills Rd., Gravois Mills, MO 65037',
      notes: ['Waterfront restaurant that opened in 2025 at the 7.5 mile marker. Tasty pizza, wings and more.'],
      links: [
        { label: 'Website', href: 'https://outerlimits7mm.com/' },
        { label: 'Directions', href: dir('OuterLimits, 32701 Green Hills Rd, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/p/OuterLimits-Lake-of-the-Ozarks-61575906780504/' },
      ],
    },
    {
      name: 'Tap & Grill Lakeside Brew Haus',
      icon: 'beer',
      logo: tapGrill,
      travel: { boat: '10–15 min', car: '22 min' },
      tags: ['Swim-up bar', 'Cabanas', 'Live music & DJs'],
      address: '31959 Dunwandrin Rd., Gravois Mills, MO 65037',
      notes: ['Another Lake Burger and Coconuts sister. Renovated in 2025: pool with a swim-up bar, private cabanas, indoor and outdoor seating, live music and DJs.'],
      links: [
        { label: 'Website', href: 'https://tapandgrillatthelake.com/' },
        { label: 'Directions', href: dir('Tap & Grill Lakeside Brew Haus, 31959 Dunwandrin Rd, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/tapandgrillatthelake/' },
      ],
    },
    {
      name: 'Coconuts Bar & Grill',
      icon: 'tree-palm',
      logo: coconuts,
      travel: { boat: '13 min', car: '13 min' },
      tags: ['Swim-up bars', 'Live music & DJs', 'Kids’ pool', 'Full restaurant'],
      address: '15208 Red Hollow Rd., Gravois Mills, MO 65037',
      notes: ['Lake Burger’s sister spot and the daytime party: pools with swim-up bars, live music and DJs, and a full restaurant. There’s a separate kids-only pool, too.'],
      links: [
        { label: 'Website', href: 'https://www.coconutsatthelake.com/' },
        { label: 'Directions', href: dir('Coconuts Caribbean Beach Bar & Grill, 15208 Red Hollow Rd, Gravois Mills, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/coconutsloz/' },
      ],
    },
    {
      name: 'Carmelita’s',
      icon: 'utensils',
      logo: carmelitas,
      travel: { car: '~15 min', note: 'land only' },
      tags: ['Mexican', 'Family-owned', 'Lunch & dinner'],
      address: '351 S. Main St., Laurie, MO 65037',
      notes: ['Good, family-owned Mexican restaurant in Laurie. Reachable by road only. Closed Mondays; check hours before you go.'],
      links: [
        { label: 'Website', href: 'https://carmelitasloz.com/' },
        { label: 'Directions', href: dir('Carmelita’s Mexican Restaurant, 351 S Main St, Laurie, MO 65037') },
        { label: 'Facebook', href: 'https://www.facebook.com/CarmelitasMexicanRestaurant/' },
      ],
    },
    {
      name: 'Franky & Louie’s',
      icon: 'volleyball',
      logo: frankyLouies,
      travel: { boat: '20–25 min', car: '23 min' },
      tags: ['Best frozen drinks', 'Beach & volleyball', 'Live music'],
      address: '1028 Deer Valley Rd., Sunrise Beach, MO 65079',
      notes: ['One of Andy’s favorites on the water. Great food and service (Eileen is the best), lunch or dinner. A full beach and sand volleyball for the kids, and lots of live music in summer.'],
      links: [
        { label: 'Website', href: 'https://frankyandlouies.com/' },
        { label: 'Directions', href: dir('Franky & Louie’s, 1028 Deer Valley Rd, Sunrise Beach, MO 65079') },
        { label: 'Facebook', href: 'https://www.facebook.com/frankyandlouies/' },
      ],
    },
    {
      name: '1932 Reserve',
      icon: 'martini',
      logo: reserve1932,
      travel: { boat: '40–50 min', car: '43 min' },
      tags: ['Cocktails', 'Outdoor patio', 'Date night'],
      address: '1202 Procter Dr., Osage Beach, MO 65065',
      notes: ['Done with bar food? Amazing cocktails, delicious food and a great outdoor patio.'],
      links: [
        { label: 'Website', href: 'https://1932reserve.com/reserve.htm' },
        { label: 'Directions', href: dir('1932 Reserve, 1202 Procter Dr, Osage Beach, MO 65065') },
        { label: 'Facebook', href: 'https://www.facebook.com/1932Reserve/' },
      ],
    },
  ] as Place[],
};
