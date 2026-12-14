/**
 * GET /api/availability
 * Reads the Airbnb + Vrbo iCal export feeds and returns the booked nights as JSON:
 *   { blocked: [["2026-07-03", "2026-07-06"], ...], updated: "..." }
 * Each pair is [first booked night, checkout day). The checkout day itself is free.
 *
 * Feed URLs are private, so they live in Netlify environment variables, not in the code:
 *   ICAL_AIRBNB, ICAL_VRBO (and optionally ICAL_OTHER for a third calendar)
 */
export const config = { path: '/api/availability' };

const FEED_VARS = ['ICAL_AIRBNB', 'ICAL_VRBO', 'ICAL_OTHER'];

export function parseIcal(text) {
  // Unfold folded lines (RFC 5545: continuation lines start with a space or tab).
  const lines = text.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/);
  const ranges = [];
  let start = null, end = null, inEvent = false;
  const toDate = (v) => {
    const d = v.slice(v.indexOf(':') + 1).trim().slice(0, 8);
    return /^\d{8}$/.test(d) ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : null;
  };
  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) { inEvent = true; start = end = null; }
    else if (line.startsWith('END:VEVENT')) {
      if (inEvent && start) {
        if (!end || end <= start) end = addDays(start, 1);
        ranges.push([start, end]);
      }
      inEvent = false;
    } else if (inEvent && line.startsWith('DTSTART')) start = toDate(line);
    else if (inEvent && line.startsWith('DTEND')) end = toDate(line);
  }
  return ranges;
}

function addDays(iso, n) {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function mergeRanges(ranges) {
  const sorted = [...ranges].sort((a, b) => a[0].localeCompare(b[0]));
  const out = [];
  for (const r of sorted) {
    const last = out[out.length - 1];
    if (last && r[0] <= last[1]) { if (r[1] > last[1]) last[1] = r[1]; }
    else out.push([...r]);
  }
  return out;
}

export default async () => {
  const urls = FEED_VARS.map((k) => process.env[k]).filter(Boolean);
  if (!urls.length) {
    return Response.json({ error: 'No calendar feeds configured' }, { status: 503 });
  }
  const results = await Promise.allSettled(
    urls.map(async (u) => {
      const res = await fetch(u, { headers: { 'User-Agent': 'cdlozark-availability/1.0' } });
      if (!res.ok) throw new Error(`Feed returned ${res.status}`);
      return parseIcal(await res.text());
    }),
  );
  const ok = results.filter((r) => r.status === 'fulfilled');
  if (!ok.length) return Response.json({ error: 'Could not load calendars' }, { status: 502 });

  const today = new Date().toISOString().slice(0, 10);
  const blocked = mergeRanges(ok.flatMap((r) => r.value)).filter((r) => r[1] > today);
  return Response.json(
    { blocked, partial: ok.length < results.length, updated: new Date().toISOString() },
    {
      headers: {
        // Browsers keep it 5 min; Netlify's CDN keeps it 15 min, so feeds are fetched rarely.
        'Cache-Control': 'public, max-age=300',
        'Netlify-CDN-Cache-Control': 'public, s-maxage=900, stale-while-revalidate=3600',
      },
    },
  );
};
