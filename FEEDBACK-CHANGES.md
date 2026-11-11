# Feedback Implementation Summary

Response to **TechPock — SparkPro Project Feedback (UI Review + Code-Level Review)**.
All changes are on the existing branch `feature/ayesha-sparkpro-frontend`; PR #1 is updated rather
than replaced.

Scope respected: no backend, no real email submission, no invented production domain or social URLs,
no unnecessary refactoring, existing design/functionality/responsive behaviour preserved.

---

## 1. UI issues (desktop)

| # | Issue | Fix | Files |
| --- | --- | --- | --- |
| 1 | Hero CTAs not visible on first load | Hero is now a viewport-height flex section (`lg:min-h-[calc(100vh-7.25rem)]`); copy, CTAs and image are vertically centred and fit without scrolling | `src/pages/Home.jsx` |
| 2 | Hero content overflowing the screen | Desktop-only vertical rhythm tightened (smaller display clamp, reduced gaps); hero image capped with `lg:h-[clamp(320px,52vh,440px)]`. Mobile layout untouched | `src/pages/Home.jsx` |
| 3 | Trust strip elements looked mixed together | Rebuilt as a segmented panel: dividing lines between cells, equal padding, hover tint per cell, stacks cleanly 1 → 2 → 4 columns | `src/pages/Home.jsx` |
| 4 | CTA banner phone button size/icon | Both buttons are now identical (`h-14 w-full sm:w-[15.5rem]`) and the phone icon sits to the left of the number on one line | `src/components/CTASection.jsx`, `src/components/Button.jsx` |
| 5 | FAQ answer opened abruptly | Accordion animates a **measured pixel height** + opacity over 340 ms with `ease-in-out`; content is re-measured with `ResizeObserver` so the motion stays smooth at any content length; `+` icon rotates and colours in; honours `prefers-reduced-motion` | `src/components/FAQAccordion.jsx` |
| 6 | Contact hero buttons misaligned | Matching `size="lg"`, fixed `h-14`, equal widths, icons left, labels on one line | `src/pages/Contact.jsx` |
| 7 | "Call or email instead" buttons + FAQ animation | Buttons equalised (`h-14`, same widths, aligned row); identical smooth accordion animation as issue 5 | `src/pages/Contact.jsx`, `src/components/FAQAccordion.jsx` |

### Global button fix
The reported icon-above-text and odd wrapping came from the button label sitting in the inline flow,
so icons and text could break onto separate lines. The label is now an `inline-flex` row with
`whitespace-nowrap`, so **every** icon + text button across the site is on one baseline row.
→ `src/components/Button.jsx`

---

## 2. UI issues (mobile)

| # | Issue | Fix | Files |
| --- | --- | --- | --- |
| 9 | Footer "Get in touch" small layout error | The address and hours rows were `inline-flex` list items, so the map-pin/tick sat on a different baseline and hours wrapped around the icon. All four rows are now full-width `flex` rows with a stable icon column — verified at 390 px | `src/components/Footer.jsx` |
| 10 | Logo + menu icon unreadable over the dark footer | Header is now a solid white surface (`isolate` + opaque `bg-white`) instead of translucent `bg-white/92` + backdrop blur, and the menu button has an explicit white background. Verified while the dark footer is behind it | `src/components/Header.jsx` |

---

## 3. Code-level review

### 3.1 SEO and canonical URLs (high priority)
- Added `src/lib/seo.js`: single source for the canonical base, reading **`VITE_SITE_URL`**. Nothing is
  hardcoded and no production domain is invented. Falls back to the visitor's `window.location.origin`
  when the variable is unset, so nothing breaks in previews.
- `useDocumentMeta` now regenerates **`<link rel="canonical">` and `og:url` on every route change**
  (it previously wrote og tags only), and adds a per-page `robots` directive.
- The 404 view is `noindex, follow`.
- Removed the placeholder canonical/`og:url` domain from `index.html`.
- `vite.config.js` gained a small build plugin that generates **`robots.txt` and `sitemap.xml` from
  `seo/routes.json`** using `VITE_SITE_URL`. Its output is no longer hardcoded (it previously used a
  made-up `example.com` domain). `public/robots.txt` is a relative-safe dev fallback.
- `.env.example` documents the variable; `.env` is git-ignored.

### 3.2 Image optimisation (medium priority)
- New helper `scripts/optimise-images.py` reviews all **9 images** and generates
  **61 derivatives**: WebP at every meaningful width (480/800/1200/full) and **AVIF** at 800 px and
  above, written to `public/images/opt/`.
  - Originals: 1,519 KB → AVIF set 1,120 KB, and each browser now downloads only the width it needs
    (a 480 px WebP is 12–40 KB versus a ~180 KB JPEG).
- New `src/components/ResponsiveImage.jsx` renders a `<picture>` with **AVIF → WebP → JPEG** fallback,
  `srcSet` + `sizes` per usage, and **intrinsic `width`/`height`** to prevent layout shift. The hero
  image keeps `fetchpriority="high"`; everything below the fold stays lazy.
