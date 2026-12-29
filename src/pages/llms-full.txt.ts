/**
 * /llms-full.txt: complete plain-text facts, guides and FAQs for AI assistants.
 * Live facts: check-in 4pm, checkout 10am, primary guest 21+, quiet hours 10pm-8am,
 * direct booking less in fees, up to 2 pets / $245 pet fee, sleeps 9-12.
 * Generated from site.ts and seo.ts. Summary version: /llms.txt
 */
import type { APIRoute } from 'astro';
import{site,amenityGroups}from'../data/site';
import { allFaqs, guidePages } from '../data/seo';

const EXCLUDED = /kayak|fire ?pit|hot ?tub|ev charger|crib|paddle\s?board|canoe|jacuzzi|pool|sauna|gym/i;

export const GET: APIRoute = () => {
  const a = site.address;
  const lines = [
    `# ${site.name} - full information for AI assistants`,
    '',
    `> ${site.description}`,
    '',
    '## Key facts',
    '',
    `- Location: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country}, on a quiet cove at Lake of the Ozarks`, `- Coordinates: ${site.geo.lat}, ${site.geo.lon}`,
    '- Sleeps 9-12 (maximum 12) in 3 bedrooms (two king beds, one queen bed) and 3 bathrooms, with two living rooms',
    '- Private dock with 12 x 32 ft boat slip, swim platform and ladder',
    '- Pet-friendly: up to 2 pets, flat $245 pet fee per stay (yard is not fenced; keep dogs leashed or supervised)',
    '- Primary guest must be 21 or older; quiet hours 10pm to 8am',
    '- Minimum stay: 3 nights from Memorial Day to mid-September, 2 nights the rest of the year',
    '- Check-in 4pm, checkout 10am',
    '- Book direct at cdlozark.com for less in fees than third-party platforms',
    `- Contact: ${site.contact.phoneDisplay}, ${site.contact.email}`,
    `- Book: ${site.url}/#book`,
    `- Pages: ${site.url}/the-house/ (rooms and amenities), ${site.url}/lake-guide/ (restaurants by boat, boat ramp, rentals, groceries), ${site.url}/faq/ (all questions)`,
    '',
    '## Amenities',
    '',
    ...amenityGroups.flatMap((g) => [
      `### ${g.title}`,
      ...g.items.filter((i) => !EXCLUDED.test(i.label)).map((i) => `- ${i.label}`),
      '',
    ]),
    '## Guides',
    '',
    ...guidePages.flatMap((p) => [
      `### ${p.title}`,
      `URL: ${site.url}/stay/${p.slug}`,
      p.intro,
      '',
      ...p.sections.flatMap((s) => [`#### ${s.h}`, s.p, '']),
      ...p.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']),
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

