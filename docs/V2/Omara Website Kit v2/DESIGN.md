# Design spec v2: Omara brand identity website

Version **v2.0** · 12 Dec 2026 · TCU
Source of truth: **OMARA Brand Guidelines** (13-page PDF from Omara). Where this spec and the guidelines disagree, the guidelines win.
Replaces v1 (kept in `archive/DESIGN_v1.md`). Phases 1–2 were built on v1; §13 is the migration checklist.

---

## 0. What changed from v1

| Area              | v1 (proposed)               | v2 (from the guidelines)                                                                                                                          |
| ----------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary colour    | Deep teal #0F3D3E           | **Teal #1B6163**                                                                                                                                  |
| Accent            | Antique gold #B8955A        | **Gold gradient #F8E203 → #DE981C** (yellow to amber)                                                                                             |
| Heading colour    | Charcoal / teal             | **Maroon #8E2623** on light backgrounds                                                                                                           |
| Text              | Charcoal #1E1E1C            | **Ink #252422**                                                                                                                                   |
| Background        | Ivory #F6F1E7 / linen       | **White #FFFFFF**, plus warm off-white and sand for depth (derived, see §3.2)                                                                     |
| Display font      | Cormorant Garamond 500      | **Playfair Display Italic**                                                                                                                       |
| UI/body font      | Manrope                     | **Lato** (Regular / Medium / Extrabold / Black)                                                                                                   |
| Corners           | 2 px, crisp                 | **Rounded**: 16 px cards, 40 px feature panels, pill buttons                                                                                      |
| Signature details | Gold hairlines, thread line | **Gold gradient underline** under titles, **teal + yellow double stripe** dividers, **teal duotone** photo overlays, **gold semicircle** backdrop |
| Logo              | Not available               | Primary, secondary, logomark and wordmark versions defined (§2)                                                                                   |
| Audience          | Ages 30–50                  | **Ages 25–45**, newly married couples, urban families; professionals as a secondary audience (§1)                                                 |

---

## 1. Brand foundation (from the guidelines)

- **Positioning line:** Premium Interior Décor Brand
- **About:** OMARA is a premium interior décor brand for modern homes that seek elegance, comfort and timeless aesthetics. It covers luxurious curtains, sophisticated bedsets, refined carpets and home styling essentials, and combines premium fabrics, thoughtful craftsmanship and contemporary design.
- **Vision:** To become a trusted premium home décor brand that inspires people to create warm, elegant, and aesthetically timeless living spaces.
- **Mission:** To deliver premium-quality home décor that combines comfort, luxury and modern design, while making sophisticated interiors accessible for every home.
- **We strive to:** create products with exceptional fabric quality and craftsmanship · bring elegance and functionality together · offer timeless designs that enhance modern lifestyles · build long-lasting trust through quality and customer experience.
- **Values:** Elegance · Comfort · Quality Craftsmanship · Timeless Design · Modern Luxury ("affordable luxury designed for contemporary homes and lifestyles").
- **Tone:** Elegant · Modern · Premium · Warm · Trustworthy.
- **Do:** use refined, minimal language · focus on comfort, luxury and aesthetics · speak emotionally about home spaces · keep a premium, calm tone.
- **Don't:** use loud or aggressive sales language · overcomplicate messaging · use slang-heavy language · sound cheap or overly promotional.
- **Primary audience:** homeowners aged 25–45 · newly married couples · modern urban families · interior décor enthusiasts · premium lifestyle consumers.
- **Secondary audience:** interior designers and stylists · boutique hotels and luxury stays · real estate staging professionals · home décor resellers.
- **They appreciate:** elegant, aesthetic interiors · premium quality · minimal yet luxurious styling · comfortable, functional spaces. "They value décor that reflects personality, warmth, and refined taste."

**What this means for the site:** Hinglish accent lines stay rare. One per page at most, and only where it adds warmth (the guidelines ban slang-heavy language). The "Modern Luxury / accessible" idea gives permission to say "premium, within reach" without discount talk.

---

## 2. Logo on the web

The guidelines define four versions:

