"use client";

import type { ReactNode } from "react";
import { useMedia } from "@/components/ui/useMedia";
import { Glint } from "@/components/ui/Wordmark";

export default function HeroCopy({ children }: { children: ReactNode }) {
  const lens = useMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  return (
    <div className="hero-copy">
      {lens && <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <filter id="hero-lens" x="0" y="0" width="1" height="1" filterUnits="objectBoundingBox"
            primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
            <feImage href="/images/hero/glass-lens.png" x="0" y="0" width="1" height="1"
              preserveAspectRatio="none" result="lens" />
            <feDisplacementMap in="SourceGraphic" in2="lens" xChannelSelector="R" yChannelSelector="G" scale=".38" result="glass" />
            <feDisplacementMap in="SourceGraphic" in2="lens" xChannelSelector="R" yChannelSelector="G" scale=".71" result="reflection" />
            <feColorMatrix in="lens" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0" result="rim" />
            <feComposite in="reflection" in2="rim" operator="in" result="shine" />
            <feBlend in="glass" in2="shine" mode="screen" />
          </filter>
        </defs>
      </svg>}
      <p className="label"><Glint /> Creative &amp; digital agency</p>
      <h1 className="display hero-directory">
        <span><a href="#service-01">Marketing,</a></span>{" "}
        <span><a href="#service-02">websites</a> &amp;</span>{" "}
        <span><a href="#service-03">photoshoots</a> for</span>{" "}
        <span><em>jewellery brands.</em></span>
      </h1>
      {children}
    </div>
  );
}
