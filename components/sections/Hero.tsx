"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowBendDownRightIcon, ArrowLeftIcon, ArrowRightIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useMedia } from "../ui/useMedia";
import { EASE_LUXE } from "../ui/Reveal";
import { site } from "@/lib/site";
import { images } from "@/lib/images";
import Showreel from "./hero/Showreel";

const disciplines = [
  { title: "Production", items: [["Photography", "service-01"], ["Campaign films", "service-02"], ["3D showcase", "motion"]] },
  { title: "Digital", items: [["Social media", "service-03"], ["Performance ads", "service-04"], ["Ecommerce", "service-05"]] },
];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const [slide, setSlide] = useState(0);
  const [reel, setReel] = useState(false);
  const { scrollYProgress: progress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const scale = useTransform(progress, [0, 1], [1.035, 1.24]);
  const y = useTransform(progress, [0, 1], ["0%", "28%"]);
  const opacity = useTransform(progress, [0, .95], [1, .24]);
  const shift = useMotionValue(0);
  const x = useSpring(shift, { stiffness: 68, damping: 18 });
  const light = useTransform(x, [-1, 1], ["92%", "0%"]);
  const offset = useTransform(x, [-1, 1], ["-1.35%", "1.35%"]);
  const start = useRef([0, 0]);
  const change = (dir: number) => setSlide(i => (i + dir + images.hero.length) % images.hero.length);
  const photo = images.hero[slide];

  return (
    <>
      <section ref={section} id="top" className="hero" aria-label={`${site.brand} Studio`}
        onPointerMove={event => {
          if (event.pointerType === "mouse" && !reduced) shift.set(1 - 2 * event.clientX / window.innerWidth);
        }}
        onPointerLeave={() => shift.set(0)}
        onTouchStart={e => { start.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - start.current[0];
          const dy = e.changedTouches[0].clientY - start.current[1];
          if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) change(dx < 0 ? 1 : -1);
        }}
      >
        <motion.div className="hero-plates" style={reduced ? {} : { scale, x: offset, y, opacity }}>
          <AnimatePresence initial={false}>
            <motion.div className={`hero-photo photo-${slide}`} key={slide}
              initial={{ clipPath: "inset(100% 0 0)", scale: 1.18 }}
              animate={{ clipPath: "inset(0% 0 0)", scale: 1 }}
              exit={{ scale: .99, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 1.05, ease: EASE_LUXE }}>
              <Image alt={photo.alt} src={photo.src} fill unoptimized loading="eager" fetchPriority="high" draggable={false} />
            </motion.div>
          </AnimatePresence>
          {!reduced && <motion.div className="light-leak" style={{ left: light }} />}
        </motion.div>
        <div className="frame-ticks" aria-hidden>{Array.from({ length: 6 }, (_, i) => <span key={i}>[ ]</span>)}</div>
        <div className="hero-info">
          <div>
            <p className="label">{site.descriptor}</p>
            <h1 className="display">
              <span><b>Photography, films</b></span>{" "}
              <span><b>&amp; digital campaigns</b></span>{" "}
              <span><b><em>for fine jewellery.</em></b></span>
            </h1>
          </div>
          <div className="hero-directory">
            <a href="#services">Services <ArrowBendDownRightIcon aria-hidden /></a>
            {disciplines.map(group => (
              <div key={group.title}>
                <h2>{group.title}</h2>
                {group.items.map(([title, id]) => <a key={id} href={"#" + id}>{title}</a>)}
              </div>
            ))}
          </div>
        </div>
        <div className="hero-foot">
          <button type="button" className="watch" aria-label="Play showreel" onClick={() => setReel(true)}>
            <span>Play showreel <PlayIcon weight="fill" aria-hidden /></span><span>00:18</span>
          </button>
          <div className="slide-controls" role="group" aria-label="Featured photographs">
            <span className="label" aria-live="polite">0{slide + 1} / 0{images.hero.length}</span>
            <button type="button" aria-label="Previous photograph" onClick={() => change(-1)}><ArrowLeftIcon /></button>
            <button type="button" aria-label="Next photograph" onClick={() => change(1)}><ArrowRightIcon /></button>
          </div>
        </div>
      </section>
      {reel && <Showreel close={() => setReel(false)} />}
    </>
  );
}