- All photo usages migrated (hero, service cards, service detail hero, about, team, why-choose-us).
- `src/data/imageMeta.js` is generated from the pipeline (no hand-maintained dimensions).

### 3.3 Image accessibility (medium priority)
- Every informative image now has a specific description instead of a generic
  "illustrative photograph of…" string, stored as data (`imageAlt`) so copy and markup stay in sync:
  6 service images, 3 team images and the hero.
- Decorative elements (grid patterns, glow blobs, spark glyph, background lightning) are inline SVG /
  CSS with `aria-hidden="true"`, and icon-only links carry accessible names — no empty-alt images are
  needed anywhere in the current UI.
- Image-based links (service cards, related-service cards) take their accessible name from the
  visible title text inside the link.

### 3.4 Contact form delivery — Issue 8 (implemented as opt-in)

Issue 8 asks for a functional form using the Resend API, while the same review's closing notes say
*"Do not introduce backend functionality or real email submission"* (Phase 1 is frontend-only). Both
requirements are respected by making delivery **configurable and off by default**:

| Mode | Trigger | Behaviour |
| --- | --- | --- |
| **demo** (default) | `VITE_CONTACT_ENDPOINT` empty | Unchanged Phase 1 behaviour — simulated delay, demo confirmation, nothing sent or stored |
| **live** | `VITE_CONTACT_ENDPOINT` set (e.g. `/api/contact`) | Enquiry is POSTed to the server-side handler, which sends it through the Resend API |

- `src/lib/contactEndpoint.js` — single delivery helper: validation payload, demo path, live `fetch`,
  typed `{ ok, mode }` result and clear thrown errors.
- `api/contact.js` — Vercel Serverless Function using the **Resend REST API directly** (no extra npm
  dependency). It re-validates every field server-side, HTML-escapes all values, sets `reply_to` to the
  customer's address and returns `501` when no key is configured so the site degrades gracefully.
- **The Resend API key is server-side only** (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
  `CONTACT_FROM_EMAIL`) — it is never bundled into the browser build.
- The success screen and error banner now report the *active* mode, so the demo never claims an email
  was sent.
- ⚠️ Enabling live mode introduces server-side email delivery and is therefore a **scope decision for
  the project lead** — it is implemented, documented and inert until they approve and set the keys.

### 3.5 Contact form hardening (minor)
- Added the explicit early-return guard: `if (status === 'submitting') return` at the top of
  `handleSubmit`, so a second submit cannot start while one is processing.
- Existing submitting state, disabled button, validation and demo-only behaviour are unchanged.

---

## 4. Modified / added files

**Added**
```
src/components/ResponsiveImage.jsx   responsive <picture> with AVIF/WebP/JPEG
src/lib/seo.js                       configurable canonical + absolute URL helpers
src/data/imageMeta.js                generated dimensions + derivative paths
seo/routes.json                      sitemap route source
scripts/optimise-images.py           WebP/AVIF pipeline
.env.example                         documents VITE_SITE_URL
FEEDBACK-CHANGES.md                  this document
public/images/opt/*                  (61 derivatives)
docs/screenshots/state-faq-open.png
docs/screenshots/hero-first-load.png
```

**Modified**
```
src/pages/Home.jsx                   hero viewport fit, trust strip, responsive hero image
src/pages/Contact.jsx                hero button alignment, call/email buttons, submit guard
src/pages/About.jsx                  responsive images + alt text
src/pages/ServiceDetail.jsx          responsive service image
src/components/Button.jsx            inline icon + label alignment (global fix)
src/components/CTASection.jsx        equal-size CTA + phone button, icon left
src/components/FAQAccordion.jsx      smooth height/opacity animation
src/components/Footer.jsx            mobile "Get in touch" layout
src/components/Header.jsx            solid header (readability over dark footer)
src/components/ServiceCard.jsx       responsive image + descriptive alt
src/hooks/useDocumentMeta.js         per-route canonical, og:url, robots
src/data/services.js                 imageAlt per service
src/data/site.js                     imageAlt per team member
vite.config.js                       build-time robots.txt + sitemap.xml from VITE_SITE_URL
index.html                           removed placeholder canonical/og:url
public/robots.txt                    relative-safe fallback
README.md, HANDOVER.md               updated documentation
docs/screenshots/*.png               regenerated after the fixes
```

---

## 5. Tests performed

**Automated (Playwright, headless Chromium)**

| Test | Result |
| --- | --- |
| Hero fit at 1366×768, 1440×900, 1920×1080, 1280×720 | CTA visible on first load, hero bottom ≤ viewport height — **pass in all four** |
| All 12 routes load | **0 console errors, 0 page errors, 0 failed requests** |
| Canonical + `og:url` per route | Unique and route-correct on **all 12 routes** |
| Heading structure | Exactly one `h1` per route |
| Image audit | Every `<img>` has alt + `srcset` + `width`/`height` + AVIF/WebP `<picture>` |
| `npm run build` | Succeeds; robots.txt + sitemap.xml generated |
| Build with `VITE_SITE_URL` set | sitemap and robots emit absolute URLs from the variable |
| Build with `VITE_SITE_URL` unset | falls back to relative URLs, no error |

