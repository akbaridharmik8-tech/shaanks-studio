# Design guidelines

The site follows the **landing-page-design** skill (`.claude/skills/landing-page-design`, MIT, from elayadesign/ai-design-skills), applied selectively. Its rules for copy, type scale, spacing, motion curve, states, navigation and ship requirements apply. The brand exceptions below (serif display font, Pantone-matched palette, lighting gradients) are deliberate owner decisions, and `CLAUDE.md` lists them.

These rules keep the site looking deliberate and premium rather than templated. Follow them when you add or change anything.

## 1. Colour: ivory, champagne and black (Pantone-matched)

**Theory:** this is a near-achromatic palette with a single warm metallic accent, the way fine jewellery is shown in a vitrine. The neutrals stay quiet so the photography carries the colour: gold, stones and skin tones never compete with a coloured background. Every neutral is tinted warm, toward champagne, so the surfaces read as one family. Champagne is the only hue, and it echoes the product itself.

**Palette.** The Pantone code is the reference. HEX values are screen approximations (Pantone publishes no official HEX), so check print work against a physical Pantone guide. The same data drives the site tokens in `app/globals.css`, `lib/brand.ts` and the `/brand` page.

| Token | Name | Pantone | HEX (screen) | Role |
|---|---|---|---|---|
| `ivory` | Ivory | 11-0602 TCX Snow White | #F2F0EB | Page background |
| `cream` | Cream | 11-0507 TCX Winter White | #F5ECD2 | Soft fills behind photos and small surfaces |
| `onyx` | Onyx | Black C | #2D2926 | Dark surfaces: work viewer, device mockups |
| `ink` | Ink | Neutral Black C | #222223 | All text on ivory, primary buttons |
| `champagne` | Champagne | 7502 C | #CEB888 | Accent: CTAs, labels, one highlighted word |
| `champagne-deep` | Deep champagne | 7503 C | #A89968 | Decorative detail; text on dark only |
| `metal` | Bronze | Digital accent | #85643F | Italic display accents on ivory |
| `taupe` | Taupe | Warm Gray 11 C | #6E6259 | Secondary text and labels on light |
| `greige` | Greige | Warm Gray 2 C | #CBC4BC | Secondary text on dark |

**Proportion (60 · 30 · 10):** 60% ivory and cream, 30% ink and onyx, 10% champagne. The landing page sits on ivory with a faint paper grain and a soft silk backdrop in the hero and contact sections. Ink carries the type and primary buttons, and thin hairlines (`line-light`) separate the sections instead of colour blocks. Onyx is kept for dark surfaces such as the work viewer.

**Contrast (WCAG 2.1, every pair used for text):**

| Text on background | Ratio | Passes |
|---|---|---|
| ink on ivory | 14.0 : 1 | AAA |
| taupe on ivory | 5.2 : 1 | AA |
| ivory on onyx | 12.7 : 1 | AAA |
| champagne on onyx | 7.4 : 1 | AAA |
| greige on onyx | 8.3 : 1 | AAA |
| deep champagne on onyx | 5.1 : 1 | AA |
| onyx on champagne (buttons) | 7.4 : 1 | AAA |

**Rules:**
- Never put `champagne` or `champagne-deep` text on a light background (2.5 : 1). Use `taupe` or `ink` instead.
- Champagne is for things that matter: CTAs, labels and one highlighted word. If it's everywhere, it stops meaning anything.
- No background gradients and no background grids. Use ivory and paper grain behind the photography. A soft radial shadow grounds the floating ring.
- Form errors use a deep red (`#9E2F3B`, 6.3 : 1 on ivory). This is a functional colour, not part of the brand palette.
- Focus rings are ink (2px), clearly visible on ivory.

## 2. Typography
- **Display:** Instrument Serif, used for headlines, numbers and quotes. Tight leading (0.92) and slight negative tracking, set large (`clamp()` up to about 9.5rem). Italic is reserved for one emphasised word per headline.
- **Text/UI:** Manrope. Body text is 15–17px with 1.6 line-height, and line length stays under about 65 characters.
- **Labels:** 11px uppercase with 0.24em tracking, opening each section with a number (`01 — The studio`).
- **Scale:** headlines use `clamp()` so they grow smoothly from 375px to 1440px with no breakpoint jumps.

## 3. Layout and spacing
- A 12-column grid with asymmetric splits (5/7, 7/4, 4/7). Statement moments (the tagline, the numbers, the client quote) are centred, like a single piece on a gallery wall; everything else is left aligned.
- Section padding is the `.section` class: `clamp(78px, 8vw, 140px)`. Empty ivory is structure, so sections get long, calm gaps. Gutters are `clamp(22px, 5.4vw, 104px)`.
- Sections are separated by a full-width hairline (`line-light`), never by a colour band.
- **Radius scale** uses 16px for gallery prints, 24px for the form and fully rounded controls.
- **Buttons** use ink for the primary action and thin outlines for secondary and icon buttons.
- **Shadow** sits below the floating jewellery. Keep cards and photographs flat.
- Touch targets are at least 44 × 44px, and there's no horizontal scroll at 390px.

## 4. Motion
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-luxe`, also Tailwind's default transition curve). Reveals rise 32px over 0.7s; hover colour changes take 300ms, never under 200ms.
- Animate **transform and opacity only**.
- Motion should mean something: headlines rise from behind a mask, the statement fills in as you read, and the process line draws as you progress.
- With `prefers-reduced-motion`, the hero ring stays still, Lenis is off, and Motion skips transform animations.

## 5. Hero

The desktop hero pairs an oversized two-line title with a rotating ring. On portrait screens the copy and actions precede the ring. Keep the studio backdrop quiet behind the typography. Three loose diamonds move at different rates. The sharp, still poster and the animated views use the same pose at frame zero.

The interface supports scroll, horizontal drag, keyboard control and explicit changes of design. Reduced motion disables automatic rotation, bobbing, glints, pinned sections and smooth scrolling. Preserve manual controls at all times. The showreel starts only on request.

## 6. Sections

- **Selected work** places portfolio prints on a shallow arc in perspective. The active project opens in a native modal dialog. Arrow keys, thumbnails and swipes change the project.
- **Studio** reveals its statement word by word as the reader scrolls.
- **Services** pairs an accordion with a changing gallery that tilts as it enters and leaves the screen. On mobile the images sit in the selected row.
- **Process** pairs four steps with a slowly shifting editorial photograph. The hairline follows the scroll position.
- **In numbers** uses a row of counters. Keep sample tags visible for draft results and testimonials.
- **Clients** combines a portrait and a quote carousel. The FAQ uses native disclosure controls.
- **Contact** reprises the silk backdrop. The form prepares a WhatsApp brief and leaves the final send action to the visitor.

## 7. References
Layout, spacing, photo presentation, buttons and motion draw on two analyses from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md), saved in `docs/design-references/`:
- **Apple:** photography first, lots of air, one pill action, one shadow for the product, press state `scale(0.98)`.
- **Oura:** warm paper canvas, large serif display with a quiet sans, rounded cards, pill tabs, round stat badges.

Not taken from them: their fonts, their blue action colour, Apple's dark tiles and Oura's dark footer. Verdane keeps Instrument Serif + Manrope, the Pantone palette and the all-ivory page.

## 8. Things to avoid (they make a site look generic or AI-made)
Glassmorphism cards, purple/blue gradient blobs, emoji icons, centred text everywhere, stock "rocket" illustrations, more than one accent colour per section, and drop shadows on everything.
