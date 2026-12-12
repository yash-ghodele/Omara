# Design spec: Omara brand identity website

Version v1.0 draft · 12 Dec 2026 · TCU

> The palette below is a **proposal** built from the teal and gold already used in Omara's Protect reels. Lock it after sampling the official Omara logo PNG (OQ-02). Change the colours only in `tokens.css` / the Tailwind theme, never in components.

---

## 1. Design principles

1. **Quiet luxury.** Space, fine type and texture do the work. Gold is a seasoning, not a sauce.
2. **Touch the fabric.** Every page should make fabric feel tangible: macro textures, slow drapes, light passing through sheers.
3. **Play, then book.** Interactivity (Studio, stain demo, shortlist) always ends in a clear next step: save, share, WhatsApp, book.
4. **Real over generated.** Real showroom and real homes wherever they exist. AI imagery only for Studio base scenes and abstract textures.
5. **Phone first.** Most visitors come from Instagram on Android. Design at 390 px first, then scale up.

## 2. Colour

| Token              | Hex       | Role                                                    | Notes                         |
| ------------------ | --------- | ------------------------------------------------------- | ----------------------------- |
| `--omara-teal-900` | `#0F3D3E` | Primary: header on dark sections, end cards, buttons    | Main brand colour             |
| `--omara-teal-700` | `#1F5A5A` | Hover / secondary surfaces on dark                      |                               |
| `--omara-teal-100` | `#DCE8E6` | Soft tint for chips and selected states                 |                               |
| `--omara-gold-500` | `#B8955A` | Accent: hairline rules, numbers, icons, seals, the logo | Large text or decoration only |
| `--omara-gold-300` | `#D8C29A` | Gold on dark teal for small text                        | Passes contrast on teal-900   |
| `--omara-ivory`    | `#F6F1E7` | Page background                                         |                               |
| `--omara-linen`    | `#D9CBB5` | Cards, dividers, secondary background                   |                               |
| `--omara-charcoal` | `#1E1E1C` | Body text on light                                      |                               |
| `--omara-stone`    | `#6B6760` | Secondary text                                          |                               |
| `--omara-error`    | `#A3362B` | Form errors                                             |                               |

**Proportion:** ~60% ivory/linen · ~30% teal · ~10% gold.

**Contrast rules:**

- Charcoal on ivory and ivory on teal-900 for all body text.
- Gold-500 on ivory **fails** for small text: use it for ≥24 px display type, rules and icons only.
- Gold-300 on teal-900 is fine for small labels.

```css
:root {
  --omara-teal-900: #0f3d3e;
  --omara-teal-700: #1f5a5a;
  --omara-teal-100: #dce8e6;
  --omara-gold-500: #b8955a;
  --omara-gold-300: #d8c29a;
  --omara-ivory: #f6f1e7;
  --omara-linen: #d9cbb5;
  --omara-charcoal: #1e1e1c;
  --omara-stone: #6b6760;
  --omara-error: #a3362b;
}
```

## 3. Typography

| Use                   | Font                      | Weight         | Size (mobile → desktop)      | Tracking |
| --------------------- | ------------------------- | -------------- | ---------------------------- | -------- |
| Display / H1          | Cormorant Garamond        | 500            | 44 → 88 px, line-height 1.0  | -1%      |
| H2                    | Cormorant Garamond        | 500            | 32 → 56 px                   | -0.5%    |
| H3                    | Manrope                   | 600            | 20 → 24 px                   | 0        |
| Eyebrow / label       | Manrope                   | 600, uppercase | 12 → 13 px                   | +14%     |
| Body                  | Manrope                   | 400            | 16 → 18 px, line-height 1.65 | 0        |
| Small / meta          | Manrope                   | 500            | 13 → 14 px                   | +2%      |
| Hinglish accent lines | Cormorant Garamond Italic | 500            | as H2 or body                | 0        |

- Thin serif lettering echoes the premium reel 2 look. Never ALL-CAPS serif.
- Load only these weights with `next/font`; `display: swap`.
- If the official logo uses a specific typeface, check whether the display font should match or contrast it (OQ-02).

## 4. Layout, grid, spacing

