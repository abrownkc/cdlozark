/**
 * sitemap.xml for search engines: the public, indexable pages only.
 * Hidden pages (the /stay landing pages, thanks, 404) are left out on purpose.
 * Add a line here when you add a new public page.
 */
import type { APIRoute } from 'astro';

const pages = ['/', '/during-your-stay/', '/house-rules/'];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://www.cdlozark.com/').replace(/\/$/, '');
  const urls = pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
