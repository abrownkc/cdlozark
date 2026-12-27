// Public, indexable guide pages for search and LLM discovery.
// Facts here must match src/data/site.ts and the house rules.
// Do not add amenities the house does not have.

export const extraFaqs = [
  {
    q: 'How much do I save by booking direct?',
    a: 'Booking direct at cdlozark.com typically costs about 12% less in fees than booking the same stay through a third-party platform, because there is no platform service fee. You also deal directly with the owner, Andy.',
  },
  {
    q: 'How old does the primary guest need to be?',
    a: 'The primary guest must be 21 or older. Quiet hours are 10pm to 8am, so evenings on the decks and dock stay relaxed for everyone on the cove.',
  },
  {
    q: 'What size boat slip is included?',
    a: 'Casa Del Lago has a private dock with a 12 x 32 ft boat slip, plus a swim platform and ladder. Bring your boat or rent one nearby and tie up right at the house.',
  },
  {
    q: 'How many pets can I bring, and what is the pet fee?',
    a: 'Up to 2 pets are welcome for a flat $245 pet fee per stay. The yard is fenced and pet bowls are provided; please add your pets when you book so we can prepare.',
  },
  {
    q: 'What is the minimum stay?',
    a: 'The minimum stay is 3 nights in summer (June through August) and 2 nights the rest of the year. Check-in is 3pm and checkout is 11am.',
  },
  {
    q: 'How many people does Casa Del Lago sleep?',
    a: 'Casa Del Lago sleeps 12 across three levels, with a king primary suite, two queen bedrooms, a bunk room, two full bathrooms, and two full kitchens, which makes it a good fit for family reunions and multi-family trips.',
  },
] as const;

