# Verdane Studio

A React 19 and Next.js 16 portfolio for a jewellery marketing studio, built with the App Router, TypeScript, Tailwind CSS, Motion, Lenis and Phosphor icons. Instrument Serif and Manrope are bundled locally.

## Run locally

Use Node 22 or later and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run lint`, `npm run build` and `npm start` in order. Set `site.url` or the optional build variable `SITE_URL` to your public origin so social previews use the correct hostname. On Vercel, the production domain is used when available.

## Motion and media

- Scroll, drag horizontally or focus the ring and press the arrow keys. Home and End select the first and last angles. The two round buttons change the design.
- The three rings use pre-rendered, ray-traced 3D views. The browser draws one angle at a time on a transparent canvas. The initial high resolution still remains readable before JavaScript or while the first frames load.
- To replace a ring, update the corresponding folder under `public/images/hero/` and its entry in `components/sections/hero/Turntable.tsx`. Each folder has a square `poster.webp` plus 96 views in 12 transparent WebP sheets, numbered 0 through 11. Each sheet has four square tiles across and two down, in row order.
- The ivory silk backdrop is generated artwork. The 18 second showreel in `public/verdane.mp4` uses the sample photos, original ring renders and an instrumental score. It loads when a visitor selects Play. Replace the MP4 when changing the portfolio.
- The work gallery follows vertical scroll. Use the arrows or swipe to change selections and open a project for the full-screen viewer. The Services accordion, Process timeline, testimonials, FAQ and WhatsApp form follow it.

## Make it yours

Everything client-specific lives in **`lib/site.ts`**:

| What | Where in `lib/site.ts` |
|---|---|
| Brand name, phone, WhatsApp number, email, address, socials | `site` |
| Titles, clients and results of the 8 portfolio items | `works` (order = gallery order) |
| **Portfolio and service photos** | **`lib/images.ts`** + files in `public/images/`; see *Changing photos* |
| Services accordion: name, pitch, key points, result and the work shown beside each service | `services` (`shots` = the images; `layout` = gallery, reels, phone feed, ads or browser) |
| Numbers section | `stats` (**samples: replace with real results**) |
| FAQ questions and answers | `faq` (anything in `{{double braces}}` is a fact only you can supply; it shows highlighted until replaced) |
| "Sample" tags on stats, quotes and results | `site.sampleContent` (set to `false` once every figure and quote is real) |
| Live domain for share previews | `site.url` |
| Process steps | `process` |
| Client quotes | `testimonials` (**samples: replace with real quotes**) |

### Changing photos (no coding needed)
Portfolio and services photos are in **`public/images/`**, and **`lib/images.ts`** lists them all in one place.

| File | Where it shows |
|---|---|
| `public/images/portfolio/01.webp` … `08.webp` | Scrolling gallery and full-screen viewer |
| `public/images/services/photography-1…3.webp` | Jewellery photography stop |
| `public/images/services/reels-1…3.webp` | Reels gallery |
| `public/images/services/social-1…9.webp` | Social media stop (the phone feed) |
| `public/images/services/ads-1…2.webp` | Performance ads stop |
| `public/images/services/website-1…2.webp` | Website gallery |

**To replace a photo:** upload your photo with the **same file name**, for example on GitHub: open the folder, then *Add file → Upload files*. That's it.
- If your photo is `.jpg` or `.png`, either rename it to the slot's name, or change the extension on that line in `lib/images.ts`.
- Update the photo's `alt` text in `lib/images.ts` (a short description, read by Google and screen readers).
- About 1600–2000px on the long side is plenty. For reels, set `media: { type: "video", … }` on that work item in `lib/site.ts`.
- Titles, clients and results for the 8 portfolio items are in `lib/site.ts` → `works`. Once a photo is yours, delete that item's `credit` line.

The current photos are free-licence placeholders from [Pexels](https://www.pexels.com/license/). **Replace them before launch**, because a portfolio has to show *your* work. If a photo ever fails to load, a calm placeholder is shown instead of a broken image.

`scripts/fetch-work.mjs` can download Pexels photos as WebP into `public/images/new/` (run it with `NODE_USE_ENV_PROXY=1` behind a proxy). Copy the result over the slot you want.

### Before launch
- Set the real WhatsApp number, display phone, email and address in `lib/site.ts`. The included phone and email are examples.
- Replace every `{{placeholder}}` in `lib/site.ts` (FAQ) and in `app/privacy` and `app/terms`, and have the legal pages reviewed.
- Replace sample stats, quotes and results, then set `site.sampleContent = false`.
- Fill in `site.social` (empty links are hidden) and `site.url`.
- Replace the placeholder photos with your own work.

### Colours, fonts, spacing
The palette is **ivory, champagne and black, matched to Pantone**.
- **Tokens:** at the top of `app/globals.css`.
- **Pantone codes:** the same values live in `lib/brand.ts`.
- **`/brand` page:** shows each colour with its Pantone code, HEX, RGB, role and contrast. It's linked as "Brand colours" in the footer.
- **`DESIGN.md`:** explains the colour theory, type scale and motion rules.

Keep all three in sync when changing a colour. Design work follows the `landing-page-design` skill in `.claude/skills`, with the brand exceptions listed in `CLAUDE.md`.

### Regenerating the share image
`app/opengraph-image.jpg` is a screenshot of the internal page `/studio/og`, which shows the hero solitaire. After changing the brand name, headline or ring artwork, open that page at 1200×630 and save a new screenshot as `app/opengraph-image.jpg`.

## Accessibility
- The ring supports keyboard rotation and each project has a labelled button.
- **Work viewer:** a proper dialog. It moves focus to Close, Esc closes it, focus returns to the photo you opened, and arrow keys and swipe change the project.
- **Reduced motion:** visitors who prefer it get a still ring and no smooth scrolling, and a manual gallery with no pinning. The studio statement appears at full contrast.

## Enquiries
The contact form validates the name and phone number, then opens WhatsApp with a pre-filled brief, so no backend is needed. To send leads to a CRM or Google Sheet instead, replace the `window.open(...)` call in `components/sections/Contact.tsx` with a `fetch()` to your endpoint.