- 12-column grid, max width 1320 px, side padding 20 px (mobile) / 40 px (tablet) / 64 px (desktop).
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160. Sections are separated by 96 px (mobile) and 160 px (desktop).
- Images: 4:5 for products, 3:2 for room scenes, 9:16 for the reel embeds, 1:1 for swatches.
- Corners: 2 px on cards and images (crisp and tailored, not bubbly); 999 px only for chips and pill buttons.
- Hairlines: 1 px gold-500 at 40% opacity as section dividers, a signature detail.

## 5. Motion language

| Pattern                  | Spec                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Section reveal           | Fade + 24 px rise, 600 ms, ease `[0.22, 1, 0.36, 1]`, children staggered 80 ms                |
| Drape reveal (signature) | Hero and section images open like curtains: a clip-path wipe from the centre outwards, 900 ms |
| Image parallax           | Max 8% translate; off on mobile and with reduced motion                                       |
| Swatch swap (Studio)     | Cross-fade 180 ms; no layout shift                                                            |
| Hover on cards           | Image scales 1.03, 400 ms; gold underline draws left→right                                    |
| Page transition          | 300 ms ivory veil with the Omara monogram, only on route changes > 300 ms                     |
| Smooth scroll            | Lenis, lerp 0.1; off with `prefers-reduced-motion`                                            |

No bounce, no confetti, no flashing. Every animation has a reduced-motion version (instant or opacity-only).

## 6. Imagery and art direction

- **Light:** soft daylight and golden hour; warm-neutral grade (close to ivory/linen). No heavy yellow grade (rejected on the Diwali reel). No cold blue.
- **Subjects:** fabric macros (weave, pleats, light through sheers), styled showroom room sets, real customer homes, hands at work (measuring, stitching, fitting, the Protect spray in a teal polo).
- **People:** Indian families and homes; kids and pets in Protect stories.
- **Avoid:** the stockroom/warehouse shelving look (flagged in the Instagram audit), cluttered frames, stock photos that look foreign, AI images with garbled text or logos.
- **Video loops:** 6–10 s, muted, no captions burned in, under 2.5 MB each (720p WebM + MP4 fallback).

## 7. Iconography and graphic devices

- Line icons, 1.5 px stroke (Phosphor Light or Tabler Outline), teal or charcoal; gold only when active.
- **Monogram:** an "O" mark cut from the logo, for the page veil, favicon and loading state (needs the logo file).
- **Swatch chip:** 44 px circle with a fabric texture, a 2 px ivory ring and a gold ring when selected.
- **Thread line:** a thin gold line that "stitches" between sections on scroll (SVG stroke-dashoffset), used sparingly on Home and Story.

## 8. Components

| Component           | Notes                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Header              | Transparent over the hero, ivory with a hairline after 80 px of scroll; logo left, nav centre (desktop), "Book a visit" pill right          |
| Mobile menu         | Full-screen teal-900 panel; serif links 36 px; WhatsApp + call buttons at the bottom                                                        |
| Buttons             | Primary: teal-900 fill, ivory text, pill. Secondary: 1 px teal outline. On dark: ivory fill, teal text. Text link: gold underline animation |
| Chips / filters     | Linen fill, teal-100 when selected, with a counter                                                                                          |
| Product card        | 4:5 image, name (Manrope 600), fabric + colour meta, heart icon for the shortlist                                                           |
| Shortlist drawer    | Slides from the right (bottom sheet on mobile); thumbnails; "Send on WhatsApp" and "Attach to booking"                                      |
| Before/after slider | Drag handle with a gold ring; labels "Without Protect" / "With Omara Protect"; works with keyboard arrows                                   |
| Review card         | Stars in gold, quote in serif italic, name + area of the city, Google logo per Google's display rules                                       |
| Booking wizard      | 5 steps, progress bar of thin gold segments, one question per screen on mobile, back always available                                       |
| WhatsApp FAB        | 56 px teal circle with a WhatsApp glyph, bottom right, above the cookie notice                                                              |
| Footer              | Teal-900; logo, address, hours, contact, socials, small map, "Built by The Creative Unit"                                                   |

## 9. Page designs

### 9.1 Home