export const guidePages = [
  {
    slug: 'pet-friendly-gravois-mills',
    title: 'Pet-Friendly Lake House in Gravois Mills',
    metaTitle: 'Pet-Friendly Lake House in Gravois Mills, MO | Casa Del Lago',
    metaDescription:
      'Pet-friendly lakefront rental in Gravois Mills on Lake of the Ozarks. Up to 2 pets, $245 pet fee, fenced yard, private dock, sleeps 12. Book direct and save about 12% in fees.',
    eyebrow: 'Pet-friendly - Gravois Mills',
    h1: 'A pet-friendly lake house in Gravois Mills',
    intro:
      'Casa Del Lago welcomes up to 2 pets for a flat $245 pet fee per stay, so the whole family can come to Lake of the Ozarks. The house sits on a quiet cove in Gravois Mills with a fenced yard, big decks, and a private dock.',
    image: '/images/dock-lawn.jpg',
    sections: [
      {
        h: 'Room for people and pets',
        p: 'The house sleeps 12 across three levels, so nobody is squeezed in. Pets get a fenced yard and bowls are provided; people get two full kitchens, two full bathrooms, and decks made for slow mornings and long evenings.',
      },
      {
        h: 'Lake days, easy evenings',
        p: 'Swim from the private dock and fish off the swim platform, then wind down as quiet hours run 10pm to 8am. The primary guest must be 21 or older, and the minimum stay is 3 nights in summer and 2 nights the rest of the year.',
      },
      {
        h: 'Book direct and save',
        p: 'Booking direct at cdlozark.com typically costs about 12% less in fees than a third-party platform. Add your pets when you book so we can have everything ready for them.',
      },
    ],
    faqs: [
      { q: 'How many pets are allowed at Casa Del Lago?', a: 'Up to 2 pets are welcome for a flat $245 pet fee per stay.' },
      { q: 'Is the yard fenced?', a: 'Yes, the yard is fenced and pet bowls are provided.' },
      {
        q: 'Where is Casa Del Lago?',
        a: 'Casa Del Lago is a lakefront rental on a quiet cove in Gravois Mills, Missouri, on Lake of the Ozarks, with a private dock and 12 x 32 ft boat slip.',
      },
    ],
    noindex: false,
  },
  {
    slug: 'boat-slip-lake-of-the-ozarks',
    title: 'Lake House With Private Dock and 12x32 Boat Slip',
    metaTitle: 'Lake of the Ozarks Rental With 12x32 Boat Slip | Casa Del Lago',
    metaDescription:
      'Lakefront rental in Gravois Mills with a private dock and 12 x 32 ft boat slip, swim platform, sleeps 12, pet-friendly. Book direct and save about 12% in fees.',
    eyebrow: 'Private dock - 12 x 32 ft slip',
    h1: 'Bring the boat: a private dock and 12 x 32 ft slip',
    intro:
      'Casa Del Lago has its own private dock on a quiet cove in Gravois Mills, with a 12 x 32 ft boat slip, swim platform, and ladder. Tie up at the house instead of trailering back and forth.',
    image: '/images/dock-boat.jpg',
    sections: [
      {
        h: 'Your slip, steps from the deck',
        p: 'The 12 x 32 ft slip fits most lake boats comfortably, and the swim platform and ladder make dock days easy for swimmers and anglers. Quiet hours are 10pm to 8am, so the cove stays calm at night.',
      },
      {
        h: 'A house built for lake weekends',
        p: 'Sleeps 12 across three levels with two full kitchens and two full bathrooms, so a boat crew and their families can spread out. Up to 2 pets are welcome for a $245 pet fee.',
      },
      {
        h: 'Book direct and save',
        p: 'Booking direct at cdlozark.com typically costs about 12% less in fees than a third-party platform. The primary guest must be 21 or older; minimum stay is 3 nights in summer and 2 nights the rest of the year.',
      },
    ],
    faqs: [
      {
        q: 'What size is the boat slip at Casa Del Lago?',
        a: 'The private dock has a 12 x 32 ft boat slip, plus a swim platform and ladder.',
      },
      {
        q: 'Can I bring my own boat?',
        a: 'Yes. Bring your boat or rent one nearby and keep it in the private slip at the house during your stay.',
      },
      { q: 'How many guests can stay?', a: 'Casa Del Lago sleeps 12, and up to 2 pets are welcome for a $245 pet fee.' },
    ],
    noindex: false,
  },
  {
    slug: 'winter-fireplace-lake-house',
    title: 'Winter Lake House With Wood-Burning Fireplace',
    metaTitle: 'Winter Getaway With Fireplace at Lake of the Ozarks | Casa Del Lago',
    metaDescription:
      'Cozy winter lake house in Gravois Mills with a wood-burning fireplace, lake views, Starlink Wi-Fi, sleeps 12, pet-friendly. Book direct and save about 12% in fees.',
    eyebrow: 'Winter - Fireplace',
    h1: 'A winter lake house with a wood-burning fireplace',
    intro:
      'When the lake quiets down, Casa Del Lago turns into a fireplace house: a wood-burning fireplace with seasoned firewood provided, big windows over the cove, and room for 12 to settle in.',
    image: '/images/living-fireplace.jpg',
    sections: [
      {
        h: 'Fireside, with the lake outside',
        p: 'Light the wood-burning fireplace, cook in one of two full kitchens, and watch winter light on the water from the decks. Fast Starlink Wi-Fi and a dedicated workspace make it easy to stretch a weekend into a work-from-the-lake week.',
      },
      {
        h: 'Easy off-season stays',
        p: 'Outside summer the minimum stay is just 2 nights, check-in is 3pm, and checkout is 11am. Up to 2 pets are welcome for a $245 pet fee, quiet hours are 10pm to 8am, and the primary guest must be 21 or older.',
      },
      {
        h: 'Book direct and save',
        p: 'Booking direct at cdlozark.com typically costs about 12% less in fees than a third-party platform, and you deal directly with the owner, Andy.',
      },
    ],
    faqs: [
      {
        q: 'Does Casa Del Lago have a fireplace?',
        a: 'Yes, a wood-burning fireplace with seasoned firewood provided, which makes it a cozy winter and off-season stay.',
      },
      {
        q: 'What is the minimum stay in winter?',
        a: 'The minimum stay is 2 nights outside summer (June through August, when it is 3 nights).',
      },
      {
        q: 'Is Casa Del Lago good for remote work?',
        a: 'Yes, it has fast Starlink Wi-Fi and a dedicated workspace, plus a printer.',
      },
    ],
    noindex: false,
  },
  {
    slug: 'kansas-city-weekend-lake-getaway',
    title: 'Kansas City Weekend Getaway at Lake of the Ozarks',
    metaTitle: 'Kansas City Weekend Getaway: Lake of the Ozarks House | Casa Del Lago',
    metaDescription:
      'Weekend lake getaway for Kansas City travelers: lakefront house in Gravois Mills, private dock with 12x32 slip, sleeps 12, pet-friendly. Book direct, save about 12% in fees.',
    eyebrow: 'Kansas City - Weekend getaway',
    h1: 'A Kansas City weekend getaway on the lake',
    intro:
      'Casa Del Lago is owned by Andy, a Kansas City native who knows the drive down to Lake of the Ozarks well. It is an easy weekend escape: a lakefront house in Gravois Mills that sleeps 12, with a private dock and room to breathe.',
    image: '/images/exterior-dusk.jpg',
    sections: [
      {
        h: 'Made for long weekends',
        p: 'Check in at 3pm, check out at 11am, and stay 2 nights outside summer or 3 nights June through August. Two full kitchens, two full bathrooms, and three levels mean a group of friends or two families can share the house comfortably.',
      },
      {
        h: 'Dock days and quiet nights',
        p: 'Keep a boat in the private 12 x 32 ft slip, swim from the platform, and bring up to 2 pets for a $245 pet fee. Quiet hours are 10pm to 8am and the primary guest must be 21 or older.',
      },
      {
        h: 'Book direct and save',
        p: 'Booking direct at cdlozark.com typically costs about 12% less in fees than a third-party platform, with no platform service fee and direct contact with the owner.',
      },
    ],
    faqs: [
      {
        q: 'Is Casa Del Lago a good weekend trip from Kansas City?',
        a: 'Yes. It is a lakefront house in Gravois Mills on Lake of the Ozarks, owned by a Kansas City native, with a 2-night minimum outside summer and 3 nights in summer.',
      },
      {
        q: 'How many people can come for the weekend?',
        a: 'Casa Del Lago sleeps 12 across three levels, and up to 2 pets are welcome for a $245 pet fee.',
      },
      {
        q: 'Why book direct instead of a platform?',
        a: 'Booking direct typically costs about 12% less in fees and you deal directly with the owner, Andy.',
      },
    ],
    noindex: false,
  },
  {
    slug: 'family-reunion-lake-house-sleeps-12',
    title: 'Family Reunion Lake House That Sleeps 12',
    metaTitle: 'Family Reunion Lake House Sleeps 12 | Casa Del Lago, Lake of the Ozarks',
    metaDescription:
      'Family reunion rental at Lake of the Ozarks that sleeps 12: three levels, two kitchens, private dock with 12x32 slip, pet-friendly. Book direct, save about 12% in fees.',
    eyebrow: 'Family reunion - Sleeps 12',
    h1: 'A family reunion lake house that sleeps 12',
    intro:
      'Casa Del Lago sleeps 12 across three levels in Gravois Mills, with two full kitchens and two full bathrooms, so a reunion does not mean one crowded kitchen or a line for the shower.',
    image: '/images/living-room.jpg',
    sections: [
      {
        h: 'Sleeping for the whole crew',
        p: 'A king primary suite, two queen bedrooms, and a bunk room, plus additional sleeping space, sleep 12 in total. Three levels give grandparents, parents, and kids their own corners, with big decks and a dining table for gathering.',
      },
      {
        h: 'Days on the dock, calm nights',
        p: 'The private dock has a 12 x 32 ft boat slip, swim platform, and ladder. Up to 2 pets are welcome for a $245 pet fee, quiet hours are 10pm to 8am, and the primary guest must be 21 or older.',
      },
      {
        h: 'Book direct and save',
        p: 'Booking direct at cdlozark.com typically costs about 12% less in fees than a third-party platform. Minimum stay is 3 nights in summer and 2 nights the rest of the year.',
      },
    ],
    faqs: [
      {
        q: 'How many people can sleep at Casa Del Lago?',
        a: 'Casa Del Lago sleeps 12 across three levels, with a king primary suite, two queen bedrooms, a bunk room, two full bathrooms, and two full kitchens.',
      },
      {
        q: 'Is Casa Del Lago good for a family reunion?',
        a: 'Yes. Three levels, two kitchens, big decks, and a private dock with a 12 x 32 ft slip make it a strong fit for multi-family and reunion stays of up to 12.',
      },
      {
        q: 'What are the house rules for groups?',
        a: 'The primary guest must be 21 or older, quiet hours are 10pm to 8am, and up to 2 pets are welcome for a $245 pet fee.',
      },
    ],
    noindex: false,
  },
] as const;
