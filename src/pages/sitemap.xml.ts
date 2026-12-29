/**
 * sitemap.xml for search engines: the public, indexable pages only.
 * Hidden pages (the /stay ad landing pages, thank-you pages) stay out.
 * Public guide pages come from src/data/seo.ts.
 */
import type { APIRoute } from 'astro';
import { guidePages } from '../data/seo';

const pages = [
  '/',
  '/the-house/',
  '/lake-guide/',
  '/faq/',
  '/during-your-stay/',
  '/house-rules/',
  ...guidePages.map((p) => `/stay/${p.slug}/`),
];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://www.cdlozark.com/').replace(/\/$/, '');
  const urls = pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
