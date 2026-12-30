"use client";

import { useEffect, useRef, useState } from "react";
import initial from "@/lib/gallery.json";

const manifest = "https://raw.githubusercontent.com/akbaridharmik8-tech/shaanks-studio/main/lib/gallery.json";
const photo = (id: string, width: number) => "https://lh3.googleusercontent.com/d/" + id + "=w" + width + "-rw";

export default function DriveGallery({ full }: { full: boolean }) {
  const [ready, setReady] = useState(false);
  const [ids, setIds] = useState(initial);
  const [failed, setFailed] = useState<string[]>([]);
  const [selected, select] = useState<string | null>(null);
  const [limit, setLimit] = useState(9);
  const dialog = useRef<HTMLDialogElement>(null);

  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    let nearby = false;
    async function refresh() {
      if (!nearby || document.hidden || dialog.current?.open) return;
      try {
        const response = await fetch(manifest, { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (Array.isArray(data) && data.every(id => typeof id === "string" && /^[\w-]{10,100}$/.test(id))) {
          setIds([...new Set<string>(data)]);
          setFailed([]);
        }
      } catch { /* Keep the last available list when the network is offline. */ }
    }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      if (nearby) { setReady(true); refresh(); }
    }, { rootMargin: "600px" });
    if (section.current) observer.observe(section.current);
    const timer = setInterval(refresh, 300000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer.disconnect();
      controller.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const photos = ids.filter(id => !failed.includes(id));
  const index = selected ? photos.indexOf(selected) : -1;
  const move = (step: number) => select(photos[(index + step + photos.length) % photos.length]);
  if (!photos.length) return <section ref={section} id="photography" />;

  return (
    <section ref={section} id="photography" className="container-x section border-t border-line-light scroll-mt-20">
      <h2 className="display display-xl mb-10">Jewellery <em>photography.</em></h2>
      <div className="photo-grid grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        {photos.slice(0, full ? limit : 3).map((id, i) => (
          <button key={id} type="button" aria-haspopup="dialog" className="group aspect-[4/5] overflow-hidden rounded-md bg-onyx/10"
            onClick={() => { select(id); dialog.current?.showModal(); }}>
            {!ready && <noscript><img src={photo(id, 480)} alt={"Jewellery editorial photograph " + (i + 1)} className="h-full w-full object-cover" /></noscript>}
            {ready && <img src={photo(id, 480)} srcSet={photo(id, 480) + " 480w, " + photo(id, 960) + " 960w"}
              sizes={i === 0 ? "(max-width:767px) 92vw, 32vw" : "(max-width:767px) 48vw, 32vw"} width="480" height="600"
              alt={"Jewellery editorial photograph " + (i + 1)} loading="lazy" referrerPolicy="no-referrer"
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
              onError={() => setFailed(prev => [...prev, id])} />}
          </button>
        ))}
      </div>
      <div className="mt-8 text-center">
        {!full ? <a href="/portfolio#photography" className="btn btn-primary">View all {photos.length} {photos.length === 1 ? "photograph" : "photographs"}</a>
          : limit < photos.length && <button className="btn btn-primary" onClick={() => setLimit(limit + 9)}>Show more photographs</button>}
      </div>
      <dialog ref={dialog} aria-label="Photography viewer" data-lenis-prevent
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink p-4 text-ivory open:flex"
        onClose={() => select(null)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}>
        <div className="flex items-center justify-between">
          <span className="label tabular-nums" aria-live="polite">{index + 1} / {photos.length}</span>
          <button className="p-3" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {selected && <img key={selected} src={photo(selected, 1600)} referrerPolicy="no-referrer"
          alt={"Jewellery editorial photograph " + (index + 1)} className="min-h-0 w-full flex-1 object-contain"
          onError={event => {
            const fallback = photo(selected, 480);
            if (event.currentTarget.src !== fallback) event.currentTarget.src = fallback;
          }} />}
        <div className="flex justify-center gap-10">
          <button className="p-3" onClick={() => move(-1)}>← Previous</button>
          <button className="p-3" onClick={() => move(1)}>Next →</button>
        </div>
      </dialog>
    </section>
  );
}
