# Gravity Academy: Design System

**Concept: "The Gravity of Learning."** Knowledge as something that pulls curiosity into orbit. Orbital paths, a sun-like golden disc, paper airplanes and floating study objects form the visual language. Indigo and yellow come straight from the academy's own posters.

## How this was generated

The baseline came from the **UI UX Pro Max** skill (`search.py "education tuition coaching academy premium playful students parents" --design-system`). Kept from its output:

- **Pattern:** scroll-triggered storytelling, where each section is a chapter with a mini CTA and a final climax CTA. The narrative must stay readable with reduced motion, and animation pauses offscreen.
- **Pre-delivery checklist:** SVG icons (no emoji), pointer cursors, 150–300 ms hovers, 4.5:1 text contrast, visible focus, `prefers-reduced-motion`, responsive checks at 375/768/1024/1440.

Overridden because they conflict with the brand brief:

- **Liquid Glass style:** excessive translucency is explicitly unwanted.
- **Black + gold palette:** the academy's identity is royal indigo + yellow.
- **Cormorant + Montserrat:** too "luxury fashion" for a school. Replaced with a rounded geometric system.

## Colour tokens (`src/app/globals.css → @theme`)

| Token | Hex | Use |
|---|---|---|
| `brand` | `#30318F` | Royal indigo, sampled from the posters. Headings accents, dark sections, links |
| `brand-hover` | `#252675` | Hover state for indigo buttons |
| `navy` | `#151747` | Footer, text on yellow, deepest shadows |
| `sun` | `#FFF000` | Logo yellow on dark backgrounds only (never body text) |
| `gold` | `#FFCB05` | Primary CTA fill, underline, accents |
| `gold-deep` | `#E9B200` | Shading on yellow illustrations |
| `lavender` | `#EEEEFF` | Soft section backgrounds, chips |
| `mist` | `#E2E5FF` | Light indigo panels, large section numerals |
| `cream` | `#FFFBDD` | "Why Gravity" section, warm cards (from poster 6 background) |
| `paper` | `#F8F9FF` | Default page background (off-white) |
| `ink` | `#17182E` | Body text |
| `muted` | `#555A76` | Secondary text (6.6:1 on white) |
| `line` | `#E3E5F2` | Borders and rings |

Distribution: about 55% white/paper, 25% indigo/navy, 10% lavender/cream, 10% yellow.

Rules:
- Yellow buttons always carry **navy** text (≈11:1).
- Never set yellow text on a white background. Yellow is reserved for fills, underlines, and text on indigo/navy.
- No neon or unrelated hues. A muted coral (`#F2876B`) appears only inside illustrations, as a warm accent.

## Typography

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display / headings | Plus Jakarta Sans | 700–800 | `letter-spacing: -0.02em` to `-0.035em`, `text-wrap: balance` |
| Body / UI | DM Sans | 400–600 | 16–20 px, `text-wrap: pretty` |
| Handwritten accents | Caveat | 600 | Short notes only (taglines, labels) |

All three are self-hosted at build time through `next/font`. Hero H1: `clamp(3.4rem, 5.1vw, 4.75rem)` on desktop (≈72–76 px at 1440+), 2.6 rem (≈42 px) on mobile.

## Layout & spacing

- Max content width: **1320 px** (`.container-page`), with 20/32/40 px gutters.
- Section rhythm: `py-20 / 24 / 32` (`.section-y`).
- Radii: cards `1.75rem`, buttons fully rounded, photos `2rem`.
- Shadows: `shadow-soft` at rest, `shadow-lift` on hover or for floating elements. Both are indigo-tinted, never grey.
- Each section has its own composition: an asymmetric bento (programmes), photo + connected list (why), an arch portrait (faculty), an editorial gallery, and a curved-top CTA.

## Logo

`src/components/layout/Logo.tsx` redraws the poster wordmark as SVG: a geometric **G** with an orbiting gold dot, **RAVITY** set beside it, **ACADEMY** beneath, and a curved orbital underline.

- `tone="light"` for white backgrounds, `tone="dark"` for indigo/navy (yellow lettering, as on the posters).
- `withTagline` adds "The Future Begins Here" in Caveat.
- Monogram: `src/app/icon.svg` (favicon) and `public/branding/gravity-monogram.svg`.
- Static exports for print and social use: `public/branding/gravity-logo-light.svg` and `gravity-logo-dark.svg`.

## Motion

| Kind | Duration | Easing |
|---|---|---|
| Micro (hover, press, toggles) | 150–250 ms | `cubic-bezier(.22,1,.36,1)` |
| Section reveals | 600 ms, staggered 60–80 ms | same |
| Page transition | 720 ms desktop / 500 ms mobile | `cubic-bezier(.65,0,.35,1)` for the wipe |

Signature moments:
- **Paper-airplane route transition:** a yellow plane flies an orbital curve with a dotted trail through a curved indigo wipe. The header stays visible above it.
- **Hand-drawn gold underline** under "Confidence."
- **Magnetic primary CTA:** at most 6 px of movement, mouse only.
- **3D card tilt** on fine pointers only.
- **Count-up** for the 15+ years figure. It server-renders the final value, so there is no layout shift.

`prefers-reduced-motion` is honoured globally, through CSS and through `MotionConfig reducedMotion="user"`. Under reduced motion the 3D scene renders a single still frame and route changes are instant.

## 3D art direction

- Matte "clay" materials (`roughness` 0.6–0.85, no metalness except the pencil ferrule), with Neutral tone mapping so the brand colours stay true.
- Lighting: a hemisphere fill, a warm key from the front-left, a cool indigo rim from the back-right, and a warm lamp point light.
- Grounding comes from contact shadows on the desk top and on the floor.
- Every texture is generated in code at runtime (lined paper, printed page, wood grain, globe). Nothing is downloaded.

## Accessibility

- Skip link, landmark regions, one H1 per page, and a logical H2/H3 order.
- Native `<dialog>` for the enquiry form, mobile menu and lightbox. This provides the focus trap, Esc to close, and an inert background.
- Every touch target is at least 44 px, and focus rings are visible (indigo on light surfaces, gold on dark).
- Form errors are linked with `aria-describedby` and flagged with `aria-invalid`. Focus moves to the first invalid field.
- Decorative SVG is `aria-hidden`. The 3D canvas is described by a single `role="img"` label.
