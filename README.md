# SparkPro Electrical Services — Concept Project Prototype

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
```

Requirements: Node.js 18+ and npm 9+.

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
│  ├─ robots.txt
│  └─ sitemap.xml
├─ src/
│  ├─ components/             # Reusable UI components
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
│  │  └─ useDocumentMeta.js   # Per-page title/description/OG tags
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

- Unique `<title>` and meta description per page (`useDocumentMeta`).
- Open Graph + Twitter card metadata in `index.html` and per page.
- Semantic heading hierarchy (single `h1` per page), descriptive image `alt` text.
- `favicon.ico`, `icon.svg`, Apple touch icon, PWA manifest.
- `robots.txt` and `sitemap.xml`.
- Custom 404 page for unknown routes.
- Lazy-loaded imagery below the fold, `fetchPriority="high"` on the hero image.

---

## 8. Known limitations (Phase 1)

- Frontend only: no backend, database, REST API or email delivery.
- The contact form simulates submission; nothing is transmitted or stored.
- All business details, testimonials, team profiles, figures and the service-area map are
  illustrative placeholders created for this prototype.
- Imagery is AI-generated/stock-style placeholder photography for demonstration purposes.
- A future phase would add a real enquiry endpoint, spam protection and analytics.

---

## 9. Deployment notes

`vercel.json` contains an SPA rewrite so client-side routes resolve on refresh. Production
deployment is handled by the project lead (Mubeen Islam) — not by the assigned developer.

---

## 11. Screenshots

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

## 10. Git workflow

```bash
git checkout develop
git pull origin develop
git checkout -b feature/ayesha-sparkpro-frontend
# commit in logical steps, then push and open a PR targeting develop
git push -u origin feature/ayesha-sparkpro-frontend
```

Branch strategy: `main` (production) → `develop` (integration) → `feature/*` (work in progress).
