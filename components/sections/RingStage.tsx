"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/ssr";
import { useMedia } from "../ui/useMedia";
import { EASE_LUXE } from "../ui/Reveal";
import Turntable, { pieces } from "./hero/Turntable";

export default function RingStage() {
  const ref = useRef<HTMLElement>(null);
  const [piece, setPiece] = useState(0);
  const reduced = useMedia("(prefers-reduced-motion: reduce), (max-height: 550px)", true);
  const nearby = useInView(ref, { margin: "450px 0px", once: true });
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotation = useTransform(p, [.12, .46, .85], [-36, 0, 72]);
  const scale = useTransform(p, [.1, .39, .66, .96], [.3, 1, 1, 1.42]);
  const tilt = useTransform(p, [0, .36, .7, 1], [72, 19, 42, 78]);
  const angle = useTransform(p, [0, .6, 1], [-33, 0, 18]);
  const depth = useTransform(p, [0, .6, 1], [-260, 5, 170]);
  const fade = useTransform(p, [.05, .37, .75, 1], [0, 1, 1, 0]);
  const labelY = useTransform(p, [.03, .36], [90, 0]);
  const change = (delta: number) => setPiece(i => (i + delta + pieces.length) % pieces.length);
  return (
    <section ref={ref} id="motion" className="rotor" aria-label="Interactive rings">
      <div className="ring-scene">
        <motion.div className="ring-space" style={reduced ? {} : { opacity: fade }} aria-hidden>
          <motion.div style={reduced ? {} : { rotateX: tilt, rotateZ: angle, z: depth }} />
        </motion.div>
        <motion.div className="stage-title" style={reduced ? {} : { y: labelY }}>
          <p className="label">360° product view</p>
          <h2 className="display">Jewellery <em>in motion.</em></h2>
        </motion.div>
        <motion.div className="ring-wrap" style={reduced ? {} : { scale }}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div className="jewel-enter" key={piece}
              initial={{ opacity: 0, rotate: -16, scale: .78 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 14, scale: .87 }}
              transition={{ duration: .65, ease: EASE_LUXE }}>
              {nearby && <Turntable piece={pieces[piece]} rotation={rotation} reduced={reduced} />}
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="ring-foot">
          <p aria-live="polite">{pieces[piece].label}</p>
          <span className="label"><ArrowsClockwiseIcon size={18} aria-hidden />Drag to rotate</span>
          <div className="slide-controls" role="group" aria-label="Ring designs">
            <span className="label">0{piece + 1} / 0{pieces.length}</span>
            <button type="button" aria-label="Previous ring" onClick={() => change(-1)}><ArrowLeftIcon /></button>
            <button type="button" aria-label="Next ring" onClick={() => change(1)}><ArrowRightIcon /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