| Version            | Look                                                                                                                                             | Use on the site                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Primary logo**   | Gold-gradient logomark (hexagon with a play-triangle inside a ring, maroon ring with two dots) stacked above the wordmark: gold "Ō", teal "MĀRA" | Footer (light variant), About/Story header, OG images, the loading screen on white                         |
| **Secondary logo** | Same lockup on maroon: gold mark, white ring, gold "Ō", white "MĀRA"                                                                             | Maroon sections (sparingly), print-style share cards                                                       |
| **Logomark**       | Mark alone (ink hexagon/play on gold, or gold on dark)                                                                                           | Favicon, app icon, page-transition veil, loader, watermark on Studio share images                          |
| **Wordmark**       | "ŌMĀRA" alone, white on teal (and teal on light)                                                                                                 | **Header** (the stacked primary is too tall for a 64–72 px header), mobile menu, WhatsApp share text image |

**Rules**

- Keep the macron bars over the Ō and Ā. They are part of the name's mark. In running text write "OMARA" (as the guidelines do) or "Omara".
- Clear space on every side = the height of the wordmark's "O".
- Minimum sizes: wordmark 96 px wide on mobile and 120 px on desktop; logomark 24 px (favicon set 16/32/180/512 from the vector).
- Never recolour outside the four versions, stretch, add shadows or outlines, rotate, or put the primary logo straight on a busy photo. Use the teal duotone overlay (§6) or a solid panel first.
- Files: use **SVG** only. The PDF gives raster previews. The vector files (and a horizontal lockup, if one exists) are still needed; see OQ-02b.

---

## 3. Colour

### 3.1 Brand colours (from the guidelines)

| Token            | Hex       | Name        | Role on the site                                                                |
| ---------------- | --------- | ----------- | ------------------------------------------------------------------------------- |
| `--omara-yellow` | `#F8E203` | Gold yellow | Gradient start; text **only on teal, maroon or ink**                            |
| `--omara-amber`  | `#DE981C` | Gold amber  | Gradient end; decorative only (rules, icons ≥ 24 px, shapes)                    |
| `--omara-teal`   | `#1B6163` | Teal        | Primary: buttons, dark sections, links, header on scroll, footer                |
| `--omara-maroon` | `#8E2623` | Maroon      | Headings on light, card borders, secondary emphasis, the secondary-logo section |
| `--omara-ink`    | `#252422` | Ink         | Body text, icons on light                                                       |
| `--omara-white`  | `#FFFFFF` | White       | Main page background, text on teal/maroon                                       |

