"use client";

import { cubicBezier, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useMedia } from "../ui/useMedia";
import { SectionLabel } from "@/components/ui/Reveal";

const TEXT =
  "A diamond catches the light with the slightest turn. At our Mumbai studio, we photograph and film jewellery so you can see that moment on screen.";
const ACCENT = new Set(["light", "moment"]);

// Each word lights up from ~30% to full as it crosses the trigger line, on the base curve.
const EASE = cubicBezier(0.22, 1, 0.36, 1);

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start, start + 2 / total], [0.3, 1], { ease: EASE });
  const bare = word.replace(/[^a-z]/gi, "").toLowerCase();
  return (
    <motion.span style={{ opacity }} className={ACCENT.has(bare) ? "text-[var(--metal)] italic" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const turn = useTransform(scrollYProgress, [0, 1], [-28, 32]);
  const y = useTransform(scrollYProgress, [0, 1], [74, -68]);
  return (
    <section id="studio" className="section story relative overflow-clip border-t border-line-light">
      <motion.img alt="" src="/images/hero/facet-52.webp" loading="lazy" style={reduced ? {} : { y, rotate: turn }} className="studio-gem" />
      <div className="container-x relative flex flex-col items-center text-center">
        <SectionLabel no="01">The studio</SectionLabel>
        <p ref={ref} className="display display-lg mt-10 max-w-[18em] leading-[1.08]">
          {reduced
            ? words.map((w, i) => {
                const bare = w.replace(/[^a-z]/gi, "").toLowerCase();
                return (
                  <span key={i} className={ACCENT.has(bare) ? "text-[var(--metal)] italic" : undefined}>
                    {w}{" "}
                  </span>
                );
              })
            : words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
        </p>
      </div>
    </section>
  );
}
