/** Cloudflare Pages Function: GET /api/weather (only used if deployed as a Pages project). */
import { weatherResponse } from '../../src/lib/weather.mjs';

export const onRequestGet = (context) => weatherResponse(context.request, context.waitUntil.bind(context));
