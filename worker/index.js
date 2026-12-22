/**
 * Cloudflare Worker for cdlozark.
 * Static pages come straight from the built site (dist/). This script only runs for paths
 * that aren't a file: /api/availability (live calendar from the Airbnb/Vrbo iCal feeds)
 * and /api/weather (current conditions for the hero's weather effect).
 *
 * Feed URLs are private: set them in Cloudflare → Workers & Pages → cdlozark → Settings →
 * Variables and Secrets as secrets named ICAL_AIRBNB and ICAL_VRBO (optional ICAL_OTHER).
 */
import { availabilityResponse } from '../src/lib/ical.mjs';
import { weatherResponse } from '../src/lib/weather.mjs';

// Pages from the old Wix site, so existing links and Google results still land somewhere useful.
const REDIRECTS = {
  '/amenities': '/#amenities',
  '/photo-gallery': '/#photos',
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    // One address for the site: send cdlozark.com (no www) to www.cdlozark.com, keeping the path.
    if (url.hostname === 'cdlozark.com') {
      url.hostname = 'www.cdlozark.com';
      return Response.redirect(url.toString(), 301);
    }
    const to = REDIRECTS[url.pathname.replace(/\/+$/, '').toLowerCase()];
    if (to) return Response.redirect(new URL(to, url.origin).toString(), 301);
    if (url.pathname === '/api/availability' && request.method === 'GET') {
      return availabilityResponse(request, env, (p) => ctx.waitUntil(p));
    }
    if (url.pathname === '/api/weather' && request.method === 'GET') {
      return weatherResponse(request, (p) => ctx.waitUntil(p));
    }
    return env.ASSETS.fetch(request);
  },
};
