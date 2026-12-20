"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownIcon, ArrowDownRightIcon, ArrowLeftIcon, ArrowRightIcon, ArrowsClockwiseIcon, PlayIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useMedia } from "../ui/useMedia";
import { EASE_LUXE } from "../ui/Reveal";
import { Glint } from "../ui/Wordmark";
import Turntable, { pieces } from "./hero/Turntable";
import Showreel from "./hero/Showreel";

const facets = [
  { image: 31, travel: -155, spin: 65 },
  { image: 15, travel: -245, spin: -105 },
  { image: 23, travel: 145, spin: 78 },
];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const [piece, setPiece] = useState(0);
  const [reel, setReel] = useState(false);
  const { scrollYProgress: progress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const rotation = useTransform(progress, [0, .34, .78], [0, 39, 77]);
  const scale = useTransform(progress, [0, .3, .85], [1, .93, 1.25]);
  const copyY = useTransform(progress, [0, .55], [0, -58]);
  const opacity = useTransform(progress, [0, .22], [1, 0]);
  const shift = useMotionValue(0);
  const x = useSpring(shift, { stiffness: 65, damping: 18 });

  const change = (delta: number) => setPiece(i => (i + delta + pieces.length) % pieces.length);

  return (
    <>
      <section ref={section} id="top" className="hero" aria-label="Verdane Studio">
        <div className="hero-stage"
          onPointerMove={event => {
            if (event.pointerType === "mouse" && !event.buttons && !reduced)
              shift.set(18 * (event.clientX / window.innerWidth - .5));
          }}
          onPointerLeave={() => shift.set(0)}
        >
          <div className="absolute inset-0 -z-10"><Image className="hero-silk" src="/images/hero/silk.webp" alt="" fill unoptimized loading="eager" /></div>
          <div className="hero-inner container-x">
            <motion.div className="hero-copy" style={reduced ? {} : { y: copyY }}>
              <div className="hero-kicker"><Glint /> Jewellery marketing studio</div>
              <h1 className="display">
                <span>Jewellery</span>{" "}
                <span>in <em>motion.</em></span>
              </h1>
              <p>Photography, films and digital campaigns for fine jewellery brands.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#work">Explore work <ArrowDownRightIcon size={19} aria-hidden /></a>
                <button type="button" className="watch" onClick={() => setReel(true)}>
                  <span><PlayIcon weight="fill" size={14} aria-hidden /></span>Play showreel
                </button>
              </div>
            </motion.div>
            <div className="jewel-stage">
              <div className="ring-shadow" />
              {facets.map((facet, i) => (
                <Facet key={facet.image} {...facet} index={i} progress={progress} reduced={reduced} />
              ))}
              <motion.div className="jewel-position" style={reduced ? {} : { scale, x }}>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div className="jewel-enter" key={piece}
                    initial={{ opacity: 0, rotate: -16, scale: .78 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 14, scale: .87 }}
                    transition={{ duration: .65, ease: EASE_LUXE }}
                  >
                    <Turntable piece={pieces[piece]} rotation={rotation} reduced={reduced} />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
              <motion.div className="rotate-hint" style={{ opacity: reduced ? 1 : opacity }}>
                <ArrowsClockwiseIcon size={20} aria-hidden />Drag to rotate
              </motion.div>
            </div>
            <div className="hero-foot">
              <a className="scroll-link" href="#work"><ArrowDownIcon size={21} weight="light" aria-hidden /> Scroll to explore</a>
              <div className="piece-controls" role="group" aria-label="Ring designs">
                <span aria-live="polite" className="sr-only">{pieces[piece].label}</span>
                <span className="piece-count">0{piece + 1}
                  <span><i style={{ transform: `translateX(${piece * 100}%)` }} /></span>
                  <span>0{pieces.length}</span>
                </span>
                <button type="button" className="circle-button" aria-label="Previous ring" onClick={() => change(-1)}><ArrowLeftIcon size={20} /></button>
                <button type="button" className="circle-button" aria-label="Next ring" onClick={() => change(1)}><ArrowRightIcon size={20} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {reel && <Showreel close={() => setReel(false)} />}
    </>
  );
}

function Facet({ image, travel, spin, index, progress, reduced }: typeof facets[number] & {
  index: number;
  progress: import("motion/react").MotionValue<number>;
  reduced: boolean;
}) {
  const y = useTransform(progress, [0, .7], [0, travel]);
  const rotate = useTransform(progress, [0, .7], [0, spin]);
  return (
    <motion.div className={`facet facet-${index}`} style={reduced ? {} : { rotate, y }} aria-hidden>
      <Image alt="" src={`/images/hero/facet-${image}.webp`} fill unoptimized draggable={false} />
    </motion.div>
  );
}
