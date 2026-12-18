# Gravity Academy — website (private demo)

Three-page marketing site for Gravity Academy, a tuition institute in Chandkheda, Ahmedabad:
`/` (home), `/courses` and `/about`. The enquiry form, footer and floating WhatsApp button appear on every page.

> **Status:** private demo, not published. Search indexing is **off** by default (see below).

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript (strict) · Tailwind CSS v4 ·
three.js + @react-three/fiber + @react-three/drei · Motion · lucide-react · sharp · Playwright.

GSAP, Lenis, shadcn/ui, react-bits and Magic UI are **not used**. Native `<dialog>`, CSS and Motion
covered every need, so adding them would only have added weight.

## Run locally

Requires Node.js 20.9+ (tested on Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Playwright end-to-end + unit tests (builds nothing; starts `npm start` on port 3100, so run `npm run build` first) |
| `npm run images` | Re-crops the source photos in `references/` into WebP files under `public/images/` |
| `npm run poster` | Re-captures the 3D hero still (`public/images/branding/hero-poster.webp`) from a running dev server on port 3000 |

First-time Playwright setup: `npx playwright install chromium`.

## Deploy to Vercel

1. Push the project to a Git repository and import it in Vercel (framework preset: Next.js; defaults are fine).
2. Set environment variables (Project → Settings → Environment Variables):

| Variable | Value | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | e.g. `https://www.example.com` | Absolute URLs for metadata, Open Graph, sitemap and JSON-LD. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` | **Only at launch.** Any other value (or unset) keeps `noindex, nofollow` on every page and a `robots.txt` that disallows everything. |

3. Redeploy after changing either variable (they are read at build time).

## Editing content

All business facts live in two files, so nothing has to be changed inside components:

- `src/data/academy.ts` — name, tagline, phone / WhatsApp number, boards, mediums, years of experience,
  branch names and addresses, feature list, batch-availability note, navigation.
- `src/data/courses.ts` — programme categories, the eight programmes, enquiry form options, FAQ.

Deliberately **not** on the site, because they were not supplied and must not be invented: teacher or
founder names, results / ranks / marks, testimonials, ratings, student counts, fees, deadlines, opening
hours, email address, map coordinates, scholarships or free trials. "Get directions" opens a Google Maps
*search* for the branch address. Add any of these only once the academy confirms them.

## Enquiry form

No data is stored or sent to a server. On submit the form validates the fields (name, Indian mobile number,
programme) and opens WhatsApp (`wa.me/919898333728`) with the message prefilled; the parent sends it
themselves. A "Call instead" link is always available.

## 3D scene

The hero and courses scenes are **real-time animated 3D models** built in code from three.js primitives
(`src/components/three/`): two original stylised students (a boy writing, a girl turning pages, with
blinking, breathing, head turns and IK-driven arms), desk props, orbiting rings and a paper airplane. They
are not an illustrated fallback and no external model files are used.

Safeguards: the 3D code loads only when the scene is near the viewport and the browser is idle; a static
poster image shows first; WebGL-less browsers and rendering errors keep the poster; a pause button is
provided; `prefers-reduced-motion` stops the animation; phones and low-core devices get a lighter
quality setting; rendering pauses offscreen.

## Images, assets and licences

| Asset | Source | Notes |
| --- | --- | --- |
| `public/images/faculty/faculty-portrait.webp` | Academy-supplied photo (`references/3.jpg`) | Cropped; viewer/phone UI removed |
| `public/images/academy/classroom-learning.webp` | Academy-supplied photo (`references/1.jpg`) | Cropped |
| `public/images/gallery/students-classroom.webp` | Academy-supplied photo (`references/8.jpg`) | Cropped |
| `public/images/gallery/academy-entrance.webp` | Business listing photo (`references/7.jpg`) | Cropped |
| `public/images/branding/hero-poster.webp` | Rendered from the site's own 3D scene | Original |
| Logo SVGs (`public/branding/`, `src/components/layout/Logo.tsx`), favicon (`src/app/icon.svg`), programme illustrations (`src/components/ui/ProgrammeArt.tsx`) | Drawn for this project | Original; logo redrawn from the academy's existing mark |
| Fonts: Plus Jakarta Sans, DM Sans, Caveat | Google Fonts via `next/font` (self-hosted at build) | SIL Open Font License |
| Icons | lucide-react | ISC licence |
| Libraries | npm dependencies | MIT / ISC / Apache-2.0 |

- Originals are kept untouched in `references/`. All published photos are crops: no full screenshots,
  no hotlinked images, no generated faces.
- `references/4.jpg` (signage) and `references/5.jpg` (features banner) are third-party uploads from a
  Google listing and are **not** published; they were only used as references for wording and branding.
- **Before launch:** confirm written permission from the academy (and, for minors, their parents or
  guardians) to publish photos in which students are identifiable — `students-classroom.webp` and
  `classroom-learning.webp` — and confirm consent from the person in `faculty-portrait.webp`.
- Source photos are only 720 px wide, so they are displayed at moderate sizes. Higher-resolution
  originals from the academy would sharpen the gallery and lightbox.

## Tests

`tests/site.spec.ts` (desktop 1440×900 and Pixel 7 projects) covers: every page renders without console
errors or horizontal overflow, call links, the route transition with back/forward, hash links landing on
their section, course card → filtered course list, filter ↔ URL sync, enquiry modal validation and the
WhatsApp URL, gallery lightbox keyboard navigation, skip link, FAQ accordion, reduced motion, the no-WebGL
fallback and the pause control. `tests/enquiry.spec.ts` unit-tests phone normalisation and the message
builder.

Run with `npm run build && npx playwright test --workers=2` (more workers can time out because the 3D
scenes render in software WebGL during tests).

## Screenshots

`screenshots/` holds review captures from the production build: full desktop pages (1440 px, reduced motion),
390 px mobile scroll-through sheets for each page, the animated desktop hero, and a mid-flight frame of the
page transition. Regenerate with `scripts/shoot.mjs` (usage in the file header).

## Known limitations

- The characters are stylised shapes built from primitives, not sculpted, rigged character models.
- Batch, board and medium availability per branch is not confirmed; the site asks visitors to enquire.
- Branch addresses are text only; exact map pins need coordinates from the academy.
