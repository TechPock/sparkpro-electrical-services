# sparkpro-electrical-services

A modern, responsive electrical services website concept prototype developed by the TechPock team
using React.js, JavaScript, and Tailwind CSS.

---

## SparkPro Electrical Services — Concept Project Prototype

A complete, responsive and interactive **frontend** for a UK (Manchester) electrical services
business, built as a TechPock concept project prototype.

> **Disclosure:** SparkPro Electrical Services is a Concept Project Prototype developed by TechPock
> for portfolio and development purposes. It does not represent an operating business. All contact
> details, testimonials, figures and team profiles shown in the website are illustrative.

- **Project reference:** TP-CP-2026-003
- **Assigned developer:** Ayesha Nadeem (MERN Stack Intern)
- **Project lead & reviewer:** Mubeen Islam
- **Phase:** 1 — Frontend only (no Node/Express/MongoDB, no real email delivery)

---

## 1. Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 18 (JavaScript, ES6+) |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (custom design tokens) |
| Routing | React Router 6 (`react-router-dom`) |
| Icons | `lucide-react` |
| Typography | Manrope (bundled locally via `@fontsource-variable/manrope`) |
| Images | AVIF + WebP derivatives with `srcset`/`sizes` and intrinsic dimensions (`scripts/optimise-images.py`) |
| SEO | Per-route canonical + `og:url`; `robots.txt` / `sitemap.xml` generated from `VITE_SITE_URL` |
| Animation | CSS transitions/keyframes + a small `IntersectionObserver` reveal hook (no animation library) |

---

## 2. Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build
npm run preview

