"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, PauseIcon, PlayIcon,
} from "@phosphor-icons/react/dist/ssr";
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useMedia } from "../ui/useMedia";
import HeroCopy from "./hero/HeroCopy";
import { site } from "@/lib/site";
import { images } from "@/lib/images";
import PortraitWall from "./hero/PortraitWall";
import dynamic from "next/dynamic";
const Showreel = dynamic(() => import("./hero/Showreel"));

const total = images.carousel.length;
const formatNumber = (value: number) => String(value).padStart(2, "0");
const spring = { stiffness: 68, damping: 18 };

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const [paused, setPaused] = useState(false);
  const [reel, setReel] = useState(false);
  const [{ index, direction }, setFrame] = useState({ index: 0, direction: 1 });
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  const playing = visible && !paused && !reduced && inView && !reel;

  function change(step: number) {
    setFrame(current => ({ index: (current.index + step + total) % total, direction: step }));
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => change(1), 5200);
    return () => window.clearTimeout(timer);
  }, [index, playing]);

  const touch = useRef([0, 0]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  useEffect(() => {
    if (!playing) { pointerX.set(0); pointerY.set(0); }
  }, [playing, pointerX, pointerY]);
  const rotateY = useSpring(pointerX, spring);
  const rotateX = useSpring(pointerY, spring);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const wallY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const wallScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const cardScale = useTransform(scrollYProgress, [0, .85], [1, .82]);

  return (
    <>
      <section ref={section} id="top" className="hero" aria-label={`${site.brand} Studio`}
        aria-roledescription="carousel" data-playing={playing}
        onPointerMove={e => {
          if (e.pointerType !== "mouse" || !playing) return;
          pointerX.set((e.clientX / window.innerWidth - .5) * 8);
          pointerY.set((.5 - e.clientY / window.innerHeight) * 7);
        }}
        onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }}
        onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - touch.current[0];
          const dy = e.changedTouches[0].clientY - touch.current[1];
          if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) change(dx < 0 ? 1 : -1);
        }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            change(e.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <motion.div className="hero-backdrop" style={reduced ? {} : { y: wallY, scale: wallScale }}>
          <PortraitWall index={index} direction={direction} reduced={reduced} />
        </motion.div>

        <motion.div className="hero-glass" style={reduced ? {} : {
          transformPerspective: 1400, rotateY, rotateX, scale: cardScale,
        }}>
          <HeroCopy>
            <a className="brief-link" href="#contact">Start a project <ArrowUpRightIcon aria-hidden /></a>
          </HeroCopy>
        </motion.div>

        <div className="hero-foot">
          <button type="button" className="watch" onClick={() => setReel(true)} aria-label="Play showreel">
            <span><PlayIcon weight="fill" aria-hidden /></span> Showreel <small>00:18</small>
          </button>
          <a href="#studio" className="hero-scroll label">Scroll to explore <ArrowDownIcon aria-hidden /></a>
          <div className="slide-controls" role="group" aria-label="Portrait carousel">
            <span className="slide-count label" aria-hidden>
              {formatNumber(index + 1)} <i /> {formatNumber(total)}
            </span>
            <span className="sr-only" aria-live={playing ? "off" : "polite"} aria-atomic="true">
              {index + 1} of {total}. {images.carousel[index].alt}
            </span>
            <button type="button" aria-label="Previous photograph" onClick={() => change(-1)}><ArrowLeftIcon /></button>
            {!reduced && (
              <button type="button" className="toggle-slides" aria-label={paused ? "Play carousel" : "Pause carousel"}
                onClick={() => setPaused(current => !current)}>
                {paused ? <PlayIcon weight="fill" /> : <PauseIcon weight="fill" />}
              </button>
            )}
            <button type="button" aria-label="Next photograph" onClick={() => change(1)}><ArrowRightIcon /></button>
          </div>
        </div>
      </section>
      {reel && <Showreel close={() => setReel(false)} />}
    </>
  );
}