1. **Hero:** full-bleed video of the showroom room set; H1 "Designed for homes with taste."; sub-line about the range and in-home service; CTAs "Explore collections" / "Book a home visit". A drape-reveal on load.
2. **Shop by room:** 4 tall cards (Living, Bedroom, Dining, Kids); hover shows the categories in that room.
3. **Room Studio teaser:** one room image, 5 swatches; tapping recolours the curtains; "Open Room Studio →".
4. **Our range:** 6 category tiles in a 3×2 grid (a horizontal scroll on mobile).
5. **Omara Protect band (teal-900):** stain-beading loop, line "Chai, coffee, paani. Sab phisal jaata hai.", CTA to /protect.
6. **Rebrand story:** split layout; showroom photo; "A new name. The same hands." (wording per OQ-06).
7. **Real homes:** before/after carousel + review strip.
8. **Instagram strip:** latest 6 posts.
9. **Visit us:** map, hours, address, directions + WhatsApp buttons.

### 9.2 Collections (`/collections` and `/collections/[slug]`)

- Sticky filter bar (category, room, colour family, fabric, style); results update instantly with a count.
- Masonry-free grid: 2 columns on mobile, 3 on tablet, 4 on desktop.
- Category pages open with an editorial header, a buying guide (accordion) and FAQs at the end.

### 9.3 Room Studio (`/studio`)

- **Layout (mobile):** room canvas on top (3:2 rotated to 4:5 crop), layer tabs below (Curtains · Sofa · Rug · Bedding), a swatch rail below the tabs, actions in a sticky bottom bar (Save · Share · Book this look).
- **Layout (desktop):** canvas on the left (2/3), panel on the right (1/3) with tabs, swatches, fabric details and actions.
- **Scenes:** Living, Bedroom, Dining, Kids, switched with a thumbnail row.
- **Light toggle:** Morning / Evening / Night, a sun-and-moon segmented control; sheers glow, blackout blocks.
- **Behaviour:** layers are transparent PNG/WebP cut-outs with a luminance mask; colour comes from a multiply blend with the fabric texture; textures are preloaded for the active layer only.
- **Share image:** 1080×1350 render with the room, the 3–4 chosen swatches with names, and the Omara logo + "Created in Omara Room Studio".
- **Empty / error states:** if a texture fails to load, keep the previous one and show a small toast.

### 9.4 Omara Protect (`/protect`)

1. Hero (teal-900): macro of liquid beading; H1 "Fabric that stays new."; CTA "Book Protect".
2. **Stain demo:** the visitor drags a chai cup over a fabric panel; the left half soaks in, the right half beads and rolls off; then a "wipe" gesture clears it. Keyboard alternative: buttons. Reduced-motion: a before/after slider.
3. How it works: 4 steps with line icons.
4. Covers: curtains, sofas/sofa covers (+ more per OQ-04).
5. Warranty seal (gold): only rendered when `PROTECT_WARRANTY_YEARS` is set.
6. FAQs + the booking form.

### 9.5 Real homes, Story, Services, Trade, Visit, Book, FAQ

- **Real homes:** editorial case layout: big hero, a "products used" list linked to collections, a before/after slider, a customer quote.
- **Story:** a vertical timeline (founding → years as Sheetal Decor (if approved) → becoming Omara → today); values; showroom gallery; team/founder portrait.
- **Services:** 6 service rows with an icon, a one-line promise and a "How it works" accordion.
- **Trade:** a dark teal page; benefits grid; enquiry form.
- **Visit:** a large map, hours table, parking/landmark note, "Get directions".
- **Book:** the booking wizard, full screen on mobile.
- **FAQ:** grouped accordions (Ordering, Measurement & fitting, Fabrics & care, Protect, Delivery).

## 10. Accessibility

- AA contrast for all text (see §2 rules); focus rings 2 px gold-500 with a 2 px ivory offset.
- All interactives keyboard-operable; the Studio swatches are radio groups with labels such as "Curtain fabric: sheer ivory linen".
- Video loops have a pause control; there are no autoplaying videos with sound.
- Tap targets ≥ 44 px; form labels always visible (never placeholder-only).

## 11. Tailwind v4 theme sketch

```css
@theme {
  --color-teal-900: #0f3d3e;
  --color-teal-700: #1f5a5a;
  --color-teal-100: #dce8e6;
  --color-gold-500: #b8955a;
  --color-gold-300: #d8c29a;
  --color-ivory: #f6f1e7;
  --color-linen: #d9cbb5;
  --color-charcoal: #1e1e1c;
  --color-stone: #6b6760;
  --font-display: "Cormorant Garamond", serif;
  --font-sans: "Manrope", system-ui, sans-serif;
  --radius-card: 2px;
  --ease-omara: cubic-bezier(0.22, 1, 0.36, 1);
}
```
