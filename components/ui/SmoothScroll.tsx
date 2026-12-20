"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { MotionConfig } from "motion/react";
import { useMedia } from "./useMedia";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  return (
    <MotionConfig reducedMotion="user">
      {!reduced && <ReactLenis root options={{ lerp: 0.105, anchors: true }} />}
      {children}
    </MotionConfig>
  );
}
