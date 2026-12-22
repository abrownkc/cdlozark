# Casa Del Lago — www.cdlozark.com

A fast, modern website for Casa Del Lago, built with [Astro](https://astro.build). It's designed to need very little upkeep:

- **Content** lives in one file: `src/data/site.ts` (text, amenities, FAQs, reviews, landing pages, links).
- **Photos** live in `src/assets/photos/`. Drop in new files and reference them in `site.ts`. They're resized and compressed automatically.
- **Availability, pricing, booking, payments and the rental agreement** come from your booking system's embed (OwnerRez recommended), so you never update the calendar by hand.

## Pages

| URL | Purpose |
|---|---|
| `/` | Main site |
| `/stay/family-lake-vacation` | Ad landing page: families (indexed by Google) |
| `/stay/bachelorette-weekend` | Ad landing page: bachelor/bachelorette groups (hidden from Google, ads only) |
| `/stay/friends-getaway` | Ad landing page: friend groups (ads only) |
| `/stay/off-season-escape` | Ad landing page: fall/winter (ads only) |
| `/house-rules` | House rules & policies |
| `/thanks` | Shown after an inquiry, and fires the "Lead" conversion for Google/Meta ads |

**Add a landing page:** copy one block in `landingPages` in `site.ts`, change the slug and text. Done.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

## Launch checklist

1. **Booking system:** sign up for OwnerRez, connect Airbnb + VRBO, set pricing, upload your rental agreement, turn on a security deposit hold. Then paste its booking widget embed code into `booking.embedHtml` in `site.ts`. Until then, the site shows an inquiry form.
2. **Reviews auto-feed:** see "Reviews" below. Paste the widget code into `reviewsEmbedHtml`.
3. **Fill the `TODO`s** in `src/data/site.ts` and `src/pages/house-rules.astro` (email, check-in times, pet policy, amenities).
4. **Analytics:** create a GA4 property and a Meta Pixel, put the IDs in `analytics` in `site.ts`.
5. **Hosting (Cloudflare Workers, free):** the Worker `cdlozark` is connected to this GitHub repo and rebuilds on every commit. Build command `npm run build`, deploy command `npx wrangler deploy` (Cloudflare's defaults). Settings live in `wrangler.jsonc`; its `name` must match the Worker's name in Cloudflare. `worker/index.js` serves the live calendar at `/api/availability`; everything else is the static site in `dist/`. Node 22 is set by `.node-version`. (`functions/` is only used if you ever move to a Cloudflare *Pages* project instead.)
6. **Inquiry form:** get a free key at web3forms.com (enter the email that should receive inquiries) and paste it into `forms.web3formsKey` in `site.ts`. Until then the form shows an error with your email address instead of sending.
7. **Domain:** move the domain's DNS to Cloudflare (keep all email records), then in **Workers & Pages → cdlozark → Settings → Domains & Routes** add `www.cdlozark.com` and `cdlozark.com` as custom domains. `worker/index.js` redirects `cdlozark.com` to `www.cdlozark.com`. Cancel the Wix site plan only after the new site is live, and keep the domain itself renewing.
8. **Google Search Console:** add the domain and submit `https://www.cdlozark.com/sitemap.xml`.

## Reviews (Airbnb, VRBO, Google)

Airbnb and VRBO don't offer public review feeds, so an auto-feed has to come through a tool that's connected to your accounts:

- **Option A: your booking system.** OwnerRez can import guest reviews from connected Airbnb/VRBO listings and display them with a reviews widget. One less tool, but Google reviews aren't included.
- **Option B: an aggregator widget** (e.g. Trustindex or Elfsight "All-in-One Reviews"). It pulls Airbnb, VRBO and Google into one auto-updating carousel. Free tiers exist; the paid plans (~$5–15/mo) remove branding and refresh more often. Check that the current plan supports all three sources before you pay.

Either way: copy the embed code and paste it into `reviewsEmbedHtml` in `src/data/site.ts`.

If the widget doesn't support a source, paste a few favorite reviews into the `reviews` list as a manual fallback.

## Editing without code (optional, later)

If you'd rather edit text in a web form than in `site.ts`, add a Git-based CMS such as Decap CMS or TinaCMS. It edits the same files and commits them, so the site stays fast and free to host.

## Fonts

Set `typePairing` in `src/data/site.ts`:
- `pennant` (current): wide Archivo headlines + Yellowtail script accents
- `boathouse`: Fraunces serif + Inter Tight
- `editorial`: Instrument Serif + Geist

## Availability calendar

The booking form shows a live calendar. Booked nights come from your Airbnb and Vrbo calendars through the Cloudflare Worker (`worker/index.js` + `src/lib/ical.mjs`, served at `/api/availability`). It refreshes about every 15 minutes.

**One-time setup:**
1. **Airbnb:** in the listing's calendar settings, find **Sync calendars → Export calendar** and copy the link (ends in `.ics`).
2. **Vrbo:** in the property's calendar, find **Import/Export → Export calendar** and copy the link.
3. In **Cloudflare → Workers & Pages → cdlozark → Settings → Variables and Secrets**, click **Add**, choose type **Secret**, and add:
   - `ICAL_AIRBNB` = the Airbnb link
   - `ICAL_VRBO` = the Vrbo link
4. Click **Deploy** to save. They take effect right away (no rebuild needed).

These links are private (anyone with them can see your booked dates), which is why they go in Cloudflare's settings and not in the code.

Minimum stay is `booking.minNights` in `src/data/site.ts` (2 nights off-season, 3 nights from the Friday of Memorial Day weekend through Sept 15, based on arrival date). Arrival days without room for the minimum before the next booking are greyed out. If the feeds ever fail to load, the calendar still works and shows "we'll confirm."

Once you switch to a booking system (OwnerRez etc.) and paste its embed code into `booking.embedHtml`, its own calendar replaces this one.

## Map with hot spots

The "Where you'll be" section shows a Google map pinned on the house. To change how far out it's zoomed, edit `map.zoom` in `src/data/site.ts` (10 = whole lake, 11 = your part of the lake, 13 = the cove).

To show your favorite spots as pins too (free, about 10 minutes):

1. Go to google.com/mymaps → **Create a new map**.
2. Search the house address → **Add to map**. Do the same for Lake Burger, Lil Bass Hole, Coconuts, Jolly Rogers, Maggie's on the Lake, gas docks, etc.
3. Optional: change the house pin to a star or house icon in red.
4. Click **Share** → turn on "Anyone with the link can view".
5. Click the ⋮ menu → **Embed on my site** → copy just the `src="..."` URL (looks like `https://www.google.com/maps/d/embed?mid=...`).
6. Paste it into `map.myMapsEmbedUrl` in `src/data/site.ts`. It replaces the basic map.

Edits you make in My Maps later show up on the site automatically.

## Today's weather (hero chip)

The hero shows a small "Today's weather: 72° Sunny" chip. The Worker route `/api/weather`
reads the free National Weather Service API (no key needed) and caches each result for 10 minutes.
If NWS is down, the chip stays hidden.

To preview the chip, add `?weather=` to the URL with `clear`, `clear-night`, `partly`, `cloudy`,
`fog`, `drizzle`, `rain`, `storm` or `snow`.

## Socials ("Polaroids from the dock")

This section stays hidden until you fill in `site.social` in `src/data/site.ts`.

1. Add your Instagram and Facebook URLs, plus your Instagram handle without the @.
2. Create a free feed at behold.so, connect Instagram, choose **JSON**, and paste the feed URL
   into `feedUrl`. The wall shows your latest 6 posts (the most Behold serves on its plan), in a 3 × 2 grid.
   New posts show up automatically.
3. Only Instagram posts appear. With fewer than 6 posts the wall shows what it has; if the feed
   can't load, the wall is hidden and the Instagram/Facebook buttons remain.

The JSON-LD and the footer also pick up these links, which helps Google connect your profiles to the site.

## Last-Minute List (email sign-ups)

Out of the box, sign-ups arrive in andy@cdlozark.com through Web3Forms with the subject
"Last-minute list sign-up". Keep a simple list from those emails, or move to a real email tool:

- **MailerLite** (free up to 1,000 subscribers): Forms → Embedded form → HTML code, then copy
  the `action="…"` URL. Set `emailList: { provider: 'mailerlite', formAction: '<that URL>' }`.
- **Kit** (formerly ConvertKit): Form → Embed → HTML, then copy the `action` URL and set `provider: 'kit'`.

## Icons

Line icons come from Lucide (lucide.dev, installed as `lucide-static`). To change one, set the
`icon` name in `src/data/site.ts` (amenities, sleeping, day agenda) to any name from lucide.dev.
The custom bed and air-mattress icons, plus the Facebook and Instagram logos, live in
`src/components/Icon.astro`.

## Reminders

- Take a new photo of the new grill. Replace `src/assets/guide/weber-gas-grill-on-the-deck.jpg` with it (same file name), or send it to Claude.
