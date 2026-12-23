/**
 * OwnerRez booking data for the site's own calendar + booking form.
 *
 * Uses the same public endpoints OwnerRez's embeddable widgets use (no API key needed):
 *  - nightly rates: embedded in the "Multiple Month Calendar" widget page
 *  - booked dates + booking window: /widgets/calendardata
 *  - live quote: /widgets/quote
 *  - Book Now: /widgets/inquirybook, which answers with the secure checkout URL
 * These aren't a documented API, so the site falls back to the regular OwnerRez widget
 * if any of them stop answering (see Booking.astro).
 */

const OR = 'https://app.ownerrez.com';
// From the widget embed codes (OwnerRez → Settings → Widgets). Not secret: they're in the page source.
const PROPERTY_KEY = '0de5129b-9e62-4cc3-8c54-96c8888c1541';
const BOOKING_WIDGET = 'b889e54a-c5ce-4b9f-af53-753139eb5038';
const CALENDAR_WIDGET = '14417fbc860c4f5185b64a6045bc5f3e';
const CACHE_SECONDS = 600; // rates + booked dates refresh every 10 minutes
const UA = 'cdlozark-site/1.0';

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

const isIso = (s) => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s);
const toInt = (v, min, max) => {
  const n = Number.parseInt(v, 10);
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
};
// "2027-01-08" → "Fri Jan 08 2027" (what /widgets/quote expects) and "1/8/2027" (what the form expects)
const toDateString = (iso) => new Date(iso + 'T12:00:00Z').toUTCString().replace(/^(\w+), (\d+) (\w+) (\d+).*$/, '$1 $3 $2 $4');
const toUsDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${m}/${d}/${y}`; };

/** GET /api/booking/calendar → { rates: { 'YYYY-MM-DD': 200 }, blocked: [[arrive, depart]], minDay, maxArrival } */
export async function calendarResponse(request, waitUntil) {
  const cache = caches.default;
  const key = new Request(new URL('/api/booking/calendar?v=1', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  try {
    const start = new Date(Date.now() - 7 * 86400000);
    const startStr = `${start.getUTCMonth() + 1}/${start.getUTCDate()}/${start.getUTCFullYear()}`;
    const [page, cal] = await Promise.all([
      fetch(`${OR}/widgets/${CALENDAR_WIDGET}?seq=1`, { headers: { 'User-Agent': UA } }).then((r) => (r.ok ? r.text() : Promise.reject(r.status))),
      fetch(`${OR}/widgets/calendardata?` + new URLSearchParams({ widgetId: BOOKING_WIDGET, propertyIds: PROPERTY_KEY, startDate: startStr }), {
        headers: { 'User-Agent': UA, Accept: 'application/json' },
      }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))),
    ]);

    const m = page.match(/var rates = JSON\.parse\("((?:[^"\\]|\\.)*)"\)/);
    if (!m) throw new Error('rates not found');
    const raw = JSON.parse(JSON.parse(`"${m[1]}"`));
    const rates = {};
    for (const [d, v] of Object.entries(raw)) {
      const n = Number(String(v).replace(/[^0-9.]/g, ''));
      if (isIso(d) && n > 0) rates[d] = Math.round(n);
    }
    if (!Object.keys(rates).length) throw new Error('no rates');

    const day = (s) => (typeof s === 'string' ? s.slice(0, 10) : null);
    const blocked = (cal.Bookings || [])
      .map((b) => [day(b.Arrival), day(b.Departure)])
      .filter(([a, b]) => isIso(a) && isIso(b) && a < b);

    const res = json(
      { rates, blocked, minDay: day(cal.MinDay), maxArrival: day(cal.MaxDay), updated: new Date().toISOString() },
      200,
      { 'Cache-Control': `public, max-age=${CACHE_SECONDS}` },
    );
    waitUntil(cache.put(key, res.clone()));
    return res;
  } catch (err) {
    return json({ error: 'unavailable' }, 502);
  }
}

/** GET /api/booking/quote?arrival=YYYY-MM-DD&departure=YYYY-MM-DD&adults=6&children=0&pets=1 */
export async function quoteResponse(request) {
  const q = new URL(request.url).searchParams;
  const arrival = q.get('arrival');
  const departure = q.get('departure');
  const adults = toInt(q.get('adults'), 1, 30);
  const children = toInt(q.get('children') ?? '0', 0, 30);
  const pets = toInt(q.get('pets') ?? '0', 0, 10);
  if (!isIso(arrival) || !isIso(departure) || arrival >= departure || adults == null || children == null || pets == null) {
    return json({ ok: false, errors: ['Pick your dates and number of guests.'] }, 400);
  }
  try {
    const r = await fetch(`${OR}/widgets/quote?` + new URLSearchParams({
      propertyKey: PROPERTY_KEY,
      widgetKey: BOOKING_WIDGET,
      arrivalDate: toDateString(arrival),
      departureDate: toDateString(departure),
      adults: String(adults),
      children: String(children),
      pets: String(pets),
      discountCode: q.get('code') || '',
      noCacheStamp: String(Date.now()),
    }), { headers: { 'User-Agent': UA, Accept: 'application/json' } });
    if (!r.ok) throw new Error(String(r.status));
    const d = await r.json();
    return json({
      ok: !!d.succeeded,
      total: d.total ?? null,
      nights: d.nights ?? null,
      charges: (d.charges || []).map((c) => ({ type: c.type, label: c.description, amount: c.amount })),
      errors: Array.isArray(d.errors) ? d.errors.map(String) : d.errors ? [String(d.errors)] : [],
    });
  } catch {
    return json({ ok: false, errors: ['The live price didn’t load. Try again in a moment.'], offline: true }, 502);
  }
}

/** POST /api/booking/book (JSON) → { ok: true, url } (OwnerRez secure checkout) or { ok: false, errors } */
export async function bookResponse(request) {
  const origin = request.headers.get('Origin');
  if (origin && !/^https:\/\/(www\.)?cdlozark\.com$/.test(origin) && !/^http:\/\/localhost(:\d+)?$/.test(origin)) {
    return json({ ok: false, errors: ['Not allowed.'] }, 403);
  }
  let b;
  try {
    const text = await request.text();
    if (text.length > 8000) throw new Error('too big');
    b = JSON.parse(text);
  } catch {
    return json({ ok: false, errors: ['Something went wrong. Try again.'] }, 400);
  }
  if (b.website) return json({ ok: false, errors: ['Something went wrong. Try again.'] }, 400); // honeypot

  const str = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const arrival = b.arrival, departure = b.departure;
  const adults = toInt(b.adults, 1, 30), children = toInt(b.children ?? 0, 0, 30), pets = toInt(b.pets ?? 0, 0, 10);
  if (!isIso(arrival) || !isIso(departure) || arrival >= departure || adults == null || children == null || pets == null) {
    return json({ ok: false, errors: ['Pick your dates and number of guests.'] }, 400);
  }
  const phoneRaw = str(b.phone, 40);
  const digits = phoneRaw.replace(/\D/g, '');
  const e164 = digits.length === 10 ? `+1${digits}` : digits.length === 11 && digits[0] === '1' ? `+${digits}` : digits.length > 7 ? `+${digits}` : '';

  const form = new URLSearchParams({
    seq: '',
    HostUrl: 'https://www.cdlozark.com/',
    OriginalReferrer: str(b.referrer, 500),
    SplitName: 'True',
    RequirePhone: 'True',
    AllowNonSpecificDates: 'True',
    ChannelLinkedAccountId: '',
    ListingSite: '',
    PropertyKeyx: PROPERTY_KEY,
    ArrivalDate: toUsDate(arrival),
    DepartureDate: toUsDate(departure),
    Adults: String(adults),
    Children: String(children),
    Pets: String(pets),
    FirstName: str(b.firstName, 80),
    LastName: str(b.lastName, 80),
    Email: str(b.email, 160),
    'Phone.Original': phoneRaw,
    'Phone.E164': e164,
    'Phone.Extension': '',
    Comments: str(b.comments, 2000),
    DiscountCode: str(b.code, 60),
    actionType: 'Book',
  });

  try {
    const r = await fetch(`${OR}/widgets/inquirybook?key=${BOOKING_WIDGET}`, {
      method: 'POST',
      headers: {
        'User-Agent': UA,
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: form,
    });
    const text = await r.text();
    let d = null;
    try { d = JSON.parse(text); } catch {}
    // Shows up in Cloudflare → Workers → Logs, so a failed booking can be traced.
    console.log('ownerrez book', r.status, text.slice(0, 1500));
    const raw = d && d.success ? d.paymentForm || d.redirectUrl : null;
    let url = null;
    try {
      // OwnerRez may send a full URL or a path on app.ownerrez.com.
      const u = raw ? new URL(raw, OR) : null;
      if (u && u.protocol === 'https:' && /(^|\.)(ownerrez\.com|ownerreservations\.com|orez\.io)$/i.test(u.hostname)) url = u.href;
    } catch {}
    if (url) return json({ ok: true, url });
    const errors = (d && Array.isArray(d.errors) ? d.errors.map((e) => (e && (e.message || e.Message)) || (typeof e === 'string' ? e : '')) : []).filter(Boolean);
    if (d && d.errorMessage) errors.unshift(String(d.errorMessage));
    if (d && d.success && !errors.length) errors.push('Your booking was received, but the payment page didn’t open. Call or text us and we’ll finish it up.');
    return json({ ok: false, errors: errors.length ? errors : ['That didn’t go through. Check your details and try again.'], status: r.status }, 422);
  } catch {
    return json({ ok: false, errors: ['Booking is having a moment. Try again, or call or text us.'], offline: true }, 502);
  }
}
