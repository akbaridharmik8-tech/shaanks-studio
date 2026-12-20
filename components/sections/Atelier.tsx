"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { works, workStill } from "@/lib/site";
import { useMedia } from "../ui/useMedia";
import { scrollToY } from "../ui/scrollTo";
import WorkImage from "../ui/WorkImage";
import WorkViewer from "./WorkViewer";

const last = works.length - 1;

function Print({ index, position, selected, open }: {
  index: number; position: MotionValue<number>; selected: boolean; open: () => void;
}) {
  const work = works[index];
  const distance = useTransform(position, current => {
    const delta = index - current;
    return delta - Math.round(delta / works.length) * works.length;
  });
  const x = useTransform(distance, d => `${d * 117}%`);
  const rotateY = useTransform(distance, [-1.6, 0, 1.6], [-31, 0, 31]);
  const z = useTransform(distance, d => -Math.min(Math.abs(d), 3) * 180);
  const zIndex = useTransform(distance, d => 50 - Math.round(Math.abs(d) * 10));
  const opacity = useTransform(distance, [-3, -1, 0, 1, 3], [0, .77, 1, .77, 0]);
  return (
    <motion.button type="button" className="print" style={{ x, rotateY, z, zIndex, opacity }} tabIndex={selected ? 0 : -1}
      aria-label={`Open ${work.title}`} onClick={open}>
      <span className="absolute inset-0"><WorkImage src={workStill(work)} alt={work.alt} sizes="(max-width: 740px) 80vw, 43vw" /></span>
      <span className="print-arrow"><ArrowUpRightIcon size={22} aria-hidden /></span>
    </motion.button>
  );
}

export default function Atelier() {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const manual = useMedia("(prefers-reduced-motion: reduce), (max-height: 580px)");
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scrollIndex = useTransform(scrollYProgress, [0.025, .975], [0, last]);
  const manualIndex = useMotionValue(0);
  const position = manual ? manualIndex : scrollIndex;
  useEffect(() => setActive(Math.round(position.get())), [position]);
  useMotionValueEvent(position, "change", value => setActive(Math.round(value)));

  function step(direction: number) {
    const target = Math.max(0, Math.min(last, active + direction));
    if (manual) return manualIndex.set(target);
    const el = ref.current!;
    const distance = el.offsetHeight - stage.current!.offsetHeight;
    const progress = .025 + .95 * (target / last);
    scrollToY(lenis, el.offsetTop + progress * distance, .75);
  }
  return (
    <>
      <section id="work" ref={ref} aria-label="Selected work" className="collection border-t border-line-light">
        <div className="collection-stage" id="atelier" ref={stage}>
          <div className="container-x flex items-center justify-between">
            <h2 className="display">Selected <em>work</em></h2>
            <div className="flex gap-2">
              <button type="button" className="circle-button" aria-label="Previous work" disabled={!active} onClick={() => step(-1)}><ArrowLeftIcon size={20} /></button>
              <button type="button" className="circle-button" aria-label="Next work" disabled={active === last} onClick={() => step(1)}><ArrowRightIcon size={20} /></button>
            </div>
          </div>
          <div className="prints" onTouchStart={e => { startX.current = e.touches[0].clientX; }}
            onTouchEnd={e => {
              const dx = e.changedTouches[0].clientX - startX.current;
              if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
            }}>
            {works.map((w, i) => <Print key={w.slug} index={i} position={position} selected={i === active} open={() => setViewer(i)} />)}
          </div>
          <div className="container-x work-caption">
            <span className="label text-taupe">0{active + 1} / 0{works.length}</span>
            <button className="display" type="button" onClick={() => setViewer(active)} aria-live="polite">{works[active].title} <ArrowUpRightIcon weight="light" aria-hidden /></button>
            <span className="text-sm text-taupe">{works[active].service}</span>
          </div>
        </div>
      </section>
      <WorkViewer index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />
    </>
  );
}
