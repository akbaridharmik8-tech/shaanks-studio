# Shaanks Studio

## Editorial direction

The first frame shows a camera photographing a model to introduce Shaanks Studio as a creative agency for jewellers. The opening copy sits below a thin divider with service links on the right. On phones the navigation collapses, the links move out of the hero and the photograph is cropped above the title. Check the camera, diamond necklace and pearl portrait separately when replacing these images.

The light portfolio contrasts with the dark services section. Use `#fafafa` for the work surface, `#100b09` for the dark stage and a restrained amber light behind the jewellery. Compact buttons have corners of 5 to 6 pixels. Keep overlays readable over the brightest frame.

## Core colour references

The print palette is available on `/brand` and in `lib/brand.ts`. Use a physical guide for print decisions. Screen values are approximations.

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

## Typography

Use Inter Tight at medium weight with tight tracking for titles and regular weight for body copy. Newsreader Italic marks the last phrase of major headings. Fragment Mono sets the small labels, counts and India clock. All three families are bundled via Fontsource and loaded by Next.js.

## Layout and motion

- The first image loads immediately. Swiping and arrow buttons reveal the next photo through an animated crop. The film loads on demand.
- The studio summary gains contrast on scroll. Featured work uses one wide image followed by an asymmetric pair. Each image opens the project viewer.
- The button below the three featured concepts opens the complete portfolio. Services follow directly below it.
- Keep keyboard navigation, touch gestures and reduced-motion support available in the viewer.
- Use the project data in `lib/site.ts` for service details. Label illustrative concepts and omit unverified results.

## Sources

The visual reference was [QClay](https://qclay.design/) for layout, typography and transitions. The site uses original studio copy and independent [jewellery photographs](docs/photography.md). The historical design notes in `docs/design-references` are retained with their licence.