# run the Playwright suite (74 tests) — starts the dev server automatically
npx playwright install chromium   # once, after npm install
npm test
```

Requirements: Node.js 18+ and npm 9+.

### Environment variables

Copy `.env.example` to `.env`. Only one variable is used in Phase 1:

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Optional canonical base domain, used for `<link rel="canonical">`, `og:url`, `robots.txt` and `sitemap.xml`. Left empty, canonicals fall back to the current origin and **no sitemap is generated** — a sitemap needs absolute URLs, and publishing a placeholder domain would be wrong. The approved production domain is supplied by the project lead at deploy time. |

### Contact form

The form is a **frontend demonstration only**. It validates input client-side, shows a loading state,
then a demo confirmation. There is no `fetch`, no API call, no serverless function, no database and no
email service in this repository — `src/lib/demoSubmit.js` only waits ~1.4 s so the success and error
states can be reviewed. Every message on the page says the same thing: nothing is sent, stored or
emailed. A real enquiry endpoint belongs to Phase 2.

### Image pipeline

```bash
pip install pillow pillow-avif-plugin
python3 scripts/optimise-images.py     # regenerates public/images/opt + src/data/imageMeta.js
```

---

## 3. Project structure

```
sparkpro/
├─ public/
│  ├─ images/                 # Optimised illustrative imagery (JPEG)
│  ├─ icon.svg                # Logo icon (SVG favicon)
│  ├─ favicon.ico             # Multi-size favicon (16/32/48/64)
│  ├─ favicon-32.png
│  ├─ apple-touch-icon.png
│  ├─ icon-192.png, icon-512.png
│  ├─ site.webmanifest        # PWA manifest / icons
│  └─ robots.txt              # Static allow-all; sitemap line added at build time
├─ src/
│  ├─ components/             # Reusable UI components
│  │  ├─ ResponsiveImage.jsx  # <picture> AVIF/WebP/JPEG + srcset + dimensions
│  │  ├─ Layout.jsx           # Header + main + Footer shell
│  │  ├─ Header.jsx           # Desktop nav, utility bar, mobile drawer
│  │  ├─ Footer.jsx           # Brand, nav, services, contact, disclosure
│  │  ├─ Logo.jsx             # Wordmark + icon lockup (light/dark)
│  │  ├─ Button.jsx           # Primary / accent / outline / ghost buttons
│  │  ├─ PageHero.jsx         # Shared interior page hero
│  │  ├─ Breadcrumbs.jsx      # Breadcrumb navigation
│  │  ├─ SectionHeading.jsx   # Eyebrow + title + description block
│  │  ├─ ServiceCard.jsx      # Single service card
│  │  ├─ ServiceGrid.jsx      # Responsive service grid
│  │  ├─ FeatureCard.jsx      # Feature/highlight card
│  │  ├─ TestimonialCard.jsx  # Sample testimonial card
│  │  ├─ FAQAccordion.jsx     # Accessible accordion
│  │  ├─ CTASection.jsx       # Reusable quote CTA band
│  │  ├─ FormField.jsx        # Input / select / textarea / checkbox fields
│  │  ├─ Reveal.jsx           # Scroll reveal wrapper
│  │  ├─ Icon.jsx             # Data-driven Lucide icon mapper
│  │  └─ ScrollToTop.jsx      # Route scroll + hash handling
│  ├─ data/
│  │  ├─ services.js          # Local service data (6 services, powers detail pages)
│  │  └─ site.js              # Business info, nav, values, team, testimonials, FAQs
│  ├─ hooks/
│  │  └─ useDocumentMeta.js   # Per-page title/description/canonical/OG/robots
│  ├─ lib/
│  │  ├─ seo.js               # Configurable canonical base + absolute URL helpers
│  │  └─ demoSubmit.js        # Simulated submit — no network, no storage, no email
│  ├─ pages/
│  │  ├─ Home.jsx
│  │  ├─ About.jsx
│  │  ├─ Services.jsx
│  │  ├─ ServiceDetail.jsx    # Dynamic /services/:slug page
│  │  ├─ Contact.jsx          # Form + validation + demo states
│  │  ├─ PrivacyPolicy.jsx
│  │  └─ NotFound.jsx         # Custom 404
│  ├─ App.jsx                 # Route definitions
│  ├─ main.jsx                # App entry + BrowserRouter
│  └─ index.css               # Tailwind layers, design tokens, animations
├─ tests/                     # Playwright specs (smoke, QA regressions, Button, SEO)
│  └─ fixtures/               # test-only Button harness page (never built)
│  ├─ smoke.spec.js           # 11 routes × 4 desktop viewports + 404
│  ├─ qa.spec.js              # 404 CTAs, demo form, router flags, mobile drawer a11y
│  └─ seo.spec.js             # Unique titles/descriptions, no placeholder domain
├─ playwright.config.js       # Starts the dev server automatically, HTML report
├─ seo/routes.json            # Sitemap route source
├─ scripts/optimise-images.py # WebP/AVIF derivative pipeline
├─ .env.example               # Documents VITE_SITE_URL
├─ index.html                 # Base metadata + Open Graph + icons
├─ tailwind.config.js         # Brand palette, type scale, keyframes
├─ vite.config.js
├─ vercel.json                # SPA rewrites for deployment (handled by project lead)
└─ README.md
```

---

## 4. Pages implemented

| Route | Description |
| --- | --- |
| `/` | Hero, trust highlights, services, why choose us, how it works, about preview, testimonials, service area, final CTA |
| `/about` | Page hero, background, mission & vision, core values, why consider, illustrative team, working approach, CTA |
| `/services` | Page hero, six-card grid, process, service standards, FAQs, CTA |
| `/services/electrical-installation` | Service detail page |
| `/services/electrical-repairs` | Service detail page |
| `/services/lighting-installation` | Service detail page |
| `/services/fuse-board-upgrades` | Service detail page |
| `/services/electrical-inspection-testing` | Service detail page |
| `/services/emergency-electrical-services` | Service detail page |
| `/contact` | Contact info, hours, validated enquiry form, demo states, FAQs |
| `/privacy-policy` | Illustrative privacy content with anchored sections |
| `*` | Custom 404 page |

Every service detail page contains: breadcrumbs, service hero, overview, common situations,
key benefits, process, service-specific FAQs and related services — with unique copy per service.

---

## 5. Functional behaviour

- **Responsive mobile navigation** — slide-in drawer, body scroll lock, `Esc` to close, closes on route change.
- **Working internal navigation** — all nav, footer, card and CTA links resolve to real routes.
- **Dynamic service pages** — rendered from `src/data/services.js` via `/services/:slug`.
- **FAQ accordions** — keyboard accessible (`aria-expanded`, `aria-controls`, `role="region"`).
- **Contact form validation** — required fields, email format, phone digits, UK postcode pattern,
  minimum message length, privacy acknowledgement. Errors appear on blur and on submit, focus moves
  to the first invalid field.
- **Loading / success / error states** — simulated 1.6 s submission with a spinner, a demo
  confirmation screen and an optional "simulate a failed submission" prototype control.
- **No data is sent or stored** — Phase 1 is frontend only.
- **Animations** — scroll reveals, hover lifts, image zooms, nav underline, aurora glows, floating
  badges, an animated SVG map, and a drawn hero underline. All motion respects
  `prefers-reduced-motion`.

---

## 6. Brand & design system

| Token | Value | Usage |
| --- | --- | --- |
| Deep Navy | `#10243A` | Primary brand colour, dark sections |
| Electric Blue | `#2563EB` | Buttons, links, highlights |
| Warm Yellow | `#FACC15` | Accent, focus moments, badges |
| White | `#FFFFFF` | Main backgrounds |
| Light Grey | `#F3F5F7` | Alternate sections |
| Charcoal | `#202A35` | Body text |

- **Typography:** Manrope (variable) — headings 600–800, body 400–500, consistent 1.6 line height.
- **Radii & spacing:** 12–32 px radii, 8 px spacing rhythm, max content width 1200 px.
- **Logo:** original bolt-in-a-tile wordmark (`src/components/Logo.jsx` + `public/icon.svg`), with a
  light and dark variant and an icon-only version for compact spaces.

