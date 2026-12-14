/**
 * Cloudflare Pages Function: GET /api/availability
 * Reads the Airbnb + Vrbo iCal export feeds and returns the booked nights as JSON:
 *   { blocked: [["2026-07-03", "2026-07-06"], ...], updated: "..." }
 * Each pair is [first booked night, checkout day). The checkout day itself is free.
 *
 * Feed URLs are private, so they live in Cloudflare (Settings → Variables and Secrets), not in the code:
 *   ICAL_AIRBNB, ICAL_VRBO (and optionally ICAL_OTHER for a third calendar)
 */
import { buildAvailability } from '../../src/lib/ical.mjs';

const CACHE_SECONDS = 900; // fetch the feeds at most every 15 minutes

export async function onRequestGet(context) {
  const cache = caches.default;
  const key = new Request(new URL('/api/availability', context.request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  const { status, body } = await buildAvailability(context.env);
  const res = new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': status === 200 ? `public, max-age=300, s-maxage=${CACHE_SECONDS}` : 'no-store',
    },
  });
  if (status === 200) context.waitUntil(cache.put(key, res.clone()));
  return res;
}
