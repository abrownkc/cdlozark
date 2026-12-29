/**
 * /llms.txt: plain-text summary for AI assistants and answer engines.
 * Live facts: check-in 4pm, checkout 10am, primary guest 21+, quiet hours 10pm-8am,
 * direct booking less in fees, up to 2 pets / $245 pet fee, sleeps 9-12.
 * Generated from site.ts and seo.ts. Full detail: /llms-full.txt
 */
import type { APIRoute } from 'astro';
import{site,amenityGroups}from'../data/site';
import{allFaqs,guidePages}from'../data/seo';

// Amenities the house does not have must never be advertised to answer engines.
const EXCLUDED = /kayak|fire ?pit|hot ?tub|ev charger|crib|paddle\s?board|canoe|jacuzzi|pool|sauna|gym/i;

export const GET: APIRoute = () => {
  const a = site.address;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    'Casa Del Lago is a pet-friendly, lakefront vacation rental in Gravois Mills, Missouri, on Lake of the Ozarks. It sleeps 9-12 (maximum 12), has a private dock with a 12 x 32 ft boat slip, and is booked direct at cdlozark.com, typically less in fees than third-party platforms.',
    '',
    '## Key facts',
    '',
    `- Location: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country} (quiet cove, Lake of the Ozarks)`, `- Coordinates: ${site.geo.lat}, ${site.geo.lon}`,
    '- Sleeps: 9-12 guests (maximum 12) in 3 bedrooms (two king beds, one queen bed) and 3 bathrooms, with two living rooms',
    '- Private dock: 12 x 32 ft boat slip, swim platform and ladder',
    '- Pets: up to 2 pets welcome, flat $245 pet fee per stay (yard is not fenced)',
    '- Primary guest: must be 21 or older',
    '- Quiet hours: 10pm to 8am',
    '- Minimum stay: 3 nights from Memorial Day to mid-September, 2 nights the rest of the year',
    '- Check-in 4pm, checkout 10am',
    '- Book direct: less in fees than third-party platforms, no platform service fee',
    `- Phone: ${site.contact.phoneDisplay}`,
    `- Email: ${site.contact.email}`,
    `- Book direct: ${site.url}/#book`,
    `- Also listed on Airbnb (${site.booking.airbnbUrl}) and Vrbo (${site.booking.vrboUrl}), but direct booking is cheaper in fees`,
    '',
    '## Guides',
    '',
    ...guidePages.map((p) => `- [${p.title}](${site.url}/stay/${p.slug}): ${p.metaDescription}`),
    '',
    '## Pages',
    '',
    `- [Home](${site.url}/): photos, amenities, reviews, availability and direct booking`,
    `- [The house](${site.url}/the-house/): every bedroom, bed and bath, plus the full amenity list`,
    `- [Lake guide](${site.url}/lake-guide/): Gravois Arm restaurants reachable by boat, the nearest boat ramp, boat rentals, gas and groceries, with drive and boat times`,
    `- [FAQ](${site.url}/faq/): every question about booking, fees, pets, boats, Wi-Fi and drive times`,
    `- [House rules](${site.url}/house-rules): check-in 4pm, checkout 10am, primary guest 21+, quiet hours 10pm-8am, pets, dock and occupancy rules`,
    `- [During your stay](${site.url}/during-your-stay): guest guide to the house and dock (TVs, Wi-Fi, grill, decks)`,
    `- [Full text for AI assistants](${site.url}/llms-full.txt): complete facts, guides and FAQs in plain text`,
    '',
    '## Amenities',
    '',
    ...amenityGroups.flatMap((g) => [
      `### ${g.title}`,
      ...g.items.filter((i) => !EXCLUDED.test(i.label)).map((i) => `- ${i.label}`),
      '',
    ]),
    '## Frequently asked questions',
    '',
    ...allFaqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(ascii(lines.join('\n')),
                      {headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

function ascii(s: string): string { return s.replace(/[\u2014\u2013]/g, '-').replace(/[\u2019\u2018]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\u00D7/g, 'x').replace(/\u2026/g, '...').replace(/[^\x00-\x7F]/g, ''); }

