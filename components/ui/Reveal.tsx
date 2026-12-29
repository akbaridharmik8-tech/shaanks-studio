"use client";

import type { CSSProperties } from "react";

export const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

/** Use native scroll timelines with a visible fallback. */
export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const Tag = as;
  return (
    <Tag
      className={`scroll-reveal ${className ?? ""}`}
      style={{ "--rise": y + "px", "--delay": delay + "s" } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * Headline whose lines slide up from behind a mask, one after another.
 */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  animateOnMount = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  animateOnMount?: boolean;
}) {
  return (
    <span className={`block ${className ?? ""}`}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
          <span className={`block ${animateOnMount ? "line-intro" : "scroll-reveal"} ${lineClassName ?? ""}`}
            style={{ "--rise": "105%", "--delay": delay + i * .09 + "s" } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Small uppercase label with a hairline rule, used to open each section. */
export function SectionLabel({ no, children, dark = false }: { no: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`label flex items-center gap-4 ${dark ? "text-champagne" : "text-taupe"}`}>
      <span>{no}</span>
      <span className={`h-px w-10 ${dark ? "bg-champagne/50" : "bg-taupe/40"}`} />
      <span>{children}</span>
    </div>
  );
}
