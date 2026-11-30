# Submission Pack — TechPock (TP-CP-2026-003)

Everything below is taken directly from the project plan (`TechPock_SparkPro_Concept_Project_Plan.pdf`)
so your submission matches exactly what the reviewer expects.

- **Target submission:** Saturday, 14 November 2026 (Day 12)
- **Buffer period:** 16–17 November 2026 (revisions only)
- **Submitted to:** Mubeen Islam — Project Lead & Reviewer
- **Submitted how:** Pull Request on the assigned repo, targeting **`develop`**
  (not email, not a ZIP, not WhatsApp)

---

## 1. What the plan says about submitting (Section 11)

The exact required process:

1. Clone the **assigned repository**.
2. Pull the latest `develop` branch.
3. Create a `feature/*` branch from `develop`.
4. Commit changes regularly with meaningful commit messages.
5. Push the feature branch to GitHub.
6. **Create a pull request targeting `develop`.**
7. Wait for project lead review.
8. Address requested changes.
9. Obtain approval before merging.

**Suggested branch name:** `feature/ayesha-sparkpro-frontend`

**Two hard rules from the plan:**

- ❌ Do **not** merge into `main` yourself.
- ❌ Do **not** deploy to production yourself (Vercel deployment is Mubeen's responsibility).

Day 12 of the timeline describes the submission as:
*"Final QA, documentation, screenshots, handover and pull request submission."*

➡️ So "submission" = **PR opened + README + screenshots + handover document** all present in the repo.

---

## 2. Deliverables checklist (Section 12)

| # | Required deliverable | Status | Where it is |
| --- | --- | --- | --- |
| 1 | Complete responsive website frontend | ✅ | `src/` |
| 2 | All seven page types + six service detail pages | ✅ | 12 routes in `src/pages` |
| 3 | Original logo and favicon | ✅ | `src/components/Logo.jsx`, `public/favicon.ico`, `public/icon.svg` |
| 4 | Reusable React components | ✅ | 18 components in `src/components` |
| 5 | Functional navigation and interactions | ✅ | Header, mobile drawer, accordions, CTAs |
| 6 | Contact form with frontend validation | ✅ | `src/pages/Contact.jsx` |
| 7 | Organised local/static data | ✅ | `src/data/services.js`, `src/data/site.js` |
| 8 | Optimised website assets | ✅ | `public/images/` (JPEG, sized) |
| 9 | Clean, organised source code | ✅ | See project structure in README |
| 10 | GitHub feature branch and pull request | ⬜ | **You must do this — see section 3** |
| 11 | README with setup and execution instructions | ✅ | `README.md` |
| 12 | Desktop and mobile screenshots | ✅ | `docs/screenshots/` (13 images) |
| 13 | Short handover document | ✅ | `HANDOVER.md` |

Only item 10 is outstanding — and it can only be created from your GitHub account.

---

## 3. The submission steps (do these in order)

### Step 1 — Get the assigned repo

Ask Mubeen for the TechPock repo URL if you do not already have it, then:

```powershell
cd "C:\Users\Ayesha Nadeem\Desktop\workspace-01a1a8ab-ed31-7e31-9ab7-84db72aefccd"
git clone <TECHPOCK_REPO_URL> techpock-sparkpro
cd techpock-sparkpro
git checkout develop
git pull origin develop
```

Copy your project files into that clone (**not** `node_modules` or `dist`), then:

```powershell
git checkout -b feature/ayesha-sparkpro-frontend
git add .
git commit -m "feat: add SparkPro electrical services frontend (Phase 1)"
git push -u origin feature/ayesha-sparkpro-frontend
```

> If there is no assigned repo yet, push to your own repo first (`GITHUB-SETUP.md`) and transfer
> ownership later — but confirm with Mubeen before assuming, because the plan says *assigned repo*.

### Step 2 — Open the Pull Request

Base: **`develop`** ← Compare: **`feature/ayesha-sparkpro-frontend`**

Use the PR description in section 4 below (copy-paste).

### Step 3 — Notify the project lead

Send Mubeen a short message (Teams/email/Slack) using the template in section 5.

### Step 4 — Review round

- Respond to every review comment.
- Push fixes to the same branch (the PR updates automatically).
- Do not merge. Wait for approval.

---

## 4. Pull Request title + description (copy-paste)

**Title:**

```
SparkPro Electrical Services — Phase 1 frontend (TP-CP-2026-003)
```

**Description:**

```markdown
## Summary
Complete Phase 1 frontend for the SparkPro Electrical Services concept project prototype
(TP-CP-2026-003), built with React 18 + Vite + Tailwind CSS + React Router + Lucide icons.

## Pages delivered (12 routes)
- `/` Home — hero, trust highlights, services, why choose us, how it works, about preview,
  sample testimonials, service area, final CTA, footer
- `/about` — background, mission & vision, core values, why consider, illustrative team,
  working approach, CTA
- `/services` — six-card grid, process, service standards, FAQs, CTA
- `/services/electrical-installation`
- `/services/electrical-repairs`
- `/services/lighting-installation`
- `/services/fuse-board-upgrades`
- `/services/electrical-inspection-testing`
- `/services/emergency-electrical-services`
- `/contact` — contact info, hours, validated enquiry form, demo states
- `/privacy-policy` — illustrative policy content
- Custom 404

Each service page has unique copy: breadcrumbs, hero, overview, common situations,
benefits, process, its own FAQs and related services.

## Brand assets
Original bolt-in-tile logo (light/dark + icon-only), favicon.ico (16/32/48/64), icon.svg,
apple-touch-icon, PWA manifest, robots.txt, sitemap.xml.
Palette: #10243A / #2563EB / #FACC15 / #FFFFFF / #F3F5F7 / #202A35. Typography: Manrope.

## Functionality
- Responsive desktop nav + mobile drawer (scroll lock, Esc to close, closes on navigation)
- Scroll-reveal animations with prefers-reduced-motion support
- Accessible FAQ accordions (aria-expanded / aria-controls / role=region)
- Contact form validation: required fields, email format, phone digits, UK postcode,
  minimum message length, privacy acknowledgement, focus management
- Loading → demo success → simulated error states (frontend only, no data sent)
- All CTAs, footer links and service cards resolve to real routes

## SEO
Unique title + meta description per page, Open Graph + Twitter cards, semantic headings,
descriptive alt text, custom 404, favicons, robots.txt and sitemap.xml.

## Documentation
- `README.md` — stack, setup, folder structure, routes, behaviour, limitations
- `HANDOVER.md` — completed work, design decisions, known limitations, review checklist
- `docs/screenshots/` — desktop + mobile captures and form states

## Scope note
Phase 1 is frontend only: no Node/Express/MongoDB, no REST API, no email delivery.
All business details, testimonials, team profiles and figures are illustrative.

## Review checklist
- [ ] All 12 routes load without console errors
- [ ] Service cards open their own detail pages
- [ ] Mobile drawer works at 390 px
- [ ] Contact form validation + success/error states
- [ ] Accordions usable with keyboard
- [ ] Responsive at 390 / 768 / 1024 / 1440 px
- [ ] Metadata + favicon on every page
```

---

## 5. Message to send Mubeen Islam (copy-paste)

**Subject:** SparkPro Phase 1 frontend — PR ready for review (TP-CP-2026-003)

```
Hi Mubeen,

The Phase 1 frontend for SparkPro Electrical Services (TP-CP-2026-003) is ready for review.

Pull Request: <paste PR link>
Branch: feature/ayesha-sparkpro-frontend  →  develop

What is included:
- 12 routes: Home, About, Services, 6 service detail pages, Contact, Privacy Policy, 404
- Original logo, favicon set, PWA manifest
- Responsive navigation, scroll animations, accessible FAQ accordions
- Contact form with full frontend validation and demo loading/success/error states
- SEO metadata, robots.txt, sitemap.xml
- README.md, HANDOVER.md and 13 screenshots in docs/screenshots

All business details, testimonials and figures are clearly marked as illustrative.
Phase 1 remains frontend only as per the brief — no backend or email integration.

Happy to action any changes you raise on the PR.
Thanks,
Ayesha
```

---

## 6. Acceptance criteria the reviewer will check (Section 13)

| Review area | Expected standard | How you meet it |
| --- | --- | --- |
| Brand identity | Original logo, favicon, consistent branding | Custom bolt logo + full favicon set + tokens |
| UI/UX | Professional, engaging, easy to navigate | Sectioned layout, clear hierarchy, CTAs |
| Responsiveness | Mobile, tablet, desktop | Tested at 390/768/1024/1440 px |
| Page completion | All required pages and sections | 12 routes, all required sections |
| Functionality | Nav, forms, accordions, CTAs work | Manual QA + screenshots of states |
| React code | Reusable components, state handling | 18 reusable components, local data files |
| Code quality | Clean structure, readable | Feature folders, no dead code |
| SEO | Metadata, headings, alt text | Per-page hooks + semantic markup |
| Performance | Optimised images, few deps | 6 runtime deps, lazy images, local fonts |
| Testing | No major UI/nav/runtime errors | Console clean on all routes |
| GitHub | Correct branch, commits, PR | `feature/ayesha-sparkpro-frontend` → `develop` |
| Documentation | README + handover notes | `README.md` + `HANDOVER.md` |

---

## 7. Final pre-submission check

- [ ] Working inside the **techpock-sparkpro** clone (not your sandbox folder)
- [ ] `npm install` and `npm run build` succeed
- [ ] Branch is `feature/ayesha-sparkpro-frontend`, created **from `develop`**
- [ ] `node_modules` and `dist` are **not** committed
- [ ] PR targets **`develop`**, description filled in
- [ ] README, HANDOVER and `docs/screenshots/` are in the PR
- [ ] Mubeen has been notified with the PR link
- [ ] You have **not** merged or deployed anything yourself
