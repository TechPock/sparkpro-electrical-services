# Handover Notes — SparkPro Electrical Services (Phase 1)

**Project:** SparkPro Electrical Services — Concept Project Prototype
**Reference:** TP-CP-2026-003
**Developer:** Ayesha Nadeem (MERN Stack Intern)
**Reviewer:** Mubeen Islam (Project Lead, TechPock)
**Handover date:** 4 November 2026 (frontend build complete, ahead of the 14 November target)
**Branch:** `feature/ayesha-sparkpro-frontend`

---

## 1. What has been completed

### Pages (12 routes total)

| Route | Status |
| --- | --- |
| `/` Home (11 sections) | ✅ Complete |
| `/about` (8 sections) | ✅ Complete |
| `/services` (6 sections) | ✅ Complete |
| `/services/electrical-installation` | ✅ Complete |
| `/services/electrical-repairs` | ✅ Complete |
| `/services/lighting-installation` | ✅ Complete |
| `/services/fuse-board-upgrades` | ✅ Complete |
| `/services/electrical-inspection-testing` | ✅ Complete |
| `/services/emergency-electrical-services` | ✅ Complete |
| `/contact` | ✅ Complete |
| `/privacy-policy` | ✅ Complete |
| Custom 404 (`*`) | ✅ Complete |

### Brand assets
- Original `SparkPro` wordmark + bolt-in-tile icon (light and dark variants, icon-only version).
- `favicon.ico` (16/32/48/64), `icon.svg`, `favicon-32.png`, `apple-touch-icon.png`,
  `icon-192.png`, `icon-512.png`, `site.webmanifest`.
- Colour palette and typography applied through Tailwind design tokens.

### Shared components (17)
Layout, Header, Footer, Logo, Button, PageHero, Breadcrumbs, SectionHeading, ServiceCard,
ServiceGrid, FeatureCard, TestimonialCard, FAQAccordion, CTASection, FormField/CheckboxField,
Reveal, Icon, ScrollToTop.

### Interactions & functionality
- Responsive desktop nav + mobile drawer (scroll lock, `Esc` close, closes on navigation).
- Scroll-reveal animations with `prefers-reduced-motion` support.
- Hover states on cards, buttons, links and nav items.
- FAQ accordions (keyboard accessible).
- Contact form: required-field, email, phone, UK postcode and message-length validation, privacy
  acknowledgement, inline errors, focus management, loading spinner, demo success screen and an
  optional simulated-error toggle.
- Animated SVG service-area map, floating hero badge, aurora background glows, drawn underline.

### SEO essentials
Per-page title/description/OG tags, Open Graph + Twitter cards, semantic headings, alt text,
`robots.txt`, `sitemap.xml`, custom 404, favicons and manifest.

---

## 2. How to run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
npm run preview  # preview the production build
```

Node 18+ required. No environment variables are needed in Phase 1.

---

## 3. Design decisions worth reviewing

1. **Tailwind tokens instead of ad-hoc hex values** — all six palette colours, the type scale and
   shadows live in `tailwind.config.js`, so brand changes happen in one place.
2. **Data-driven services** — the six service pages are generated from `src/data/services.js`;
   adding a seventh service is a single data entry plus a route that already exists.
3. **No animation library** — all motion is CSS plus one small `IntersectionObserver` wrapper,
   which keeps the bundle at ~88 kB gzipped JS.
4. **Locally bundled fonts** — Manrope is served from the package, avoiding third-party font
   requests and layout shift.
5. **Disclosures are visible, not buried** — the concept-prototype statement appears in the footer,
   on the about page, in the contact confirmation and in the emergency-service copy.

---

## 3a. Review feedback round (implemented)

All items from the TechPock UI + code-level review are implemented on the same branch — full detail in
[`FEEDBACK-CHANGES.md`](FEEDBACK-CHANGES.md).

- **UI:** hero fits the first viewport and CTAs are visible without scrolling; trust strip rebuilt as
  segmented cells; CTA-banner and contact buttons equalised with icons on the left; smooth FAQ
  open/close animation; mobile footer "Get in touch" rows aligned; header kept solid so the logo and
  menu icon stay legible over the dark footer.
- **SEO:** canonical and `og:url` per route, base domain from `VITE_SITE_URL`, `robots.txt` and
  `sitemap.xml` generated at build time, 404 marked `noindex`.
- **Images:** 61 AVIF/WebP derivatives, `<picture>` with fallbacks, `srcset`/`sizes`, intrinsic
  dimensions, descriptive alt text on every informative image.
- **Form:** early-return guard against double submission; demo behaviour unchanged.

## 4. Known limitations

- **Frontend only.** No backend, database, API or real email delivery, as agreed for Phase 1.
- **Contact form is a demonstration.** Nothing is transmitted, stored or emailed; the confirmation
  screen says so explicitly.
- **Illustrative content.** Business details, testimonials, team profiles, statistics, business
  hours and the service-area map are placeholders. No certifications, memberships or
  qualifications are claimed anywhere.
- **Imagery.** Photographs are AI-generated placeholder images for prototyping. They should be
  replaced with properly licensed photography before any production use.
- **Form testing tip.** Use the "simulate a failed submission" control on `/contact` to preview the
  error state.
- **Deployment.** `vercel.json` includes the SPA rewrite, but production deployment remains with
  the project lead.

---

## 5. Suggested review checklist

- [ ] Home page sections match the brief (11 required sections).
- [ ] All six service cards navigate to their own page and each page has unique copy.
- [ ] Nav, footer and CTA links all work; no dead buttons.
- [ ] Mobile drawer opens, closes, locks scroll and closes on navigation.
- [ ] Contact form validation (try empty submit, bad email, bad postcode).
- [ ] Loading → success → error states on the contact form.
- [ ] Accordions open/close with mouse and keyboard.
- [ ] Responsive check at 390 px, 768 px, 1024 px and 1440 px.
- [ ] Lighthouse / console check for errors.
- [ ] Metadata and favicon present on every page.

---

## 6. Next steps (Phase 2 — out of scope here)

1. Express + MongoDB enquiry endpoint with server-side validation and spam protection.
2. Email notification + acknowledgement flow.
3. Authenticated admin view for enquiries (if approved).
4. Replace placeholder imagery with licensed photography.
5. Analytics and consent handling.