**Gold gradient:** `--omara-gold: linear-gradient(90deg, #F8E203 0%, #DE981C 100%)`. It sits under every section title (the guidelines' signature underline), on the logo, the stripe divider, selected states and the Protect warranty seal.

### 3.2 Derived UI tints (not brand colours, only for states and depth)

| Token               | Hex                   | Use                                                               |
| ------------------- | --------------------- | ----------------------------------------------------------------- |
| `--omara-teal-700`  | `#154D4F`             | Button hover/pressed, deeper teal panels                          |
| `--omara-teal-50`   | `#E8F0F0`             | Selected chips, info backgrounds                                  |
| `--omara-maroon-50` | `#F6ECEB`             | Error/notice backgrounds                                          |
| `--omara-offwhite`  | `#F7F5F0`             | Card fill (matches the guideline value cards), alternate sections |
| `--omara-sand`      | `#EFE9DF`             | Warm section background behind imagery, skeleton loaders          |
| `--omara-stone`     | `#6E6A63`             | Secondary text, meta (5.2:1 on white)                             |
| `--omara-line`      | `rgba(37,36,34,0.14)` | Hairlines and dividers                                            |

### 3.3 Proportion

About 55% white/off-white/sand, 25% teal, 10% maroon (headings and borders), 10% gold (lines, marks, highlights). Imagery supplies the warm neutrals (beige, taupe, cream).

### 3.4 Contrast (checked, WCAG 2.1)

| Pair             | Ratio | Verdict                                         |
| ---------------- | ----- | ----------------------------------------------- |
| Ink on white     | 15.5  | All text                                        |
| Maroon on white  | 8.6   | All text, the heading colour                    |
| Teal on white    | 7.2   | All text, links, buttons                        |
| White on teal    | 7.2   | All text                                        |
| White on maroon  | 8.6   | All text                                        |
| Yellow on teal   | 5.4   | All text, the highlight colour on teal          |
| Yellow on maroon | 6.5   | All text                                        |
| Yellow on ink    | 11.7  | All text                                        |
| Teal on sand     | 5.9   | All text                                        |
| Amber on teal    | 2.9   | **Decorative only** (fails even for large text) |
| Amber on white   | 2.4   | **Decorative only**                             |
| Yellow on white  | 1.3   | **Never as text or as a meaningful icon**       |

So: **gold is never text on light backgrounds.** Headings on light are maroon. On teal, use solid yellow for highlight words. Gradient text (yellow→amber) is allowed only for display headings ≥ 40 px on teal, with the gradient stopping at 70% amber, so most of the glyphs stay in the passing range. When in doubt, use solid yellow.

---

## 4. Typography

| Use                           | Font             | Weight / style  | Size mobile → desktop     | Notes                                                          |
| ----------------------------- | ---------------- | --------------- | ------------------------- | -------------------------------------------------------------- |
| Display / H1                  | Playfair Display | 500 _italic_    | 44 → 84 px, lh 1.05       | Maroon on light; white (+ yellow highlight word) on teal       |
| H2 (section titles)           | Playfair Display | 500 _italic_    | 34 → 56 px, lh 1.1        | Always followed by the gold underline                          |
| H3 / card titles              | Playfair Display | 500 _italic_    | 24 → 32 px                | Teal on off-white cards (as on the guideline value cards)      |
| Lead / intro                  | Lato             | 400             | 18 → 22 px, lh 1.6        |                                                                |
| Body                          | Lato             | 400             | 16 → 18 px, lh 1.65       | Ink                                                            |
| Strong / sub-heads            | Lato             | 800 (Extrabold) | 18 → 22 px                | e.g. "Primary audience", "OMARA customers appreciate:" in teal |
| Eyebrow / labels              | Lato             | 800, uppercase  | 12 → 13 px, tracking +12% | Teal or stone                                                  |
| Buttons                       | Lato             | 800             | 14 → 15 px, tracking +4%  | Sentence case                                                  |
| Meta / small                  | Lato             | 500 (Medium)    | 13 → 14 px                | Stone                                                          |
| Big numbers (warranty, stats) | Lato             | 900 (Black)     | 48 → 72 px                | Yellow on teal                                                 |

**Font loading (important):** Google Fonts' Lato has only 100/300/400/700/900, with no **Medium (500)** or **Extrabold (800)**, which the guidelines call for. Self-host **Lato 2.0** (Open Font License, from the official Lato site) with `next/font/local` for 400, 500, 800 and 900. Load Playfair Display from `next/font/google`: italic 500 and 600 only, plus roman 500 as a fallback for long Hindi/Devanagari-adjacent text if a language toggle comes later. Use `display: swap`, and subset to Latin + Latin-ext.

Never set Playfair upright for headings (the guidelines use italic everywhere), and never use ALL CAPS Playfair. Lato carries every caps label.

---

## 5. Shape, layout and signature devices

**Grid and spacing:** unchanged from v1: 12 columns, max width 1320 px, side padding 20/40/64 px, a spacing scale of 4…160, and sections spaced 96 px (mobile) / 160 px (desktop).

**Corners**

| Element                                           | Radius                                                               |
| ------------------------------------------------- | -------------------------------------------------------------------- |
| Cards (value, product, review, project)           | 16 px                                                                |
| Feature panels (the big teal "About" panel style) | 40 px on the top corners, 0 at the bottom where an image overlaps it |
| Images inside cards                               | 12 px                                                                |
| Buttons, chips, inputs                            | Pill (999 px) for buttons and chips; 12 px for inputs                |
| Drawers / bottom sheets                           | 24 px on the leading corners                                         |

**Borders:** value-style cards use a 1.5 px maroon border on off-white (as in the guidelines). Neutral cards use a 1 px `--omara-line` border on white. Use no shadows except one soft shadow for floating UI (drawer, FAB): `0 12px 32px rgba(37,36,34,.14)`.

**Signature devices (all from the guidelines):**

1. **Gold underline:** a 3 px gradient line under every H2, the width of the title (max 280 px on mobile). It is centred under centred titles and left-aligned under left titles. It draws left→right on reveal.
2. **Double stripe divider:** a vertical teal band (16 px) next to a yellow band (8 px) between a text column and an image column on split layouts (Story, Protect, project pages). On mobile it turns horizontal (8 px + 4 px) between the stacked image and the text.
3. **Teal duotone overlay:** hero and closing images get a teal multiply overlay (`#1B6163` at 80–85% with `mix-blend-mode: multiply`) with white type on top, as on the guidelines' cover and closing slides.
4. **Gold semicircle:** an amber (#DE981C) half-disc behind product or room cut-outs (used for the category tiles and the Studio teaser).
5. **Teal feature panel:** a large rounded teal panel with the title in yellow Playfair italic + gold underline, and an image breaking out of the bottom edge (the "About the brand" layout).

---

## 6. Imagery

- **Palette in photos:** warm neutrals (cream, beige, taupe, mushroom, soft white) with brass and wood accents. These match the guidelines' moodboard and let the teal and maroon UI stand out.
- **Textures:** bouclé, linen, velvet, knitted throws, sheer voile; soft daylight from tall windows; layered bedding.
- **Treatments:** teal duotone for heroes, section breaks and the closing CTA; otherwise natural colour with a warm-neutral grade. Still **no heavy yellow grade** on photos (D-10); the yellow lives in the UI, not the photo.
- **Real over generated:** the guideline images are moodboard references. On the live site, use Omara's own showroom and customer photography first. AI or stock is allowed only for Studio base scenes and abstract textures (unchanged rule).

---

## 7. Motion

Unchanged from v1 except as noted:

- Section reveal: fade + 24 px rise, 600 ms, `cubic-bezier(0.22,1,0.36,1)`, 80 ms stagger.
- **Drape reveal** on hero and panel images (clip-path from the centre outwards), 900 ms.
- **New:** the gold underline draws left→right, 700 ms, 150 ms after its heading appears.
- **New:** the double stripe slides in from the top (the yellow band follows the teal by 120 ms) on split sections.
- Duotone heroes: the overlay fades from 95% to 82% over 1.2 s on load.
- Swatch swap 180 ms cross-fade; card hover image scale 1.03; page veil uses the **logomark** on teal (was the "O" monogram).
- Everything collapses to opacity-only or instant under `prefers-reduced-motion`.

---

## 8. Components (v2)

| Component                | v2 spec                                                                                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Header**               | Over a duotone hero: transparent, white wordmark, white nav, yellow-outline "Book a visit" pill. After 80 px of scroll: white background, **teal wordmark** (or the primary horizontal lockup when supplied), ink nav, teal "Book a visit" pill, 1 px line at the bottom |
| **Mobile menu**          | Full-screen teal; links in Playfair italic 36 px white; the active link has a gold underline; WhatsApp + Call pills in yellow-on-teal at the bottom                                                                                                                      |
| **Primary button**       | Teal fill, white Lato 800, pill, 48 px tall; hover teal-700                                                                                                                                                                                                              |
| **Secondary button**     | 1.5 px teal outline, teal text; on teal: 1.5 px yellow outline, yellow text                                                                                                                                                                                              |
| **Accent button (rare)** | Gold gradient fill with **ink** text (11.7:1 on yellow); only for the main CTA on teal panels (e.g. "Book Omara Protect")                                                                                                                                                |
| **Text link**            | Teal, with a gold-gradient underline that grows on hover                                                                                                                                                                                                                 |
| **Section title**        | Playfair italic H2 in maroon (on light) or white/yellow (on teal) + the gold underline                                                                                                                                                                                   |
| **Value / feature card** | Off-white fill, 1.5 px maroon border, 16 px radius, title in teal Playfair italic, body in ink Lato                                                                                                                                                                      |
| **Product card**         | White, 16 px radius, 4:5 image with 12 px radius, name Lato 800 ink, meta Lato 500 stone, heart icon (teal; filled teal when saved)                                                                                                                                      |
| **Chips / filters**      | Pill, 1 px line border; selected = teal fill + white text; count badge in yellow on teal                                                                                                                                                                                 |
| **Shortlist drawer**     | White, 24 px radius on the leading corners, a teal header bar with the wordmark, a gradient divider, "Send on WhatsApp" as the primary button                                                                                                                            |
| **Before/after slider**  | Handle: a teal circle with a 2 px yellow ring; labels "Without Protect" / "With OMARA Protect" in Lato 800 caps                                                                                                                                                          |
| **Review card**          | Off-white, gold stars (decorative; the rating is also written as text), quote in Playfair italic, name + area in Lato 500                                                                                                                                                |
| **Booking wizard**       | Progress = gold-gradient segments on a sand track; one question per screen on mobile; inputs 12 px radius, focus ring 2 px teal + 2 px white offset                                                                                                                      |
| **WhatsApp FAB**         | 56 px teal circle, white glyph, a thin yellow ring on hover                                                                                                                                                                                                              |
| **Footer**               | Teal; the primary logo in its light version (or the wordmark in white), Lato text in white/teal-50, yellow headings in Lato 800 caps, a gold double rule at the top, "Built by The Creative Unit" in small type                                                          |
| **Focus ring**           | 2 px teal + 2 px white offset on light; 2 px yellow on teal/maroon                                                                                                                                                                                                       |

---

## 9. Page designs: v2 deltas

**Home** (built, re-skin)

1. Hero: duotone teal photo, H1 in white Playfair italic with one yellow highlight word ("Designed for homes with _taste_."), eyebrow "PREMIUM INTERIOR DÉCOR", buttons: accent "Book a home visit" + white-outline "Explore collections".
2. Shop by room: rounded 16 px tall cards; names in Playfair italic.
3. Studio teaser: a room cut-out on a gold semicircle, swatches below.
4. Range: 6 tiles, each a product cut-out on a sand card with an amber semicircle.
5. Protect band: a teal feature panel (40 px corners), yellow title, stain loop breaking out of the bottom edge.
6. Brand story band: a split layout with the double stripe; **vision line** from the guidelines as the lead.
7. Values strip (new): 5 value cards (Elegance, Comfort, Quality Craftsmanship, Timeless Design, Modern Luxury) in a horizontal scroll on mobile, a 5-column row on desktop.
8. Real homes + reviews; 9. Instagram strip; 10. Visit band; then a duotone closing CTA ("Your home, finished beautifully.").

**Story** (built, update content): the vision and mission blocks use the guidelines' text; "We strive to" is a 4-row list with hairline separators (as in the guidelines); the values use the maroon-bordered cards; the timeline gets the double stripe.

**Collections + category pages** (built, re-skin): white page, maroon Playfair titles with the underline, chips per §8, buying-guide accordions with teal plus/minus icons.

**Services / Visit / FAQ / Privacy / Terms** (built, re-skin only).

**Trade → "For professionals"** (spec change): the page now speaks to all four secondary audiences: interior designers & stylists, boutique hotels & luxury stays, real estate staging, home décor resellers. It has a tab or segmented control per group, each with its own 3 benefits, and one shared enquiry form with a "You are…" field. (PRD R36 is updated to match.)

**Room Studio** (Phase 3, apply v2): canvas on white, panel in off-white with 16 px radius; layer tabs in Lato 800 caps; swatch chips selected with a 2 px gold-gradient ring; light toggle as a teal segmented control; share image = room + swatches on white with the **primary logo**, a gold underline, and "Created in OMARA Room Studio".

**Omara Protect** (Phase 3, apply v2): duotone hero; the stain demo sits inside a teal feature panel; steps as maroon-bordered cards; the **warranty seal** = a gold-gradient ring + a Lato 900 number in ink on yellow, still shown **only** when `PROTECT_WARRANTY_YEARS` is set.

---

## 10. Copy rules (from the guidelines' communication style)

- Refined, minimal sentences; lead with comfort, luxury and aesthetics; speak emotionally about rooms and the feeling of home.
- No loud CTAs ("Hurry!", "Best price!"), no exclamation marks in headings, no slang, no promo stickers or "SALE" badges on brand pages.
- Hinglish: at most one accent line per page, never slangy (e.g. "Ghar wahi, ehsaas naya." is fine; "Ekdum mast deal" is not).
- Write the brand name as **OMARA** in headings and body (as in the guidelines). The macron mark lives only in the logo.

---

## 11. Accessibility

- Contrast per §3.4; automated checks (axe in Playwright) on every page.
- Gold is never the only signal: selected states also change the fill, the border or an icon.
- Focus rings per §8; tap targets ≥ 44 px; labels always visible; video loops have pause controls; the Studio and stain demo keep their keyboard and reduced-motion versions.

---

## 12. Tokens and code

### CSS variables (`app/tokens.css`)

```css
:root {
  --omara-yellow: #f8e203;
  --omara-amber: #de981c;
  --omara-teal: #1b6163;
  --omara-maroon: #8e2623;
  --omara-ink: #252422;
  --omara-white: #ffffff;
  --omara-teal-700: #154d4f;
  --omara-teal-50: #e8f0f0;
  --omara-maroon-50: #f6eceb;
  --omara-offwhite: #f7f5f0;
  --omara-sand: #efe9df;
  --omara-stone: #6e6a63;
  --omara-line: rgba(37, 36, 34, 0.14);
  --omara-gold: linear-gradient(90deg, #f8e203 0%, #de981c 100%);
  --omara-duotone: rgba(27, 97, 99, 0.82);
}
```

### Tailwind v4 theme

```css
@theme {
  --color-yellow: #f8e203;
  --color-amber: #de981c;
  --color-teal: #1b6163;
  --color-teal-700: #154d4f;
  --color-teal-50: #e8f0f0;
  --color-maroon: #8e2623;
  --color-maroon-50: #f6eceb;
  --color-ink: #252422;
  --color-offwhite: #f7f5f0;
  --color-sand: #efe9df;
  --color-stone: #6e6a63;
  --font-display: "Playfair Display", Georgia, serif;
  --font-sans: "Lato", system-ui, sans-serif;
  --radius-card: 16px;
  --radius-panel: 40px;
  --radius-media: 12px;
  --radius-input: 12px;
  --ease-omara: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### Fonts (`app/fonts.ts`)

```ts
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";

export const lato = localFont({
  src: [
    {
      path: "../public/fonts/Lato-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/Lato-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
  variable: "--font-display",
  display: "swap",
});
```

### Utility classes to add

`.title-underline` (gold underline + draw animation) · `.stripe-divider` (teal+yellow double band, vertical/horizontal) · `.duotone` (teal multiply overlay wrapper) · `.semicircle-amber` (backdrop shape) · `.panel-feature` (teal panel with 40 px top corners).

---

## 13. Migration checklist (Phase 1–2 code → v2)

Do these in order, on branch `design-v2`, before Phase 3 starts.

1. **Tokens:** replace v1 colour tokens in `tokens.css` and `@theme` with §12. Map the old names and then delete them:
   `teal-900 → teal` · `teal-700 → teal-700` · `teal-100 → teal-50` · `gold-500 → amber (decorative) / yellow (on dark)` · `gold-300 → yellow` · `ivory → white or offwhite` · `linen → sand` · `charcoal → ink` · `stone → stone (#6E6A63)` · `error → maroon`.
2. **Fonts:** remove Cormorant Garamond and Manrope; add Lato 2.0 (local) and Playfair Display (italic) per §12; check that every heading component uses `font-display italic`.
3. **Heading colour:** all H1–H2 on light backgrounds → maroon; add `.title-underline` to every section H2.
4. **Radii:** `rounded-[2px]` → card 16 / media 12 / input 12 / panel 40; buttons and chips stay as pills.
5. **Header/footer/mobile menu/FAB:** restyle per §8; header switches to the wordmark SVG (use a temporary SVG traced from the PDF, flagged in `progress.md`, until the vector arrives).
6. **Home:** add the Values strip and the duotone closing CTA; restyle the Protect band as a feature panel; add the double stripe to the story band.
7. **Story:** drop in the vision, mission, "We strive to" and values text from `memory/content.md`.
8. **Trade → For professionals:** rename the route label (keep the `/trade` URL with a "For professionals" title, or add a redirect to `/professionals`; log the choice in decisions), and add the four audience segments.
9. **Copy pass:** remove anything loud or promotional; check the Hinglish limit (one per page).
10. **Imagery:** apply the duotone to heroes; check that no photo has a heavy yellow grade.
11. **QA:** axe contrast check on all pages; screenshots at 390 / 1440 px; Lighthouse ≥ 90 on Home; compare against the guidelines PDF side by side (colours, fonts, underline, cards).

**Done when:** no v1 token, font or 2 px radius remains (search the code for `Cormorant`, `Manrope`, `#0F3D3E`, `#B8955A`, `ivory`, `linen`); every page passes axe contrast; Shubham signs off the re-skin against the guidelines.

---

## 14. Open items for v2

- **OQ-02b:** vector logo files (SVG/AI/PDF) for all four versions, plus a **horizontal lockup** for the header if one exists. Until then the header uses a temporary traced wordmark.
- **OQ-19:** confirm the self-hosted Lato 2.0 (with Medium and Extrabold) is acceptable, or whether the guidelines' "Medium/Extrabold" can map to Google's 400/700/900 to save a step.
- **OQ-20:** the brand line for the hero: keep "Designed for homes with taste." (the Instagram bio) or use the guidelines' positioning "Premium Interior Décor Brand" as the eyebrow (recommended: both: eyebrow + H1).
- **OQ-21:** may maroon be used for full sections (the secondary logo implies it can), or only for headings and borders? This spec assumes rare full-maroon use (one section at most per page).