---

## 7. SEO & website essentials

- Unique `<title>`, meta description, **canonical URL** and **`og:url`** per route (`useDocumentMeta`).
- Canonical base domain configurable via `VITE_SITE_URL` — no production domain is hardcoded.
- Open Graph + Twitter card metadata in `index.html` and per page (absolute image URLs).
- Semantic heading hierarchy (single `h1` per page), descriptive image `alt` text.
- `favicon.ico`, `icon.svg`, Apple touch icon, PWA manifest.
- `robots.txt` and `sitemap.xml` generated at build time from `seo/routes.json` + `VITE_SITE_URL`.
- Custom 404 page, marked `noindex, follow`.
- Responsive AVIF/WebP imagery with `srcset`/`sizes` and intrinsic dimensions (no layout shift);
  hero image eager + high priority, everything below the fold lazy.

---

## 8. Known limitations (Phase 1)

- Frontend only: no backend, database, REST API, serverless function or email delivery.
- The contact form simulates submission; nothing is transmitted or stored. Real enquiry delivery
  belongs to Phase 2.
- All business details, testimonials, team profiles, figures and the service-area map are
  illustrative placeholders created for this prototype.
- Imagery is AI-generated/stock-style placeholder photography for demonstration purposes.
- `VITE_SITE_URL` is empty until the approved domain is provided. Canonicals then fall back to the
  current origin and no `sitemap.xml` is generated, so no placeholder domain is ever published.
- Social icons in the footer are decorative — there are no real profiles, so no links are rendered.
- A future phase would add a real enquiry endpoint, spam protection and analytics.

See [`FEEDBACK-CHANGES.md`](FEEDBACK-CHANGES.md) for the review-response changelog.

---

## 9. Testing

The suite lives in `tests/` and is run with Playwright. It is committed, reproducible and starts the
dev server itself — no separate terminal needed.

```bash
npx playwright install chromium   # once
npm test                          # list + HTML report
npx playwright show-report        # open the HTML report
```

| Spec | Covers |
| --- | --- |
| `tests/smoke.spec.js` | 11 indexable routes × 4 desktop viewports (1280×720, 1366×768, 1440×900, 1920×1080) = 44 tests, plus a 404 catch-all test |
| `tests/qa.spec.js` | 404 CTA visibility without scrolling, demo form makes no POST and shows one consistent message, no React Router future-flag warnings, mobile drawer is a focus-trapping `role="dialog"` that closes on Escape and restores focus, drawer navigation hands focus to the destination `<h1>` with no Chrome `aria-hidden` warning, hero overlay removed, hero CTAs above the fold |
| `tests/button.spec.js` | 16 tests. In the shipped pages: caller `type` preserved, component classes never replaced, enabled links keep their `href`, loading submit is `disabled` + `aria-busy` and cannot be re-enabled. In isolation (via `tests/fixtures/button-harness.html`): disabled and loading native buttons ignore mouse and keyboard and stay out of the tab order; disabled/loading React Router links and plain anchors cannot navigate by mouse or keyboard and never run a caller `onClick`; protected props (`disabled`, `aria-busy`, `className`, `href`, `to`, `navigate`, …) cannot override the component; `id`, `title`, `data-*` and `aria-label` still forward |
| `tests/seo.spec.js` | Unique title + description per route, no placeholder domain in the markup |

Totals for the current branch: **74 tests, 74 passing.**

Test output is git-ignored (`playwright-report/`, `test-results/`). Run the commands above to
regenerate it — nothing is committed that needs to be kept in sync with the code.

---

## 10. Deployment notes

`vercel.json` contains an SPA rewrite so client-side routes resolve on refresh. Production
deployment is handled by the project lead (Mubeen Islam) — not by the assigned developer.

---

## 11. Git workflow

```bash
git checkout develop
git pull origin develop
git checkout -b feature/ayesha-sparkpro-frontend
# commit in logical steps, then push and open a PR targeting develop
git push -u origin feature/ayesha-sparkpro-frontend
```

Branch strategy: `main` (production) → `develop` (integration) → `feature/*` (work in progress).

---

## 12. Screenshots

Preview captures live in [`docs/screenshots`](docs/screenshots):

| File | Screen |
| --- | --- |
| `desktop-home.png` | Home page, full length |
| `desktop-about.png` | About page |
| `desktop-services.png` | Services overview |
| `desktop-service-detail.png` | Fuse board upgrades detail page |
| `desktop-contact.png` | Contact page with enquiry form |
| `desktop-privacy-policy.png` | Privacy policy |
| `desktop-404.png` | Custom 404 |
| `mobile-home.png` | Home page at 390 px |
| `mobile-about.png` | About page at 390 px |
| `mobile-services.png` | Services at 390 px |
| `mobile-contact.png` | Contact at 390 px |
| `state-form-validation.png` | Form validation state |
| `state-form-success.png` | Demo confirmation state |

---
