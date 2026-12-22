/**
 * /llms.txt: a plain-text summary of the house for AI assistants and answer engines
 * (ChatGPT, Perplexity, Google AI Overviews and similar). Built from src/data/site.ts,
 * so it stays in sync when the facts or FAQ change.
 */
import type { APIRoute } from 'astro';
import { site, faqs, amenityGroups } from '../data/site';

export const GET: APIRoute = () => {
  const a = site.address;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `Address: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}`,
    `Phone: ${site.contact.phoneDisplay}`,
    `Email: ${site.contact.email}`,
    `Book direct: ${site.url}/#book`,
    `Also listed on Airbnb (${site.booking.airbnbUrl}) and Vrbo (${site.booking.vrboUrl}).`,
    '',
    '## Pages',
    `- [Home](${site.url}/): photos, amenities, reviews, availability and booking`,
    `- [During your stay](${site.url}/during-your-stay/): guest guide, boat rentals, groceries, boat ramp and restaurants`,
    `- [House rules](${site.url}/house-rules/)`,
    '',
    '## Amenities',
    ...amenityGroups.flatMap((g) => [`### ${g.title}`, ...g.items.map((i) => `- ${i.label}`), '']),
    '## FAQ',
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
