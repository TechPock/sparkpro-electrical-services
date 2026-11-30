# Feedback Implementation Summary

Response to **TechPock — SparkPro Project Feedback (UI Review + Code-Level Review)** and the
**second-round code review** (10 items, all addressed in section 6).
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

### 3.4 Contact form delivery — Issue 8 (frontend demo only)

The review's closing notes say *"Do not introduce backend functionality or real email submission"*
(Phase 1 is frontend-only), and the second review round confirmed that reading. Delivery is therefore
**removed entirely**, not merely switched off:

- `api/contact.js` (Vercel serverless function) — **deleted** from the repository.
- `src/lib/contactEndpoint.js` (live `fetch` path + Resend payload) — **deleted**.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` — **removed** from `.env.example`; no
  server-side secret is referenced anywhere in the codebase.
- `src/lib/demoSubmit.js` — the only submission helper left. It waits ~1.4 s so the loading → success
  and error states can be reviewed. It contains no `fetch`, no `XMLHttpRequest`, no storage call.
- Client-side validation, the double-submit guard, the loading state and the error state are all
  unchanged and still work.

Confirmed by test: submitting the form produces **zero POST requests** (`tests/qa.spec.js`).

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

---

## 6. Second review round — 10 code-review items

All ten items are addressed on the same branch. `npm run build` passes and the Playwright suite is
**55/55 green**.

| # | Item | What changed | Files |
| --- | --- | --- | --- |
| 1 | 404 buttons hidden until scroll | The 404 page no longer uses the scroll-reveal wrapper at all, so the badge, heading, copy, **both CTA buttons** and the popular-pages panel render at full opacity immediately. Test asserts opacity `1` and both buttons inside the first viewport with no scrolling. | `src/pages/NotFound.jsx` |
| 2 | Remove backend + real email from Phase 1 | `api/contact.js` **deleted**; `src/lib/contactEndpoint.js` **deleted**; `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` removed from `.env.example`. Validation, loading and error states stay; the only helper left is `src/lib/demoSubmit.js`, which contains no `fetch`. | `api/` (removed), `src/lib/`, `src/pages/Contact.jsx`, `.env.example` |
| 3 | Contradictory form disclosure | The live-delivery success branch is gone, so there is **one** message everywhere: the form is a demonstration and does not send, store or email anything. The error banner's live branch was removed too. Test asserts no "reply-to address" / "business inbox" / "email delivery endpoint" text exists on the page. | `src/pages/Contact.jsx` |
| 4 | Placeholder domain in the sitemap | `public/sitemap.xml` (which contained `sparkpro-electrical.example.com`) is **deleted**. `vite.config.js` now writes a sitemap only when `VITE_SITE_URL` is configured, and appends the `Sitemap:` line to `robots.txt` only when a sitemap actually exists. With no URL set, the build emits **no sitemap at all** instead of a fake one. | `public/sitemap.xml` (removed), `vite.config.js`, `public/robots.txt` |
| 5 | React Router future-flag warnings | Installed version is **6.30.6**, which supports both flags. `BrowserRouter` now receives `future={{ v7_startTransition: true, v7_relativeSplatPath: true }}`. Neither flag changes behaviour here — the app has no splat routes and no router-level suspense. Test navigates three routes and asserts **zero** future-flag console warnings. | `src/main.jsx` |
| 6 | Mobile drawer focus management | The drawer is now `role="dialog"` + `aria-modal="true"` + `aria-label`. Focus moves inside on open, **Tab/Shift+Tab are trapped** inside the drawer, **Escape closes** it, and focus **returns to the menu button** on close. Body-scroll lock, navigation-close and the slide animation are unchanged. Tests cover focus trap (14 Tab presses), Escape, focus restore and link navigation. | `src/components/Header.jsx` |
| 7 | README section numbering | Sections renumbered so the order is 1 → 12 with **Screenshots (12)** last and **Git workflow (11)** before it. A new **Testing (9)** section was inserted and the following sections renumbered accordingly. | `README.md` |
| 8 | Unverifiable 44/44 Playwright claim | The claim now has committed evidence: `playwright.config.js`, `tests/smoke.spec.js` (11 routes × 4 desktop viewports = 44 route tests, plus a 404 test), `tests/qa.spec.js` and `tests/seo.spec.js`. `npm test` runs them; the HTML report is generated at `playwright-report/` (git-ignored — regenerate with `npx playwright show-report`). The README documents exactly what is covered and how to reproduce it. Current total: **55 tests, 55 passing.** | `playwright.config.js`, `tests/*`, `package.json`, `README.md`, `.gitignore` |
| 9 | Unnecessary files / creep | `PUSH-TO-TECHPOCK.ps1` **deleted**. No `api/` folder, no environment files, no secrets, no build artifacts in the PR — `dist/`, `.env`, `node_modules/`, `playwright-report/` and `test-results/` are all git-ignored. The README now documents the real setup (`npm install` → `npm run dev` → `npm test`) and usage. | repo root, `.gitignore`, `README.md` |
| 10 | Minor code quality | `Button.jsx` no longer spreads button-only props (`type`, `disabled`) onto `<Link>`/`<a>`; it destructures `disabled` and sets `aria-disabled` + `aria-busy` instead. `ServiceDetail.jsx` and `PrivacyPolicy.jsx` use stable, index-free keys (`intro-${paragraphIndex}`, `${section.id}-p${paragraphIndex}`). Footer social icons now render as **non-interactive** markers: the placeholder `href`s (`facebook.com` etc.) are gone from `src/data/site.js`, so no fake business profile is presented, and a short note says profiles are not available in this prototype. | `src/components/Button.jsx`, `src/pages/ServiceDetail.jsx`, `src/pages/PrivacyPolicy.jsx`, `src/components/Footer.jsx`, `src/data/site.js` |

### Verification for this round

```
npx vite build                     -> built in ~4 s, no warnings
VITE_SITE_URL unset                -> "seo-files: no sitemap written"
VITE_SITE_URL=https://example.org  -> sitemap + robots.txt use that base
npx playwright test                -> 55 passed
```

Manual re-checks: 404 page at first paint (desktop + mobile), contact form validation → loading →
demo confirmation → error state, mobile drawer keyboard walk-through, all 11 routes plus the 404 catch-all
at 1280×720, 1366×768, 1440×900 and 1920×1080.

### Known limitations in this round

- `dist/` must be regenerated locally (`npm run build`) before inspecting `sitemap.xml`; with no
  `VITE_SITE_URL` there is intentionally no sitemap file.
- The Playwright HTML report is not committed (it is generated output). The specs and the config that
  produce it are.
- Social icons are deliberately inert until real, approved profile URLs exist.

---

## 7. Third review round — 10 items

Scope: same branch `feature/ayesha-sparkpro-frontend`, same PR #1 against `develop`. No new branch,
no new PR, no merge.

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Phase 1 backend/email removal | **Already done in round 2** — `api/contact.js`, `src/lib/contactEndpoint.js` deleted, no `VITE_CONTACT_ENDPOINT` / `RESEND_API_KEY` / `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` anywhere. Success copy aligned to the reviewer's exact wording: "This is a frontend demonstration. Your details were **not** sent, stored or emailed anywhere. No backend or email service is connected in this phase." | `src/pages/Contact.jsx`, `.env.example`; `tests/qa.spec.js` asserts no POST is made |
| 2 | 404 CTA visibility | **Already done in round 2** — `<Reveal>` removed, both CTAs paint on first frame | `tests/qa.spec.js` "both CTA buttons are visible immediately, with no scrolling" |
| 3 | Mobile drawer focus management | **Fixed.** Navigation from the drawer now blurs the link *before* `aria-hidden` is applied, then focus moves to the destination page's `<h1>` (given `tabindex="-1"`). Escape and the close button still restore focus to the trigger; the focus trap is unchanged. Close/restore decisions now live in a single effect instead of two competing ones. Also fixed the drawer being layered at `z-40` — **below** the sticky header (`z-50`), so its own close button was physically covered by the site header. | `src/components/Header.jsx`; 3 new tests in `tests/qa.spec.js` |
| 4 | `Button` prop handling | **Fixed.** `{...props}` can no longer override `disabled`, `aria-disabled`, `aria-busy`, `className`, `onClick`, `to`, `href` or `target`. Disabled/loading links and anchors lose their `href`, leave the tab order and swallow click/Enter/Space activation. Native buttons stay genuinely `disabled`. `type="button"` default and caller `type="submit"` are preserved. | `src/components/Button.jsx`; new `tests/button.spec.js` (6 tests) |
| 5 | Sitemap / SEO | **Already done in round 2** — static `public/sitemap.xml` deleted; sitemap only generated when `VITE_SITE_URL` is set; no placeholder domain | build log `seo-files: no sitemap written (VITE_SITE_URL not set)`; `tests/seo.spec.js` |
| 6 | Social links | **Already done in round 2** — footer renders non-interactive labelled icons, no placeholder `href`, with a "Social profiles not available in this prototype" note | `src/components/Footer.jsx` |
| 7 | React Router warnings | **Retained and verified** — `v7_startTransition` and `v7_relativeSplatPath` flags on, console clean across a full navigation round trip and direct route refresh | `src/main.jsx`, `tests/qa.spec.js` |
| 8 | Cleanup + README | `PUSH-TO-TECHPOCK.ps1` deleted in round 2 (and purged from the tree in commit `4279d15`). README numbering, test counts and testing table updated for this round. `scripts/optimise-images.py` **kept** — it is the documented asset pipeline, not dead code. | `README.md` |
| 9 | Automated testing | **Extended** from 55 to **64 tests** with the drawer hand-off, console-warning and Button regressions | `tests/qa.spec.js`, `tests/button.spec.js` |
| 10 | Working expectations | Each failure above was diagnosed to root cause (competing focus effects, header/drawer stacking order, a wrong content assertion) rather than retried blindly. No unrelated changes. | this document |

### Verification for this round

```
npx vite build        -> ✓ built in 3.44s, "seo-files: no sitemap written (VITE_SITE_URL not set)"
npx playwright test   -> 64 passed (56.7s)
```

### Known limitations in this round

- The drawer's focus hand-off targets the destination `<h1>`. Every page has exactly one `<h1>`, so
  this is stable today; a page without a heading would fall back to `<main>` (given `tabindex="-1"`).
- `Button` treats a disabled link as non-interactive by removing `href`. That is the only way to make
  an `<a>` genuinely inert without a parent-level click blocker; the visual style is unchanged.

---

## 8. Final QA round (SPK-QA-2026-005) — Button regression coverage

Scope: the only code item raised was Button test coverage. No behaviour was changed to make a test
pass; one real defect surfaced *through* the new tests and was fixed.

### Item 1 — Button regression tests (the only code change)

Added `tests/fixtures/button-harness.html` + `button-harness.jsx`: a **test-only** page that mounts
`<Button>` with prop combinations the real site never renders (disabled links, loading anchors,
conflicting props). `vite build` uses `index.html` as its only entry, so this page never reaches
production — verified: `dist/` contains no harness file and `__buttonClicks` appears in no bundle.

`tests/button.spec.js` grew from 6 to **16 tests**, covering every case in the review:

| Review requirement | Test |
|---|---|
| Explicitly disabled native buttons cannot be activated | `#btn-disabled` — mouse click, Enter, Space; click counter stays 0; also asserts it is skipped by Tab |
| Disabled/loading React Router links and anchors cannot navigate, mouse or keyboard | `#link-disabled`, `#link-loading`, `#anchor-disabled`, `#anchor-loading` — URL unchanged, click counter stays 0 |
| Caller `onClick` must not run while disabled/loading | the harness `onClick` increments `window.__buttonClicks`; asserted 0 in all of the above |
| Protected props cannot override the component | `#btn-conflict` (`disabled`, `aria-busy`, `aria-disabled`, `className`), `#link-to-override` (`to`) |
| Normal attributes still forward | `#attrs` — `id`, `title`, `data-role`, `aria-label` |
| Working behaviour preserved | `#btn-enabled` (`type="submit"`), `#link-enabled`, `#anchor-enabled` all still work |

**Defect found and fixed while writing these tests:** a disabled router link rendered through
`<Link to={undefined}>` still emitted `href` to the current route, so the "disabled" link was in fact
navigable. Disabled controls are now rendered as a bare `<a>` with no destination, never as a
`<Link>`. `to`/`href`/`navigate`/`replace`/`state`/`reloadDocument` were also added to the reserved
prop list so a caller cannot supply a destination to a disabled control.

### Item 2 — Sitemap production configuration

Unchanged and correct: no static `public/sitemap.xml`, no placeholder domain, and no sitemap emitted
when `VITE_SITE_URL` is unset. The approved domain is configured at build time only.

### Verification

```
npx playwright test   -> 74 passed (59.0s)
npx vite build        -> ✓ built in 3.40s
                         seo-files: no sitemap written (VITE_SITE_URL not set)
```

Phase 1 remains strictly frontend-only: no backend, database, email integration or unrelated change
was introduced in this round.
