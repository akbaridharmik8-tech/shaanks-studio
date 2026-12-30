"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { images } from "@/lib/images";
import styles from "./process.module.css";

const shots = [
  { name: "Portrait", photo: images.carousel[6] },
  { name: "Ring detail", photo: images.carousel[2] },
  { name: "Full look", photo: images.carousel[4] },
];

export default function ShotViewer() {
  const [index, setIndex] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);

  function move(by: number) {
    setIndex(current => (current + by + shots.length) % shots.length);
  }

  return (
    <figure className={styles.viewer} aria-label="Bridal shoot" aria-roledescription="carousel"
      onTouchStart={e => {
        const touch = e.touches[0];
        start.current = e.touches.length === 1 && !(e.target as Element).closest("button")
          ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={e => {
        if (!start.current) return;
        const dx = e.changedTouches[0].clientX - start.current.x;
        const dy = e.changedTouches[0].clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
      }}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}>
      {shots.map(({ photo }, i) =>
        <Image key={photo.src} src={photo.src.replace(".webp", "-960.avif")} alt={photo.alt}
          aria-hidden={i !== index} fill sizes="(max-width: 760px) 90vw, 45vw"
          style={{ objectPosition: photo.focus }} />)}
      <figcaption>
        <span aria-live="polite" aria-atomic="true">
          <span className="label">0{index + 1} / 0{shots.length}</span>{shots[index].name}
        </span>
        <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}><ArrowLeftIcon /></button>
        <button type="button" aria-label="Next photograph" onClick={() => move(1)}><ArrowRightIcon /></button>
      </figcaption>
    </figure>
  );
}
