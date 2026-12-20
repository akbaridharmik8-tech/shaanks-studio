"use client";

import { Glint } from "@/components/ui/Wordmark";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { type MotionValue, useMotionValueEvent } from "motion/react";

export const pieces = [
  { id: "solitaire", label: "Pavé diamond solitaire in yellow gold" },
  { id: "emerald", label: "Emerald and diamond halo in white gold" },
  { id: "rose", label: "Ruby cluster in rose gold" },
];

const FRAMES = 96;
const PER_SHEET = 8;
const wrap = (n: number, count: number) => ((n % count) + count) % count;

/**
 * Each transparent sheet holds eight ray-traced views, four across.
 * Keep just the current neighbourhood decoded. The poster stays visible
 * until a new angle has actually arrived, including on slow connections.
 */
function createPlayer(canvas: HTMLCanvasElement, base: string) {
  const ctx = canvas.getContext("2d");
  const sheets = new Map<number, HTMLImageElement>();
  let last = 0;
  let target = 0;
  let drawn = 0;

  function draw() {
    if (!ctx || drawn === target) return;
    if (!target) {
      canvas.style.opacity = "0";
    } else {
      const image = sheets.get(Math.floor(target / PER_SHEET));
      if (!image?.complete || !image.naturalWidth) return;
      const size = image.naturalWidth / 4;
      const tile = target % PER_SHEET;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, tile % 4 * size, Math.floor(tile / 4) * size, size, size, 0, 0, canvas.width, canvas.height);
      canvas.style.opacity = "1";
    }
    canvas.parentElement?.toggleAttribute("data-rotated", !!target);
    drawn = target;
  }

  function load(index: number) {
    const key = wrap(index, FRAMES / PER_SHEET);
    if (sheets.has(key)) return;
    const img = new window.Image();
    sheets.set(key, img);
    img.onload = draw;
    img.onerror = () => sheets.delete(key);
    img.src = base + key + ".webp";
  }

  function release(key: number) {
    const img = sheets.get(key)!;
    img.onload = img.onerror = null;
    if (!img.complete) img.removeAttribute("src");
    sheets.delete(key);
  }

  return {
    seek(position: number) {
      const next = Math.round(position);
      const direction = Math.sign(next - last) || 1;
      last = next;
      target = wrap(next, FRAMES);
      const index = Math.floor(target / PER_SHEET);
      for (const key of sheets.keys()) {
        const distance = Math.abs(index - key);
        if (Math.min(distance, FRAMES / PER_SHEET - distance) > 2) release(key);
      }
      load(index);
      load(index + direction);
      draw();
    },
    destroy() { sheets.forEach((_, key) => release(key)); },
  };
}

type Props = { piece: typeof pieces[number]; rotation: MotionValue<number>; reduced: boolean };

export default function Turntable({ piece, rotation, reduced }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<ReturnType<typeof createPlayer> | null>(null);
  const drag = useRef<{ start: number; offset: number } | null>(null);
  const offset = useRef(0);
  const [angle, setAngle] = useState(0);
  const base = `/images/hero/${piece.id}/`;

  useEffect(() => {
    const el = canvas.current!;
    const instance = createPlayer(el, base);
    player.current = instance;
    if (!reduced || offset.current) instance.seek(offset.current + (reduced ? 0 : rotation.get()));
    return () => {
      instance.destroy();
      el.style.opacity = "0";
      el.parentElement?.removeAttribute("data-rotated");
      player.current = null;
    };
  }, [base, rotation, reduced]);

  useMotionValueEvent(rotation, "change", value => {
    if (!reduced) player.current?.seek(offset.current + value);
  });

  function turn(value: number) {
    offset.current = value;
    setAngle(Math.round(wrap(value, FRAMES) * 360 / FRAMES) % 360);
    player.current?.seek(value + (reduced ? 0 : rotation.get()));
  }

  return (
    <div
      className="turntable"
      role="slider"
      aria-label={`Rotate ${piece.label}`}
      aria-valuenow={angle}
      aria-valuetext={`${angle} degrees`}
      aria-valuemin={0}
      aria-valuemax={359}
      tabIndex={0}
      onKeyDown={event => {
        const step = { ArrowRight: 4, ArrowLeft: -4, ArrowDown: -4, ArrowUp: 4 }[event.key];
        if (step || event.key === "Home" || event.key === "End") {
          event.preventDefault();
          turn(step ? offset.current + step : event.key === "Home" ? 0 : FRAMES - 1);
        }
      }}
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { start: event.clientX, offset: offset.current };
      }}
      onPointerMove={event => {
        if (!drag.current || !event.isPrimary) return;
        const travel = (event.clientX - drag.current.start) / event.currentTarget.clientWidth;
        turn(drag.current.offset + travel * FRAMES);
      }}
      onLostPointerCapture={() => { drag.current = null; }}
    >
      <Image src={base + "poster.webp"} alt={piece.label} fill unoptimized loading="eager" fetchPriority="high" draggable={false} />
      <canvas aria-hidden ref={canvas} width="768" height="768" />
      <span className="flash"><Glint /></span>
      <span className="flash"><Glint /></span>
    </div>
  );
}
