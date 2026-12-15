# Kshatriya Foods · Bhimavaram

A complete, zero-dependency storefront for **Kshatriya Foods, Bhimavaram** — authentic Andhra pickles, podis, masalas, sweets and vadiyalu, handmade over firewood since 1985.

The site is a single premium page backed by a small Node.js API. No frameworks, no build step, no runtime packages: HTML, CSS, vanilla JavaScript, and Node's standard library.

## Run it

```bash
npm start
```

Then open **http://localhost:3000**.

For development with automatic server restarts:

```bash
npm run dev
```

The server uses `PORT` and `HOST` environment variables when present (defaults: `3000`, `0.0.0.0`). Node 20+ is recommended.

`SITE_URL` sets the absolute origin used for canonical/OpenGraph tags, `robots.txt` and `sitemap.xml`. Set it at deploy time — the repository copy carries a `__PUBLIC_URL__` placeholder that the server substitutes at request time:

```bash
SITE_URL=https://www.example.com npm start
```

## Deploy

The app has no runtime dependencies and no build step. Anything that can run Node 22 can run it.

**Docker (recommended):**

```bash
docker compose up --build -d
```

The compose file binds to `127.0.0.1:3000` only, so put Caddy or nginx in front of it for TLS. The `data/store` directory is a named volume; without it, orders and enquiries are lost on redeploy.

**Plain Node behind a proxy:**

```bash
SITE_URL=https://www.example.com PORT=3000 node server.js
```

The server sets `Strict-Transport-Security` only when `X-Forwarded-Proto: https` arrives, so make sure the proxy sends that header.

**What the server does for you:** Brotli (falling back to gzip) with a per-file compression cache, a one-week cache with background revalidation for `/assets/` and `/fonts/`, `ETag` revalidation for everything else, and a strict `Content-Security-Policy` plus the usual hardening headers. `/robots.txt` and `/sitemap.xml` are generated from the live catalogue, so they always match the deployed origin.

Asset filenames are stable across rebuilds rather than content-hashed, which is why the cache lifetime is a week instead of a year: replacing a photo reaches returning visitors without a manual purge, and a CDN purge or a rename is the way to invalidate immediately.

## Regenerating assets

Product, category, hero and story images are committed as optimised WebP with responsive width variants (`<name>-w480.webp`, etc.). The page reads a manifest inlined into `index.html` so no `srcset` entry ever points at a missing file.

```bash
npm run build:images   # needs ffmpeg on PATH
npm run build:fonts    # needs network; Python + fontTools enables the Telugu subset
npm run build:assets   # both
```

Pristine originals are kept in `assets-src/` and are never overwritten, so the pipeline can be re-run without compounding compression loss. Re-run `build:images` after adding or replacing artwork, and `build:fonts` after any change to Telugu copy (the Telugu face is subset to the characters actually used).

## Performance notes

- Images are served in 320/480/800 (products) and 480/800/1200 (categories) width ladders; a phone downloads the small variant instead of a 900px master.
- Fonts are self-hosted — no request to `fonts.googleapis.com` or `fonts.gstatic.com`. The two faces needed for first paint are preloaded, identical variable-font weights are stored once, and each variable font is clamped to the `wght 400–800` range the stylesheet actually uses. The Telugu face is subset to the complete Telugu block, so any Telugu copy renders without tofu.
- The rotating table writes `transform`/`opacity` only, batches DOM writes, caches its geometry (no per-frame layout read) and re-measures on resize, so it survives phone rotation.
- Below 860px, effects that re-render every frame (animated blur, backdrop blur, per-jar drop shadows, the spinning orbit text) are swapped for paint-once equivalents. The composition and colours are unchanged.
- Sections that are off-screen skip layout and paint entirely via `content-visibility: auto`. Sections with sticky or scroll-linked children (the box builder, the reel, the recipe book, the FAQs) and the hero are excluded, because their geometry has to stay measurable.
- A phone's first paint costs roughly 10.8 KB HTML + 22.2 KB CSS + 25.2 KB JS + 14.4 KB API + 51.5 KB of preloaded fonts over brotli, before any image.

## What is included