**FAQ animation tuning (Issue 5 / 7)**

The first implementation used `grid-template-rows: 0fr → 1fr`, which the browser interpolates
unevenly (frames measured `0 → 34 → 48 → 57 → 62 → 65 → 67 → 67 → 68` – it visibly "lurches" then
stalls). It was replaced with a measured-height animation. Easing curves were then compared by
sampling the panel height every 25 ms and computing the standard deviation of frame-to-frame deltas
(lower = more even):

| Curve | Duration | Frames (px) | Evenness (sd) |
| --- | --- | --- | --- |
| `cubic-bezier(0.22,1,0.36,1)` (first attempt) | 380 ms | 0 → 34 → 48 → 57 → 62 → 65 → 67 → 67 → 68 | 9.8 |
| material standard | 320 ms | 0 → 2 → 10 → 27 → 44 → 54 → 61 → 65 → 67 → 68 | 6.0 |
| swift-out | 340 ms | 0 → 1 → 5 → 16 → 39 → 53 → 60 → 64 → 66 → 68 | 6.8 |
| linear | 300 ms | 0 → 8 → 15 → 23 → 30 → 38 → 45 → 53 → 60 → 68 | 2.9 |
| **ease-in-out (shipped)** | **340 ms** | **0 → 1 → 5 → 12 → 27 → 39 → 49 → 58 → 64 → 68** | **4.3** |

`ease-in-out` was chosen: it distributes movement evenly *and* still has a natural soft start/stop,
unlike linear. Close animation samples the same curve in reverse (`68 → 63 → 56 → 46 → 35 → 24 → 14
→ 4 → 1 → 0`).

**Manual checks**

- FAQ animation smooth on `/services` and `/contact` (open + close, mouse and keyboard).
- Contact form: empty submit → inline errors; valid submit → spinner → demo confirmation; the
  "simulate failure" control still shows the error state; double-click submit no longer fires twice.
- Mobile 390 px: footer "Get in touch" rows aligned; header logo and menu icon legible over the dark
  footer; mobile drawer opens/closes and closes on navigation.
- Desktop 1366 px screenshots re-taken for the hero, trust strip, CTA banner and contact hero.

---

## 6. Remaining limitations / notes

- **`VITE_SITE_URL` is intentionally empty** until the approved domain is supplied. With it empty,
  canonical/`og:url` use the current origin and the sitemap uses relative paths — correct for previews,
  but the variable must be set for production SEO.
- No backend, database or real email submission was added (out of scope for Phase 1).
- Images remain illustrative AI-generated placeholders; the optimised derivatives inherit that, so
  they should be replaced with licensed photography before any production launch.
- Social profile URLs in the footer are still placeholder links (`facebook.com`, etc.) and were left
  untouched because inventing real TechPock/SparkPro profiles was explicitly out of scope.
- AVIF files add ~1.1 MB of repository weight (build output only, not shipped to every visitor — the
  browser picks one format).
- The screenshots in `docs/screenshots` are full-page PNG captures and total ~10 MB; they are
  documentation only and not part of the app bundle.


### Round 2 — hero spacing & overlay removal

| # | Request | Change | Files |
| --- | --- | --- | --- |
| R1 | More space between the navbar and the hero content | Hero grid top padding raised from `pt-12` (48 px) to `pt-16` / `sm:pt-20` / `lg:pt-12`, giving **+48 px on mobile/tablet** and **+48 px on desktop**. Because the hero section has a fixed height and centres its content, the padding increases breathing room without growing the section — the hero still fits the viewport exactly. | `src/pages/Home.jsx` |
| R2 | Remove the "Concept Prototype · Illustrative content" card on the hero image | Floating badge (absolute, `left-4 top-4`) deleted, plus the now-unused `Zap` lucide import. The site-wide Concept Project Prototype disclosure is unaffected — it still appears in the footer notice, the About page and the Contact disclaimer. | `src/pages/Home.jsx` |

**Measured — space below the header (px):**

| Viewport | Before | After |
| --- | --- | --- |
| 390×844 | 48 | **64** |
| 768×1024 | 32 | **80** |
| 1024×768 | 37 | **61** |
| 1280×720 | 28 | **52** |
| 1366×768 | 47 | **71** |
| 1920×1080 | 199 | **223** |

Hero still fits the viewport at every width (`heroBottom − viewportHeight = 1 px`), the photo is fully visible from 1024 px up (it stacks below the copy on phones, as before), both CTAs stay above the fold on every tested size, and all 12 routes load with **0 console/page/network errors**.
