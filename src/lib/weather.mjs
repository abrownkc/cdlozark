/**
 * Current weather for the house, from the US National Weather Service (api.weather.gov).
 * Free, no key, OK for commercial use. Returns a small JSON the hero uses for its weather effect:
 *   { temp: 72, kind: 'clear' | 'partly' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm',
 *     isDay: true, text: 'Sunny', updated: '...' }
 */
const LAT = 38.2564163; // 29461 Mill Creek Marina Rd, Gravois Mills (keep in sync with site.geo)
const LON = -92.7679432;
const UA = 'cdlozark-weather/1.0 (+https://www.cdlozark.com)';
const CACHE_SECONDS = 600;

/** Map an NWS icon URL + forecast text + rain chance to one of our effect kinds. */
export function kindFrom(iconUrl = '', text = '', pop = 0) {
  const path = iconUrl.split('?')[0];
  const code = (path.split('/').pop() || '').split(',')[0];
  const t = text.toLowerCase();
  const likely = pop >= 50 || !/chance|slight/.test(t);
  if (/tsra|thunder/.test(code + t) && likely) return 'storm';
  if (/snow|blizzard|sleet|fzra|ip/.test(code) || /snow|flurr|sleet/.test(t)) return likely ? 'snow' : 'cloudy';
  if (/rain|showers/.test(code) || /rain|shower/.test(t)) return likely ? (/drizzle|light/.test(t) ? 'drizzle' : 'rain') : 'cloudy';
  if (/drizzle/.test(t)) return 'drizzle';
  if (/fog|haze|smoke|dust/.test(code) || /fog|haze|smoke/.test(t)) return 'fog';
  if (/ovc|bkn/.test(code) || /cloudy|overcast/.test(t) && !/partly|mostly sunny|mostly clear/.test(t)) return 'cloudy';
  if (/sct|few/.test(code) || /partly|mostly sunny|mostly clear/.test(t)) return 'partly';
  return 'clear';
}

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/geo+json' } });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

export async function buildWeather() {
  const points = await getJson(`https://api.weather.gov/points/${LAT},${LON}`);
  const hourly = await getJson(points.properties.forecastHourly);
  const now = hourly.properties.periods[0];
  const pop = now.probabilityOfPrecipitation?.value ?? 0;
  return {
    temp: now.temperature,
    unit: now.temperatureUnit || 'F',
    isDay: !!now.isDaytime,
    text: now.shortForecast,
    kind: kindFrom(now.icon, now.shortForecast, pop),
    updated: new Date().toISOString(),
  };
}

/** /api/weather response with edge caching. */
export async function weatherResponse(request, waitUntil) {
  const cache = caches.default;
  const key = new Request(new URL('/api/weather', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const body = await buildWeather();
    const res = new Response(JSON.stringify(body), {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=300, s-maxage=${CACHE_SECONDS}` },
    });
    waitUntil(cache.put(key, res.clone()));
    return res;
  } catch {
    return new Response(JSON.stringify({ error: 'Weather unavailable' }), { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
}
