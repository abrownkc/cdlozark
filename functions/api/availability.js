/**
 * Cloudflare Pages Function: GET /api/availability (used only if the site is deployed as a Pages project).
 * The Worker setup (wrangler.jsonc + worker/index.js) does the same thing. Logic lives in src/lib/ical.mjs.
 */
import { availabilityResponse } from '../../src/lib/ical.mjs';

export const onRequestGet = (context) => availabilityResponse(context.request, context.env, context.waitUntil.bind(context));
