/**
 * "During your stay" guest guide (/during-your-stay). Content comes from Andy's original
 * guide on the old site. Edit freely; each list renders in order.
 * Directions links open Google Maps from the guest's own location.
 */
import lakeBurger from '../assets/guide/lake-burger-logo.jpg';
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
import grill from '../assets/guide/weber-gas-grill-on-the-deck.jpg';
import dockSpeakers from '../assets/guide/dock-bluetooth-speaker-instructions.jpg';

const dir = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export type GuideItem = {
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

export const guide = {
  intro:
    'Here’s how to use things inside and outside the house, where to rent a boat, and where to eat, shop and launch. Call or text Andy any time if something isn’t covered.',

  inside: [
    {
      title: 'Wi-Fi',
      icon: 'wifi',
      img: laptopMenu,
      alt: 'Laptop screen showing the Casa Del Lago logo with a network menu open',
      code: { label: 'Network', value: 'CDL Ozark', icon: 'wifi' },
      text: ['The password is in your welcome email. High-speed internet, up to 100 Mbps, so streaming and video calls are no problem.'],
    },
    {
      title: 'Smart TVs',
      icon: 'tv',
      photo: 'basementLiving',
      pos: '72% 45%',
      alt: 'Downstairs living room with the 55-inch smart TV and sectional',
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
    rent: {
      text: 'Plenty of companies rent pontoons, tritoons, ski boats and jet skis. Book early so one’s waiting when you arrive. These are ones our guests have used:',
      list: [
        { label: 'Franky & Louie’s', href: 'https://www.frankyandlouies.com/boat-rentals' },
        { label: 'Coconuts', href: 'https://www.coconutsrvresort.com/book-online/?availability_facility_hire' },
        { label: 'BomBay', href: 'https://www.bombayboatrental.com/' },
        { label: 'Anchor', href: 'https://www.anchorrides.com/' },
      ],
      tip: 'Renting a boat or jet ski? Keep it in our slip or on the PWC lift for your whole stay.',
    },
    ride: {
      text: 'Rather not drive? Get a ride on the water:',
      list: [
        { label: 'Skyfall Yacht Charters', href: 'https://www.skyfallcharter.com/', note: 'Captain and crew. An amazing experience; highly recommended.' },
        { label: 'Anchor', href: 'https://www.anchorrides.com/home', note: 'Download the app and get picked up anywhere, like Uber for the water.' },
        { label: 'Lake of the Ozarks Water Taxi', href: 'https://www.lakeozarkswatertaxi.com/', note: 'Point A to point B by boat.' },
        { label: 'Playin’ Hooky', href: 'https://playinhookyatthelake.com/', note: 'Group bar-hopping charters, several a day on in-season weekends.' },
      ],
    },
  },

  supplies: [
    {
      name: 'Moffitt Point Market',
      icon: 'store',
      logo: moffitt,
      travel: { note: 'Right up the street' },
      tags: ['New'],
      notes: ['A newer market, right up the street from the house.'],
      links: [
        { label: 'Website', href: 'https://www.moffittpointmarket.com/' },
        { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61577368760992' },
        { label: 'Instagram', href: 'https://www.instagram.com/moffittpointmarket/' },
      ],
    },
    {
      name: 'Town & Country Supermarket',
      icon: 'shopping-cart',
      logo: townCountry, logoType: 'photo',
      travel: { car: '13 min' },
      tags: ['Groceries', 'Liquor & beer'],
      address: '220 North Main St., Laurie, MO 65038',
      notes: ['Formerly G2M. The closest full grocery: just about everything, plus liquor and beer.'],
      links: [{ label: 'Directions', href: dir('Town & Country Supermarket, 220 N Main St, Laurie, MO 65038') }],
    },
    {
      name: 'Woods Supermarket',
      icon: 'shopping-basket',
      logo: woods, logoType: 'photo',
      travel: { car: '23 min' },
      tags: ['Groceries'],
      address: '13655 MO-5, Sunrise Beach, MO 65079',
      notes: ['A bit farther, in case Town & Country doesn’t have it.'],
      links: [{ label: 'Directions', href: dir('Woods Supermarket, 13655 MO-5, Sunrise Beach, MO 65079') }],
    },
    {
      name: 'Mermaid Cove Marina',
      icon: 'store',
      logo: mermaidCove,
      travel: { car: '2–4 min' },
      tags: ['Convenience store'],
      notes: ['Mini convenience store for anything you forgot. Their boat ramp is no longer open to the public.'],
      links: [{ label: 'Website', href: 'https://mmcove.com/marina/' }],
    },
    {
      name: 'Gravois Mills Public Access',
      icon: 'pontoon',
      logo: mdc,
      travel: { car: '8–10 min' },
      tags: ['Free boat ramp'],
      notes: ['The closest free public boat launch we know of.'],
      links: [
        { label: 'Website', href: 'https://mdc.mo.gov/discover-nature/places/gravois-mills-access' },
        { label: 'Directions', href: dir('Gravois Mills Access, Gravois Mills, MO') },
      ],
    },
  ] as Place[],

  food: [
    {
      name: 'Lake Burger',
      icon: 'hamburger',
      logo: lakeBurger,
      travel: { walk: '60 sec', note: 'we timed it' },
      tags: ['Huge burgers', 'Lazy river & slides', 'April–October'],
      notes: [
        'Huge burgers, and a fun spot day or night. New in 2025: a lazy river, water slides and a splash pad.',
        'Open April–October, 11a until close. Check Facebook for specials and events.',
      ],
      links: [{ label: 'Website', href: 'https://lakeburger.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/lakeburgerloz/' }],
    },
    {
      name: 'Jolly Rogers',
      icon: 'skull',
      logo: jollyRogers,
      travel: { boat: '~5 min', car: '~1 hr' },
      tags: ['Best onion rings', 'Kid-friendly', 'Live music'],
      notes: ['Probably the best onion rings on the lake. Great for kids: photos with the parrot and a pirate ship (also available for private charter). Specials and live music.'],
      links: [{ label: 'Website', href: 'https://www.grubngrog.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/jollyrogersgrubngrog/' }],
    },
    {
      name: 'Coconuts Caribbean Beach Bar & Grill',
      icon: 'tree-palm',
      logo: coconuts,
      travel: { boat: '13 min', car: '13 min' },
      tags: ['Swim-up bars', 'Live music & DJs', 'Kids’ pool'],
      notes: ['Lake Burger’s sister spot and the daytime party: pools with swim-up bars, live music and DJs, and a full restaurant. There’s a separate kids-only pool, too.'],
      links: [{ label: 'Website', href: 'https://www.coconutsatthelake.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/coconutsloz/' }],
    },
    {
      name: 'The Tavern Trattoria',
      icon: 'utensils-crossed',
      logo: tavern,
      travel: { car: '12 min', note: 'land only' },
      tags: ['New in 2024'],
      notes: ['Opened in 2024. We haven’t been yet; tell us how it is.'],
      links: [{ label: 'Facebook', href: 'https://www.facebook.com/taverntrattoria' }],
    },
    {
      name: 'Outer Limits',
      icon: 'pizza',
      logo: outerLimits,
      travel: { boat: '10–15 min', car: '22 min' },
      tags: ['Waterfront', 'Pizza & wings'],
      notes: ['Waterfront restaurant that opened in 2025. Tasty pizza, wings and more.'],
      links: [{ label: 'Website', href: 'https://outerlimits7mm.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/p/OuterLimits-Lake-of-the-Ozarks-61575906780504/' }],
    },
    {
      name: 'Tap & Grill Lakeside Brew Haus',
      icon: 'beer',
      logo: tapGrill,
      travel: { boat: '10–15 min', car: '22 min' },
      tags: ['Swim-up bar', 'Cabanas', 'Live music & DJs'],
      notes: ['Another Lake Burger and Coconuts sister. Renovated in 2025: pool with a swim-up bar, private cabanas, indoor and outdoor seating, live music and DJs.'],
      links: [{ label: 'Website', href: 'https://tapandgrillatthelake.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/tapandgrillatthelake/' }],
    },
    {
      name: 'Franky & Louie’s Beachfront Bar & Grill',
      icon: 'volleyball',
      logo: frankyLouies,
      travel: { boat: '20–25 min', car: '23 min' },
      tags: ['Andy’s pick', 'Beach & volleyball', 'Live music'],
      notes: ['One of Andy’s favorites on the water. Great food and service (Eileen is the best), lunch or dinner. A full beach and sand volleyball for the kids, and lots of live music in summer.'],
      links: [{ label: 'Website', href: 'https://frankyandlouies.com/' }, { label: 'Facebook', href: 'https://www.facebook.com/frankyandlouies/' }],
    },
    {
      name: '1932 Reserve',
      icon: 'martini',
      logo: reserve1932,
      travel: { boat: '40–50 min', car: '43 min' },
      tags: ['Cocktails', 'Outdoor patio', 'Date night'],
      notes: ['Done with bar food? Amazing cocktails, delicious food and a great outdoor patio.'],
      links: [{ label: 'Website', href: 'https://1932reserve.com/reserve.htm' }, { label: 'Facebook', href: 'https://www.facebook.com/1932Reserve/' }],
    },
  ] as Place[],
};
