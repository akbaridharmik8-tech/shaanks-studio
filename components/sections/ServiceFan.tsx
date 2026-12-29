"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import Portrait from "../ui/Portrait";
import { images } from "@/lib/images";
import { services } from "@/lib/site";
import { useMedia } from "../ui/useMedia";

const photos = [images.carousel[1], images.carousel[7], images.carousel[5]];

function Panel({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const side = index - 1;
  const x = useTransform(progress, [0, 1], [side * 9 + "%", side * 108 + "%"]);
  const rotate = useTransform(progress, [0, 1], [side * 12, side * 4]);
  const rotateY = useTransform(progress, [0, 1], [side * -30, 0]);
  const service = services[index];
  return <motion.a href={"/services/" + service.slug}
    className="fan-panel" style={reduced ? {x: side * 108 + "%"} : { x, rotate, rotateY }}>
    <Portrait photo={photos[index]} sizes="(max-width: 1200px) 28vw, 340px" />
    <span>{service.short} <ArrowUpRightIcon className="hidden sm:inline" aria-hidden /></span>
  </motion.a>;
}

export default function ServiceFan() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({target:ref, offset:["start 98%", "center 68%"]});
  return <nav ref={ref} aria-label="Explore studio services" className="service-fan">
    {services.map((s,i) => <Panel key={s.no} index={i} progress={scrollYProgress} />)}
  </nav>;
}
