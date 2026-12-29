/**
 * Cloudflare Worker for cdlozark.
 * Static pages come straight from the built site (dist/). This script only runs for paths
 * that aren't a file: /api/availability (live calendar from the Airbnb/Vrbo iCal feeds)
 * /api/weather (current conditions for the hero's weather effect), and /api/booking/*
 * (rates calendar, live quote and Book Now via OwnerRez).
 *
 * Feed URLs are private: set them in Cloudflare → Workers & Pages → cdlozark → Settings →
 * Variables and Secrets as secrets named ICAL_AIRBNB and ICAL_VRBO (optional ICAL_OTHER).
 */
import { availabilityResponse } from '../src/lib/ical.mjs';
import { weatherResponse } from '../src/lib/weather.mjs';
import { calendarResponse, quoteResponse, bookResponse } from '../src/lib/ownerrez.mjs';

// Pages from the old Wix site, so existing links and Google results still land somewhere useful.
const REDIRECTS = {
  '/amenities': '/the-house/#amenities',
  '/photo-gallery': '/#photos',
};

/* Security headers (mirrors public/_headers; CSP report-only first). */ const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://w.behold.so https://app.ownerrez.com https://www.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.ownerrez.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; media-src 'self'; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://feeds.behold.so https://app.ownerrez.com; frame-src https://www.google.com https://maps.google.com https://app.ownerrez.com https://www.youtube.com; form-action 'self' https://app.ownerrez.com https://api.web3forms.com; base-uri 'self'; object-src 'none'; frame-ancestors 'none'"; function withHeaders(res) { const h = new Headers(res.headers); h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains'); h.set('Referrer-Policy', 'strict-origin-when-cross-origin'); h.set('X-Content-Type-Options', 'nosniff'); h.set('X-Frame-Options', 'DENY'); h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()'); h.set('Content-Security-Policy-Report-Only', CSP); return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h }); } export default {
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
    // Booking calendar, live quote and Book Now, backed by OwnerRez (see src/lib/ownerrez.mjs).
    if (url.pathname === '/api/booking/calendar' && request.method === 'GET') return calendarResponse(request, (p) => ctx.waitUntil(p));
    if (url.pathname === '/api/booking/quote' && request.method === 'GET') return quoteResponse(request);
    if (url.pathname === '/api/booking/book' && request.method === 'POST') return bookResponse(request);
    if (url.pathname === '/api/weather' && request.method === 'GET') {
      return weatherResponse(request, (p) => ctx.waitUntil(p));
    }
    // Hero videos: answer byte-range requests (206). iPhone Safari won't play a video without them, and the
    // static-asset server ignores Range, so phones only ever saw the still photo.
    if (url.pathname.startsWith('/video/') && (request.method === 'GET' || request.method === 'HEAD')) {
      return withHeaders(await videoResponse(request, env));
    }
    return withHeaders(await env.ASSETS.fetch(request));
  },
};

/** Serve a file from dist/ with Range support (single range). Files here are small (≤ ~3 MB), so slicing in memory is fine. */
export async function videoResponse(request, env) {
  const res = await env.ASSETS.fetch(new Request(request.url, { method: 'GET' }));
  if (!res.ok) return res;
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  const h = new Headers(res.headers);
  h.set('Accept-Ranges', 'bytes');
  h.set('Cache-Control', 'public, max-age=86400');
  h.delete('Content-Encoding');
  const head = request.method === 'HEAD';
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('Range') || '').trim());
  if (!m || (m[1] === '' && m[2] === '')) {
    h.set('Content-Length', String(size));
    return new Response(head ? null : buf, { status: 200, headers: h });
  }
  let start, end;
  if (m[1] === '') { start = Math.max(0, size - Number(m[2])); end = size - 1; } // last N bytes
  else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
  if (start >= size || start > end) {
    h.set('Content-Range', `bytes */${size}`); h.delete('Content-Length');
    return new Response(null, { status: 416, headers: h });
  }
  h.set('Content-Range', `bytes ${start}-${end}/${size}`);
  h.set('Content-Length', String(end - start + 1));
  return new Response(head ? null : buf.slice(start, end + 1), { status: 206, headers: h });
}
