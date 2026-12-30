"use client";

import { ArrowLeftIcon, ArrowRightIcon, MagnifyingGlassMinusIcon, MagnifyingGlassPlusIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { works, workStill, type Work } from "@/lib/site";
import { Wordmark } from "../ui/Wordmark";
import { numberLabel, photo, useSwipe } from "./PortfolioMedia";
import s from "./Portfolio.module.css";

type Props = {
  photos?: string[];
  projects?: Work[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

export default function WorkViewer({ photos, projects = works, index, onIndex, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [broken, setBroken] = useState(false);
  const drag = useRef<{x: number; y: number; left: number; top: number} | null>(null);
  const moved = useRef(false);
  const items = photos ?? projects;
  const count = items.length;
  const work = photos ? undefined : projects[index];
  const preview = (i: number) => photos ? photo(photos[i], 480) : workStill(projects[i]);
  const image = photos ? photo(photos[index], 1600) : preview(index);
  const video = work?.media.type === "video" ? work.media : undefined;
  const noun = photos ? "photograph" : "project";

  function change(i: number) {
    drag.current = null;
    setZoom(false);
    setBroken(false);
    onIndex((i + count) % count);
  }
  const swipe = useSwipe(step => change(index + step));

  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, []);

  useEffect(() => {
    const rail = strip.current!;
    const active = rail.children[index] as HTMLElement;
    rail.scrollLeft = active.offsetLeft - (rail.clientWidth - active.clientWidth) / 2;
  }, [index]);

  function centre(canvas: HTMLElement) {
    canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
    canvas.scrollTop = (canvas.scrollHeight - canvas.clientHeight) / 2;
  }

  function magnify() {
    const canvas = dialog.current?.querySelector<HTMLElement>("[data-zoom]");
    if (!zoom && canvas) {
      requestAnimationFrame(() => centre(canvas));
    }
    setZoom(!zoom);
  }

  return (
    <dialog ref={dialog} className={s.viewer} data-lenis-prevent
      aria-label={photos ? "Photography viewer" : "Our work"}
      onCancel={e => { e.preventDefault(); if (zoom) setZoom(false); else onClose(); }}
      onKeyDown={e => {
        if (zoom) return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          change(index + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}>
      <img key={image} className={s.haze} alt="" src={preview(index)} />
      <div className={s.top}>
        <Wordmark />
        <span className="label" aria-live="polite" aria-atomic="true">
          {numberLabel(index + 1)} / {numberLabel(count)}
        </span>
        <div>
          {!video && !broken && <button aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={magnify}>
            {zoom ? <MagnifyingGlassMinusIcon /> : <MagnifyingGlassPlusIcon />}
          </button>}
          <button aria-label="Close" autoFocus onClick={onClose}><XIcon /></button>
        </div>
      </div>
      <div className={s.stage}>
        <div key={image} className={s.canvas} data-zoom={zoom} {...(zoom ? {} : swipe)}
          onPointerDown={e => {
            moved.current = false;
            const el = e.currentTarget;
            if (!zoom || e.pointerType !== "mouse") return;
            drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop };
            el.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e => {
            if (!drag.current) return;
            const { x, y, left, top } = drag.current;
            if (Math.hypot(e.clientX - x, e.clientY - y) > 4) moved.current = true;
            e.currentTarget.scrollLeft = left + x - e.clientX;
            e.currentTarget.scrollTop = top + y - e.clientY;
          }}
          onLostPointerCapture={() => { drag.current = null; }}
          onClick={() => { if (!moved.current && !video && !broken) magnify(); }}>
          {broken ? <p role="status">This image is unavailable. Try another frame.</p> :
            video ? <video src={video.src} poster={video.poster} autoPlay muted loop playsInline /> :
            <img src={image} alt={work?.alt ?? "Jewellery editorial photograph " + (index + 1)}
              draggable={false} referrerPolicy="no-referrer" fetchPriority="high"
              onLoad={e => {
                const img = e.currentTarget;
                img.style.setProperty("--ratio", String(img.naturalWidth / img.naturalHeight));
                if (zoom && img.parentElement) centre(img.parentElement);
              }}
              onError={e => {
                if (e.currentTarget.src !== new URL(preview(index), document.baseURI).href) e.currentTarget.src = preview(index);
                else setBroken(true);
              }} />}
        </div>
        {count > 1 && <>
          <button className={s.prev} aria-label={"Previous " + noun} onClick={() => change(index - 1)}><ArrowLeftIcon /></button>
          <button className={s.next} aria-label={"Next " + noun} onClick={() => change(index + 1)}><ArrowRightIcon /></button>
        </>}
      </div>
      {work && !zoom && <div className={s.caption}>
        <div><span className="label">{work.service} · Concept</span><h2 className="display">{work.title}</h2></div>
        <p>{work.description}</p>
      </div>}
      <div ref={strip} role="group" aria-label={"Choose a " + noun} className={s.strip}>
        {items.map((item, i) => (
          <button key={typeof item === "string" ? item : item.slug} onClick={() => change(i)}
            aria-current={index === i} aria-label={"Show " + (typeof item === "string" ? "photograph " + (i + 1) : item.title)}>
            <img src={preview(i)} alt="" loading="lazy" referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>
    </dialog>
  );
}
