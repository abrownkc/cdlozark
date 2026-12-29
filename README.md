# Casa Del Lago — www.cdlozark.com

A fast, modern website for Casa Del Lago, built with [Astro](https://astro.build). It's designed to need very little upkeep:

- **Content** lives in `src/data/site.ts` (text, amenities, FAQs, reviews, ad landing pages, links) and `src/data/seo.ts` (public guide pages and extra FAQs).
- **Photos** live in `src/assets/photos/`. Drop in new files and reference them in `site.ts`. They're resized and compressed automatically.
- **Availability, pricing, booking, payments and the rental agreement** come from OwnerRez embeds, so you never update the calendar by hand. OwnerRez / platforms are the source of truth for rates and availability.

**Live facts (keep code, comments, schema, llms.txt and guides in sync):** check-in 4pm, checkout 10am; primary guest 21+; quiet hours 10pm-8am; sleeps 9-12 (maximum 12), 3 bedrooms, 3 bathrooms; private dock with 12 x 32 ft slip; up to 2 pets, $245 pet fee; minimum stay 3 nights Memorial Day to mid-September, 2 nights otherwise; booking direct is less in fees than third-party platforms. Do not advertise amenities the house does not have (e.g. the yard is **not** fenced).

## Pages

| Page | What it is |
| --- | --- |
| `/` | Home (short, built to book): hero, photos, dock (compact), house (compact), reviews, booking, nearby map, top 6 FAQs, host (with Instagram/Facebook links), last-minute list. The Instagram photo wall (`Socials.astro`) is no longer on the page; the component is kept in case you want it back |
| `/the-house` | Every room, bed and bath; full amenity list; the dock with the Hall of Fame and the day agenda; photos; booking |
| `/lake-guide` | Public area guide: full map with drive/boat routes, restaurants-by-boat table, restaurants, boat ramp and rentals, groceries |
| `/faq` | Every FAQ. The only page with the site-wide FAQPage schema (the homepage short list has none) |
| `/during-your-stay` | Guest guide (linked from OwnerRez emails and the in-house QR): inside the house, decks & dock, then an "Around the lake" block of links into `/lake-guide` (boats, ramp, groceries, restaurants, map). Boats/restaurants/groceries live only on the Lake Guide so there is one copy. Shares `src/styles/guide.css` |
| `/house-rules` | House rules: check-in 4pm, checkout 10am, primary guest 21+, quiet hours 10pm-8am |
| `/stay/pet-friendly-gravois-mills` | Public guide: pet-friendly Gravois Mills (indexed, in sitemap) |
| `/stay/boat-slip-lake-of-the-ozarks` | Public guide: private dock / 12x32 boat slip (indexed, in sitemap) |
| `/stay/winter-fireplace-lake-house` | Public guide: winter fireplace stay (indexed, in sitemap) |
| `/stay/kansas-city-weekend-lake-getaway` | Public guide: Kansas City weekend getaway (indexed, in sitemap) |
| `/stay/family-reunion-lake-house-sleeps-12` | Public guide: family reunion, sleeps 12 (indexed, in sitemap) |
| `/stay/family-lake-vacation` | Ad landing page (hidden from search: noindex, not in sitemap) |
| `/stay/bachelorette-weekend` | Ad landing page (hidden) |
| `/stay/friends-getaway` | Ad landing page (hidden) |
| `/stay/off-season-escape` | Ad landing page (hidden) |
| `/llms.txt` | Plain-text summary for AI assistants / answer engines |
| `/llms-full.txt` | Complete plain-text facts, guides and FAQs for AI assistants |
| `/sitemap.xml` | Public, indexable pages only |

### Hero video on phones
- Phones in portrait play `public/video/hero-dock-phone.mp4` (600×900 crop); wider screens play `hero-dock-1600.mp4`. Skipped for reduced-motion and Save-Data, and iOS Low Power Mode blocks autoplay (the still photo shows instead).
- iPhone Safari only plays video if the server answers byte-range requests, so `worker/index.js` serves `/video/*` itself (`videoResponse`: 206 partial content, `Accept-Ranges: bytes`, 1-day cache). Check after a deploy: `curl -sI -H "Range: bytes=0-1" https://www.cdlozark.com/video/hero-dock-phone.mp4` should say `206` and `content-range: bytes 0-1/…`.

### Booking section
- Step 3 (your details) and the Book button appear once dates are picked (`has-dates` class on the form in `BookNow.astro`). The orange side panel's content stays in view on desktop.
- **Booking recap that stacks** (`BookNow.astro`, `.bn__stack`): once dates are picked and you scroll past step 1, a navy one-line recap (dates, nights, total, "Change") pins under the header. Scroll past step 2 and a second line (guests and pets) stacks under it. Both hide when the Book button is on screen. "Change" scrolls back to that step. The bar takes no space in the layout, so nothing jumps, and it sits under whichever header or section menu is pinned.


### Maps on touch screens
- One finger always scrolls the page over a map on every touch screen (phones, iPads, touch laptops); two fingers pinch/move the map; a mouse drags it. See the `pointerdown` handler and the `touch-action` rule in `Location.astro`.
- On desktop the "Casa Del Lago" card stays pinned at the top of the list while the other places scroll under it.
- Section menus: every page with sections uses the same white bar with orange icons. On the homepage it lives inside the header (`homeSections` in `Header.astro`; it appears once you scroll), and During Your Stay, The House and the Lake Guide use `GuideSubnav.astro`. Both use the same look (the styles mirror `.g-subnav` in `src/styles/guide.css`). Menu order must match the page order.

### Short vs full versions
- `<House compact />`, `<Dock compact />`, `<Details only={[...]} schema={false} />` and `<Location more={...} />` are the homepage versions. The same components without those props are the full versions on `/the-house` and `/faq`.
- The homepage FAQ short list is the `homeFaqs` array in `src/pages/index.astro` (question text must match exactly).
- Old homepage anchors (`/#house`, `/#nearby`, `/#faq`, `/#amenities`) still work, so old links and ads don't break.

## Editing content

Open `src/data/site.ts` — nearly everything on the site is in that one file, written in plain English with comments. Public guides and extra FAQs are in `src/data/seo.ts`. Change the words, save, and (if you're using GitHub) commit. That's it.

## Maps and price comparison

- **Maps** (`src/components/Location.astro`): homepage shows `localSpots` (site.ts); the Lake Guide shows those plus `practicalSpots` (guide.ts). Click/tap a card or pin: the map fits Casa Del Lago + that place, draws a dashed line between them and opens the popup (below the pin when Casa is north of it, so Casa is never covered). Cards are sorted nearest-first with straight-line miles. Leaflet is self-hosted in `public/vendor/leaflet/` (no CDN).
- **Route lines:** `src/data/routes.ts` holds the drive route (real roads, from OSRM / OpenStreetMap) and, for boat-reachable places, the boat route (shortest path over open water, traced from OpenStreetMap's lake outline) for each place, matched by name. Navy dotted = drive, orange dashed = boat; popups show "X mi by road · Y mi by boat". A place with no entry gets a straight dashed line. To add or fix one, edit its `[lat, lon]` points (they start at the house) or delete the entry. **Card times:** a card shows its own `car` / `water` text when the data sets one (Andy's numbers win). Otherwise the car time falls back to the routed drive minutes, and the boat time to an estimate from boat miles (about 3.2 min per mile, marked with "~"). Every place with a drive route therefore always shows a drive time, and every place with a boat route always shows a boat time.
- **Phones:** the cards become a swipe strip under the map; swiping selects a place and tapping a pin scrolls to its card. One finger scrolls the page (the map doesn't trap it); pinch to zoom.
- **Price comparison** (`src/components/BookNow.astro`): after a live quote, shows Casa Del Lago (direct) next to estimated Airbnb and Vrbo totals. The estimate = rent + that platform's guest fee (constants `AIRBNB_FEE`, `VRBO_FEE`, `VRBO_FLAT` at the top of the script) + cleaning/pet fees, taxed at the quote's own tax rate. It hides itself if the numbers don't make sense.

## Running locally

```bash
npm install
npm run dev     # local preview at http://localhost:4321
npm run build   # production build into dist/
```

## Deploying

The site is hosted on **Cloudflare Pages** (free). It rebuilds and publishes automatically every time you commit to the `main` branch on GitHub. A GitHub Actions workflow (`.github/workflows/build.yml`) also verifies the build and generated guide/llms files on every push to `main`.

One-time setup (already done): Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo → build command `npm run build`, output directory `dist`.

The contact / inquiry forms are handled by a small Cloudflare Pages Function in `functions/api/inquiry.ts` that emails you via [Web3Forms](https://web3forms.com). It needs one environment variable in Cloudflare (Settings → Environment variables): `WEB3FORMS_ACCESS_KEY`.

## Standing site QA checklist (after every site commit)

Wait for the deploy, then verify the live site at https://www.cdlozark.com/ and report pass/fail for each item:

- [ ] Fonts: Archivo and Yellowtail load and render as intended (no fallback-font regression)
- [ ] Title: homepage `<title>` unchanged/correct
- [ ] Hero/nav: hero image/headline and navigation links render and work
- [ ] Booking widget: dates, guests, and quote flow work — do NOT submit a test booking
- [ ] House rules: displayed rules match current policy (check-in/out, age, quiet hours, pets, occupancy)
- [ ] Guide pages: public guide pages load and links work
- [ ] `llms.txt` and full version load and match live facts
- [ ] Sitemap loads and lists current pages
- [ ] Mobile width: layout fits a narrow/mobile viewport with no horizontal overflow or overlap
- [ ] No false amenities: every amenity/claim shown is actually offered; keep code, comments, schema, llms.txt, and guides in sync
