"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { MotionConfig, motion, useScroll } from "motion/react";
import { useMedia } from "./useMedia";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const finePointer = useMedia("(pointer: fine)");
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      {!reduced && <motion.div className="reading-progress" aria-hidden style={{ scaleX: scrollYProgress }} />}
      {!reduced && finePointer && <ReactLenis root options={{ lerp: 0.105, anchors: true }} />}
      {children}
    </MotionConfig>
  );
}
