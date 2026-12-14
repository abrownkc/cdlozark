/** iCal helpers shared by the availability function. */
export const FEED_VARS = ['ICAL_AIRBNB', 'ICAL_VRBO', 'ICAL_OTHER'];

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

export function addDays(iso, n) {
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

/** Fetch every configured feed and return the JSON body + status for /api/availability. */
export async function buildAvailability(env) {
  const urls = FEED_VARS.map((k) => env[k]).filter(Boolean);
  if (!urls.length) return { status: 503, body: { error: 'No calendar feeds configured' } };
  const results = await Promise.allSettled(
    urls.map(async (u) => {
      const res = await fetch(u, { headers: { 'User-Agent': 'cdlozark-availability/1.0' } });
      if (!res.ok) throw new Error(`Feed returned ${res.status}`);
      return parseIcal(await res.text());
    }),
  );
  const ok = results.filter((r) => r.status === 'fulfilled');
  if (!ok.length) return { status: 502, body: { error: 'Could not load calendars' } };
  const today = new Date().toISOString().slice(0, 10);
  const blocked = mergeRanges(ok.flatMap((r) => r.value)).filter((r) => r[1] > today);
  return { status: 200, body: { blocked, partial: ok.length < results.length, updated: new Date().toISOString() } };
}

const CACHE_SECONDS = 900; // fetch the feeds at most every 15 minutes

/** Full /api/availability response with edge caching. Used by both the Worker and the Pages Function. */
export async function availabilityResponse(request, env, waitUntil) {
  const cache = caches.default;
  const key = new Request(new URL('/api/availability', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  const { status, body } = await buildAvailability(env);
  const res = new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': status === 200 ? `public, max-age=300, s-maxage=${CACHE_SECONDS}` : 'no-store',
    },
  });
  if (status === 200) waitUntil(cache.put(key, res.clone()));
  return res;
}
