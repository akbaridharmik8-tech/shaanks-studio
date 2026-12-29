"use client";

import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { services } from "@/lib/site";
import { images } from "@/lib/images";
import { useProjectBrief } from "../ui/ProjectBrief";
import { useMedia } from "../ui/useMedia";
import { MaskLines, EASE_LUXE } from "../ui/Reveal";

const stories = [
  {
    heading: ["Jewellery", "marketing."],
    media: [images.concepts.bridal, images.concepts.social, images.concepts.festive],
    labels: ["Bridal", "Social", "Festive"],
    copy: [
      "Invite brides to a private viewing with a collection ad and a WhatsApp booking link.",
      "Pair a close-up with a styling idea, then link the final Story to the featured piece.",
      "Plan festive ads around your last order date so customers know when to book.",
    ],
  },
  {
    heading: ["Jewellery", "websites."],
    media: [images.concepts.web, images.concepts.appointment],
    labels: ["Storefront", "Bookings"],
    copy: [
      "Show prices, sizes and matching pieces together so mobile shoppers can build a set.",
      "Let visitors choose a collection and request a showroom appointment from the same page.",
    ],
  },
  {
    heading: ["Jewellery", "photoshoots."],
    media: [images.carousel[6], images.carousel[2], images.carousel[4]],
    labels: ["Portrait", "Detail", "Campaign"],
    copy: [
      "An on-model portrait shows the drop of an earring and how it catches the light.",
      "Use a close crop to show the setting and the scale of the ring on a hand.",
      "A wider composition brings the full set, styling and fabric into one launch image.",
    ],
  },
];

export default function ServiceStage({ slug }: { slug: string }) {
  const index = services.findIndex(s => s.slug === slug);
  const service = services[index];
  const story = stories[index];
  const { setSelected } = useProjectBrief();
  const [active, setActive] = useState("0");
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({target: ref, offset: ["start start", "end start"]});
  const tilt = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, .92]);

  return <section ref={ref} className="service-stage container-x">
    <div>
      <a className="label text-taupe" href="/services">← All services</a>
      <h1 className="display my-7"><MaskLines animateOnMount lines={[story.heading[0], <em key="end">{story.heading[1]}</em>]} /></h1>
      <p className="max-w-lg text-lg leading-relaxed text-taupe">{service.line}</p>
      <ul className="my-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {service.points.map(point => <li key={point}>{point}</li>)}
      </ul>
      <motion.a whileTap={{scale:.97}} className="btn btn-primary" href="#contact"
        onClick={() => setSelected(items => items.includes(service.no) ? items : [...items, service.no])}>
        {service.action} <ArrowDownRightIcon aria-hidden />
      </motion.a>
    </div>
    <motion.div style={reduced ? {} : {rotateY:tilt, scale}}>
      <Tabs.Root value={active} onValueChange={setActive}>
        <Tabs.List aria-label="Concept previews" className="flex gap-6 mb-4">
          {story.labels.map((label,i) => <Tabs.Trigger key={label} value={String(i)}
            className="relative min-h-11 text-sm text-taupe data-[state=active]:text-ink">
            {label}
            {active === String(i) && <motion.span layoutId="preview-indicator" className="absolute inset-x-0 bottom-0 h-px bg-ink" />}
          </Tabs.Trigger>)}
        </Tabs.List>
        {story.media.map((image,i) => <Tabs.Content key={image.src} value={String(i)}>
          <div className="stage-art">
            <motion.img src={image.src} alt={image.alt} className={slug === "photoshoots" ? "object-cover" : "object-contain"}
              initial={reduced ? false : { scale:1.09, opacity:.4 }} animate={{scale:1,opacity:1}}
              transition={{duration:.7,ease:EASE_LUXE}} />
          </div>
          <p className="mt-4 min-h-16 max-w-lg text-taupe">{story.copy[i]}</p>
        </Tabs.Content>)}
      </Tabs.Root>
    </motion.div>
  </section>;
}