- **Rotating hero table** of eight signature jars, draggable and keyboard accessible.
- **Pantry shelves** for veg pickles, non-veg pickles, podis, masalas, sweets, vadiyalu and gift boxes.
- **Build a pantry box** — place up to ten jars on a tray, add the whole tray to the cart.
- **Woodfire story** section, bundle cards, pantry photo strips, pinned flavour reel, offer carousel, scroll-driven recipe book, Fire & Stone comparison wipe and auto-scrolling pantry stories.
- **Full shop** with search, category chips and sorting.
- **Product modal** with pack-size variants, quantity and add to cart.
- **Cart drawer** with quantity controls, coupon validation and free-shipping progress.
- **Checkout** with an order-request flow, payment preference and persisted order history (server side).
- **Festive / bulk enquiry**, newsletter signup, FAQs, policies, story modal and contact section.
- Responsive desktop/mobile layout, reduced-motion support, keyboard focus traps and accessible dialogs.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/content` | Everything the page needs: brand, categories, products, offers, chapters, story, FAQs, policies, coupons, shipping |
| `GET` | `/api/products` | Product list, optional `category` and `search` query params |
| `GET` | `/api/products/:slug` | Single product |
| `GET` | `/api/categories` | Categories with product counts |
| `GET` | `/api/offers` | Current offers |
| `POST` | `/api/coupon` | Validate a coupon against cart items and pincode |
| `POST` | `/api/orders` | Create an order request |
| `GET` | `/api/orders/:id` | Look up an order |
| `POST` | `/api/enquiries` | Festive / bulk enquiry |
| `POST` | `/api/subscribe` | Newsletter signup |

Requests are JSON. Orders, enquiries and subscribers are appended to `data/store/*.json`, which is created automatically on first run. The API validates item IDs, variants, stock, quantities, phone numbers, pincodes and coupons server-side; client-side totals are only a display convenience.

## Coupons

| Code | Offer | Minimum |
| --- | --- | --- |
| `WELCOME10` | 10% off, max ₹200 | ₹599 |
| `FREESHIP` | Free shipping | ₹499 |
| `FESTIVE15` | 15% off gift boxes, max ₹400 | ₹999 |

Shipping is free above ₹1,250 or for local Bhimavaram pincodes beginning with `534`; otherwise a flat ₹79 applies.

## Structure

```
kshatriya-foods/
├─ server.js              # zero-dependency HTTP server, static files + REST API
├─ Dockerfile             # production image (Node 22 Alpine, unprivileged)
├─ docker-compose.yml     # local/staging run with a persistent data volume
├─ tools/
│  ├─ build-images.mjs    # responsive WebP pipeline (ffmpeg) + manifest
│  └─ build-fonts.mjs     # self-hosted webfonts + Telugu subsetting
├─ assets-src/            # pristine original artwork (never served)
├─ data/
│  ├─ catalog.js          # content assembly, totals, coupon and item validation
│  ├─ helpers.js          # shared product/variant helpers
│  ├─ categories.js       # seven pantry shelves
│  ├─ products/           # 40 products across six category files
│  ├─ offers.js           # offers, pantry moods, coupons
│  ├─ story.js            # brand, contact, story, strips, FAQs, policies, SEO
│  ├─ chapters.js         # recipe-book chapters
│  └─ store/              # JSON persistence (created at runtime)
└─ public/
   ├─ index.html          # page markup + inline SVG sprite + image manifest
   ├─ site.webmanifest    # installable-app metadata
   ├─ css/styles.css      # complete design system and responsive layout
   ├─ css/fonts.css       # generated @font-face declarations
   ├─ fonts/              # self-hosted woff2 (subsetted where it pays)
   ├─ js/app.js           # rendering, interactions, cart, checkout
   └─ assets/             # optimised WebP imagery + responsive variants
```

## Notes

- Product imagery is served locally from `public/assets`; it was collected from the public Kshatriya Foods site and optimized to WebP.
- Checkout is an **order request**, not a live payment capture. The customer chooses a preferred payment method and the team confirms payment, packing and dispatch by phone/WhatsApp.
- Contact: **+91 88533 36669** · Near Dhanukondamma Temple, opposite Kalyana Mandapam, China Amiram, Bhimavaram, Andhra Pradesh 534204.
- Design direction adapted from the local `restaurant-premium-main` reference; brand content, catalogue and imagery belong to Kshatriya Foods, Bhimavaram.
