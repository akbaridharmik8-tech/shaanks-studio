"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRightIcon, ArrowsOutSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import type { Work } from "@/lib/site";
import { numberLabel } from "@/components/sections/PortfolioMedia";
import s from "./concepts.module.css";

const WorkViewer = dynamic(() => import("@/components/sections/WorkViewer"));

const filters = ["All", "Websites", "Campaigns", "Photography"] as const;
type Category = Exclude<typeof filters[number], "All">;
type Study = Work & { category: Category; width: number };

function study(slug: string, category: Category, width: 800 | 1120, title: string, service: string,
  alt: string, description: string): Study {
  return {
    slug, category, width, title, service, alt, description,
    media: { type: "image", src: "/images/studies/" + slug + ".webp" },
  };
}

const studies = [
  study("emerald", "Websites", 1120, "Emerald in Bloom", "Collection website",
    "Green and ivory storefront with two emerald rings worn side by side",
    "A colour-led storefront for a gemstone collection. The opening frame pairs two emerald cuts so visitors can compare their shapes before browsing the range."),
  study("after-hours", "Campaigns", 800, "After Hours", "Launch poster",
    "Ruby necklace campaign poster with a red-lit profile",
    "An evening preview for a high jewellery collection. A single portrait and a short invitation give the ruby necklace the full frame."),
  study("sculpted", "Photography", 800, "Sculpted Gold", "On-model detail",
    "Sculptural gold earring in profile against a dark background",
    "A close profile shows the scale of a statement earring. Side lighting picks out the folds in the metal and keeps the silhouette clear."),
  study("tide", "Websites", 1120, "Tide", "Mobile storefront",
    "Two mobile screens showing a pearl collection and a bracelet enquiry page",
    "Two views of a mobile jewellery shop. Shoppers move from a collection story to a product close-up with an enquiry button within thumb’s reach."),
  study("heirlooms", "Campaigns", 1120, "Heirlooms", "Instagram Stories",
    "Three vertical jewellery stories with heirloom gold and pearls",
    "A three-frame story for a heritage collection. It opens with a family keepsake, moves closer to the details and ends with an invitation to explore the pieces."),
  study("velvet", "Photography", 800, "Velvet Light", "Ring macro",
    "Gold ring with a blue centre stone on a deep red surface",
    "A rich red surface brings out the cool colour of the centre stone. Space around the ring leaves room for a headline in an ad or a shop window."),
  study("petal", "Websites", 800, "Petal", "Product catalogue",
    "Ivory jewellery catalogue with product tiles and category navigation",
    "A small catalogue built around everyday pieces. Filters let buyers narrow the range, while product names and consistent framing make it easy to compare designs."),
  study("touch", "Photography", 1120, "A Light Touch", "Styling diptych",
    "Two close portraits showing how gold hoops sit on the ear",
    "Two views of everyday earrings capture the gesture of putting them on and the fit once worn. The pair works together on a styling page or as a social carousel."),
  study("atelier", "Websites", 1120, "Private Salon", "Appointment website",
    "Monochrome jewellery salon page with a visit reservation button",
    "An appointment-first website for a private showroom. One clear booking action gives visitors a way to arrange a viewing without searching the catalogue."),
  study("invitation", "Campaigns", 800, "The Trousseau", "Bridal invitation",
    "Burgundy bridal fitting invitation with an arched portrait and gold type",
    "A square invitation designed for a jeweller’s bridal fitting event. The portrait frames the complete set, with a direct request for a private fitting below."),
  study("geometry", "Photography", 800, "Fine Geometry", "Product flat lay",
    "A matching pendant and earrings arranged between intersecting lines",
    "Diagonal lines separate a pendant from its matching earrings. The arrangement shows how the motifs repeat across the set without losing the individual pieces."),
  study("gift", "Campaigns", 1120, "The Gift Guide", "Lookbook spread",
    "Open jewellery gift guide with a necklace detail beside a styling photograph",
    "A two-page spread for an evening jewellery edit. A close-up introduces the stones while the facing page shows where a necklace falls against the neckline."),
];

export default function ConceptProjects() {
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const [viewer, setViewer] = useState<number | null>(null);
  const visible = filter === "All" ? studies : studies.filter(item => item.category === filter);

  return (
    <section id="work" className={s.archive} aria-labelledby="concepts-title">
      <header className={s.intro}>
        <h2 id="concepts-title" className="display">Concept <em>projects.</em></h2>
        <p>Explore sample storefronts, campaigns and photoshoots for jewellery brands.</p>
      </header>
      <div className={s.toolbar}>
        <div className={s.filters} role="group" aria-label="Filter concepts">
          {filters.map(name => (
            <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
        <span className="label" role="status">{numberLabel(visible.length)} concepts</span>
      </div>
      <div className={s.gallery} key={filter}>
        {visible.map((item, i) => (
          <button key={item.slug} className={s.card} type="button" aria-haspopup="dialog"
            aria-label={"Open " + item.title} onClick={() => setViewer(i)}
            style={{ flexGrow: item.width / 800 }}>
            <span className={s.art}>
              <img src={`/images/studies/${item.slug}-preview.webp`} alt={item.alt}
                width={item.width} height={800} loading="lazy" decoding="async" />
              <span className={s.expand}><ArrowsOutSimpleIcon aria-hidden /></span>
            </span>
            <span className={s.caption}>
              <span>{item.title}</span>
              <span>{item.service}</span>
              <ArrowUpRightIcon aria-hidden />
            </span>
          </button>
        ))}
      </div>
      <a className={`btn btn-primary ${s.enquiry}`} href="/contact">Discuss your project <ArrowUpRightIcon aria-hidden /></a>
      {viewer !== null && <WorkViewer projects={visible} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />}
    </section>
  );
}
