"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRightIcon, ArrowLeftIcon, ArrowRightIcon, ArrowsOutSimpleIcon, ImagesIcon, SquaresFourIcon } from "@phosphor-icons/react/dist/ssr";
import { numberLabel, photo, useSwipe } from "./PortfolioMedia";
import s from "./Portfolio.module.css";
import initial from "@/lib/gallery.json";
import { images } from "@/lib/images";

const localPhotos = images.portfolio.map(item => item.src);

const manifest = "https://raw.githubusercontent.com/akbaridharmik8-tech/shaanks-studio/main/lib/gallery.json";
const WorkViewer = dynamic(() => import("./WorkViewer"));

export default function DriveGallery({ full }: { full: boolean }) {
  const [ready, setReady] = useState(full);
  const [ids, setIds] = useState(initial);
  const [failed, setFailed] = useState<string[]>([]);
  const [current, setCurrent] = useState(initial[0]);
  const [grid, setGrid] = useState(false);
  const [viewer, open] = useState<string[] | null>(null);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    let nearby = false;
    async function refresh() {
      if (!nearby || document.hidden || viewer) return;
      try {
        const response = await fetch(manifest, { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data) && data.every(id => typeof id === "string" && /^[\w-]{10,100}$/.test(id))) {
          const next = [...new Set<string>(data)];
          if (next.join() !== ids.join()) {
            setIds(next);
            setFailed([]);
          }
        }
      } catch { /* Keep the last available list when the network is offline. */ }
    }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) { setReady(true); refresh(); }
    }, { rootMargin: "600px" });
    if (section.current) observer.observe(section.current);
    function retry() {
      if (!nearby || document.hidden || viewer) return;
      setFailed([]);
      refresh();
    }
    const timer = setInterval(retry, 300000);
    window.addEventListener("online", retry);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      controller.abort();
      clearInterval(timer);
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [viewer, ids]);

  // Keep the viewer usable when a network blocks Drive. An intentionally empty folder stays empty.
  const available = ids.filter(id => !failed.includes(id));
  const photos = available.length || !ids.length ? available : localPhotos.filter(path => !failed.includes(path));
  const count = photos.length;
  const index = Math.max(0, photos.indexOf(current));
  const move = (step: number) => setCurrent(photos[(index + step + count) % count]);
  const swipe = useSwipe(move);
  const offsets = [-2, -1, 0, 1, 2].filter(n => n >= -Math.floor((count - 1) / 2) && n <= Math.floor(count / 2));
  function show(id: string) {
    setCurrent(id);
    open(photos);
  }
  function focusCurrent() {
    requestAnimationFrame(() => section.current?.querySelector<HTMLButtonElement>('[data-slot="0"]')?.focus({ preventScroll: true }));
  }
  function skip(id: string) {
    setFailed(prev => prev.includes(id) ? prev : [...prev, id]);
  }

  function retrySmall(img: HTMLImageElement, id: string) {
    img.style.opacity = "0";
    const small = new URL(photo(id, 480), document.baseURI).href;
    if (img.src !== small) img.src = small;
    else skip(id);
  }

  if (!full && !count) return <section ref={section} id="photography" />;

  const tiles = (
    <div className={full ? s.grid : "photo-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6"}>
      {photos.slice(0, full ? count : 3).map((id, i) => (
        <button key={id} type="button" aria-haspopup="dialog" className={s.tile}
          onClick={() => show(id)}>
          {!ready && <noscript><img src={photo(id, 480)} alt={"Jewellery editorial photograph " + (i + 1)} /></noscript>}
          {ready && <img src={photo(id, 480)} srcSet={photo(id, 480) + " 480w, " + photo(id, 960) + " 960w"}
            sizes={i === 0 && !full ? "(max-width:767px) 92vw, 32vw" : "(max-width:767px) 48vw, 32vw"}
            width="480" height="480" alt={"Jewellery editorial photograph " + (i + 1)} loading="lazy"
            referrerPolicy="no-referrer" onError={() => skip(id)} />}
          <span className={s.expand}><ArrowsOutSimpleIcon aria-hidden /></span>
        </button>
      ))}
    </div>
  );

  return (
    <section ref={section} id="photography" aria-label="Jewellery photography"
      className={full ? s.collection : "container-x section border-t border-line-light scroll-mt-20"}>
      {full ? (
        <>
          {!grid && count > 0 && <img className={s.haze} key={photos[index]} src={photo(photos[index], 480)} alt="" />}
          <div className={s.heading}>
            <h1 className="display">Jewellery <em>portfolio.</em></h1>
            {count > 0 && <button className={s.toggle} onClick={() => setGrid(!grid)}>
              {grid ? <ImagesIcon aria-hidden /> : <SquaresFourIcon aria-hidden />}
              {grid ? "Carousel" : "View grid"}
            </button>}
          </div>
          {count > 0 && (grid ? tiles : (
            <div className={s.deck} aria-roledescription="carousel" role="group" aria-label="Photographs"
              {...swipe} onKeyDown={e => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  move(e.key === "ArrowLeft" ? -1 : 1);
                  focusCurrent();
                }
              }}>
              {offsets.map(offset => {
                const i = (index + offset + count) % count;
                const id = photos[i];
                return (
                  <button type="button" className={s.slide} key={id} data-slot={offset}
                    aria-label={(offset ? "Select photograph " : "Enlarge photograph ") + (i + 1)}
                    aria-haspopup={offset ? undefined : "dialog"}
                    tabIndex={offset ? -1 : 0}
                    onClick={() => offset ? setCurrent(id) : show(id)}>
                    <img src={photo(id, Math.abs(offset) === 2 ? 480 : 960)} alt={"Jewellery editorial photograph " + (i + 1)}
                      fetchPriority={offset ? "auto" : "high"} draggable={false} referrerPolicy="no-referrer"
                      onLoad={e => { e.currentTarget.style.opacity = ""; }}
                      ref={img => {
                        // The first image request can fail before React attaches onError.
                        if (img?.complete && !img.naturalWidth) retrySmall(img, id);
                      }}
                      onError={e => retrySmall(e.currentTarget, id)} />
                    <span className={s.expand}><ArrowsOutSimpleIcon aria-hidden /></span>
                  </button>
                );
              })}
            </div>
          ))}
          {!count && failed.length > 0 && <p className="container-x my-8 text-center">Photography is temporarily unavailable. Explore the concepts below.</p>}
          <div className={s.bar}>
            <span className="label">{count ? numberLabel(count) + (count === 1 ? " photograph" : " photographs") : "Portfolio"}</span>
            {!grid && count > 1 && <div className={s.controls}>
              <button onClick={() => move(-1)} aria-label="Previous photograph"><ArrowLeftIcon /></button>
              <span aria-live="polite" aria-atomic="true">{numberLabel(index + 1)} <i><b style={{transform: "scaleX(" + ((index + 1) / count) + ")"}} /></i> {numberLabel(count)}</span>
              <button onClick={() => move(1)} aria-label="Next photograph"><ArrowRightIcon /></button>
            </div>}
            <a href="#work">Concept projects <ArrowDownRightIcon aria-hidden /></a>
          </div>
        </>
      ) : count > 0 && (
        <>
          <h2 className="display display-xl mb-10">Jewellery <em>photography.</em></h2>
          {tiles}
          <div className="mt-8 text-center">
            <a href="/portfolio#photography" className="btn btn-primary">View all {count} {count === 1 ? "photograph" : "photographs"}</a>
          </div>
        </>
      )}
      {viewer && <WorkViewer photos={viewer} index={Math.max(0, viewer.indexOf(current))}
        onIndex={i => setCurrent(viewer[i])} onClose={() => { open(null); if (full && !grid) focusCurrent(); }} />}
    </section>
  );
}
