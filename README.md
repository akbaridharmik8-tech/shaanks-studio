# Shaanks Studio

A React 19 and Next.js 16 portfolio for a jewellery marketing studio, built with the App Router, TypeScript, Tailwind CSS, Motion, Lenis and Phosphor icons. Inter Tight, Newsreader Italic and Fragment Mono are bundled locally.

## Run locally

Use Node 22 or later and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run lint`, `npm run build` and `npm start` in order. Set `site.url` or the optional build variable `SITE_URL` to your public origin so social previews use the correct hostname. The default is the published Shaanks Studio workers.dev origin.

## Agency portfolio

Shaanks Studio offers digital marketing, website design and development, and photography for jewellers. The portfolio contains eight labelled creative concepts. The first three are featured on the homepage. The full-screen viewer supports arrow keys, swipe, thumbnails and Escape.

- Update branding, contacts, project briefs, services, process and questions in `lib/site.ts`. Keep the WhatsApp number in international format with digits only.
- The hero cycles through eight original PNG portraits in `public/images/carousel/`. Update their order, descriptions and focal points in `lib/images.ts`. Next.js delivers responsive copies. The six portrait positions and transition timing are set in `components/sections/hero/PortraitWall.tsx` and `components/sections/Hero.tsx`.
- Design mockups in `public/images/concepts/` use illustrative names and independent [photography](docs/photography.md).
- The 18-second studio reel in `public/shaanks.mp4` loads on demand. It includes campaign examples, desktop and phone layouts, photoshoot references, instrumental music and the studio email. Update the video and preview card when replacing those examples.
- When adding real work, confirm publication rights and update the project descriptions and concept labels. Keep examples distinct from commissioned work.

## Contact and enquiries

The service links preselect relevant checkboxes. Visitors can combine services or leave the selection open. The form validates the name and optional mobile number. It prepares a WhatsApp message or an email draft using the contacts in `lib/site.ts`. Visitors press Send in the chosen app. There is no server-side lead storage or automatic delivery confirmation.

## Before publishing

Review example projects, services, budget options, site terms and privacy copy for the intended audience. Configure the production URL. Test both draft links on a device with WhatsApp and email apps.

### Colours, fonts and spacing
`DESIGN.md` covers typography, page layout, motion and photography. Update global tokens in `app/globals.css` and the landing page styling in `app/motion.css`. Print palette references are listed in `lib/brand.ts` and on `/brand`.

### Regenerating the share image
`app/opengraph-image.jpg` shows the opening portraits and studio headline. After changing the brand name, headline or portraits, open the internal page `/studio/og` at 1200×630 and save a new screenshot as `app/opengraph-image.jpg`.

## Accessibility
- Each project has a labelled button.
- **Work viewer:** a proper dialog. It moves focus to Close, Esc closes it, focus returns to the photo you opened, and arrow keys and swipe change the project.
- Use the carousel arrows, swipe horizontally or press the arrow keys while the hero has focus. The pause button stops automatic changes. The carousel also stops when the showreel is open or the hero leaves the viewport.
- Reduced motion disables automatic changes, tilt and reflections. The carousel still works manually. Visitors get a static portfolio layout and native scrolling. The studio statement appears at full contrast.

## Cloudflare static export

Run `CF_PAGES=1 npm run build` with Node 22 or 24 and deploy the entire `out` directory.
Use `SITE_URL` for a new production domain, then rebuild. The sitemap, social cards,
canonical URLs, structured data and llms.txt share this origin.

The npm scripts generate WebP portraits from the original PNGs before development and builds.
The Cloudflare export also generates `out/_headers` with hashes for inline scripts.
Deploy the headers and HTML together and avoid HTML transforms that change inline scripts.

## Drive gallery

The public portfolio workflow checks the linked Google Drive folder at minutes 17 and 47 UTC each hour. GitHub may delay scheduled runs. It reads the public embedded folder listing and commits only image IDs from the top level to lib/gallery.json. The folder must stay accessible to anyone with the link. Only put publishable work there. Google can change the embed markup or limit results for large folders. Check the Refresh public portfolio workflow if photos stop updating.

The homepage and portfolio read the public main branch manifest on load and every five minutes while visible. Images load from Google. The build contains a fallback list. Remove public sharing on an image to revoke access to it, as old lists can persist in builds and Git history.
