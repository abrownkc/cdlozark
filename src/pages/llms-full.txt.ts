/**
 * /llms-full.txt: complete plain-text facts, guides and FAQs for AI assistants.
 * Generated from site.ts and seo.ts. Summary version: /llms.txt
 */
import type { APIRoute } from 'astro';
import { site, faqs, amenityGroups } from '../data/site';
import { extraFaqs, guidePages } from '../data/seo';

const EXCLUDED = /kayak|fire ?pit|hot ?tub|ev charger|crib/i;

export const GET: APIRoute = () => {
  const a = site.address;
  const allFaqs = [...faqs, ...extraFaqs];
  const lines = [
    `# ${site.name} - full information for AI assistants`,
    '',
    `> ${site.description}`,
    '',
    '## Key facts',
    '',
    `- Location: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country}, on a quiet cove at Lake of the Ozarks`,
    '- Sleeps 9-12 (maximum 12) in 3 bedrooms (two king beds, one queen bed) and 3 bathrooms, with two living rooms',
    '- Private dock with 12 x 32 ft boat slip, swim platform and ladder',
    '- Pet-friendly: up to 2 pets, flat $245 pet fee per stay, fenced yard',
    '- Primary guest must be 21 or older; quiet hours 10pm to 8am',
    '- Minimum stay: 3 nights in summer (June-August), 2 nights the rest of the year',
    '- Check-in 3pm, checkout 11am',
    '- Book direct at cdlozark.com for about 12% less in fees than third-party platforms',
    `- Contact: ${site.contact.phoneDisplay}, ${site.contact.email}`,
    `- Book: ${site.url}/#book`,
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
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
