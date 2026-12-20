# Project notes for Claude

@AGENTS.md

## Design rules
Design work follows `.claude/skills/landing-page-design` (MIT, from elayadesign/ai-design-skills) and `DESIGN.md`.

The owner chose to apply the skill **selectively**. These brand decisions override the skill and must be kept:
- **Fonts:** Instrument Serif for display headlines and big numbers, with an italic accent word allowed per headline. Manrope is used for all other text.
- **Colour:** the Pantone-matched ivory, champagne and black palette in `DESIGN.md` and `lib/brand.ts`, including Black C (#2D2926) and Neutral Black C (#222223) for dark sections, in place of the skill's dark background list. Keep tokens, `lib/brand.ts` and the `/brand` page in sync.
- **All-ivory landing page:** the hero's ivory and paper grain cover the whole page, with no dark sections and no background grid. The hero and contact section use an ivory silk backdrop.
- **3D motion.** The hero uses ray-traced ring views. The portfolio presents photographs on a scroll-driven arc. Keep manual controls available with reduced motion.
- **Display sizes:** may use fluid `clamp()` sizes. Body and UI text must land on the Tailwind type scale.

Layout, spacing, photo presentation, buttons and motion also draw on the Apple and Oura analyses in `docs/design-references/` (from VoltAgent/awesome-design-md, MIT). The owner chose these as references only: their fonts, colours and dark sections are not used. See `DESIGN.md` section 7.

Everything else in the skill applies, including copy, spacing, motion curve, states, ship requirements and "never invent facts". Content in `lib/site.ts` flagged as sample stays marked until the owner supplies real figures.
