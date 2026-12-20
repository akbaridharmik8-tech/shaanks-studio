"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { scrollToY } from "../ui/scrollTo";
import { services } from "@/lib/site";
import { EASE_LUXE, SectionLabel } from "@/components/ui/Reveal";
import { SampleTag } from "@/components/ui/Sample";
import { useMedia } from "@/components/ui/useMedia";
import WorkImage from "@/components/ui/WorkImage";

type Service = (typeof services)[number];

function Gallery({ service }: { service: Service }) {
  return (
    <motion.div className={`service-art ${service.layout}`}
      initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: .18 } }}>
      {service.shots.map((shot, i) => (
        <motion.div key={shot.src} className="service-shot"
          variants={{
            hidden: { opacity: 0, rotateX: -15, y: 32 },
            show: { opacity: 1, rotateX: 0, y: 0, transition: { delay: i * .05, duration: .75, ease: EASE_LUXE } },
          }}>
          <WorkImage src={shot.src} alt={shot.alt ?? ""} sizes="(min-width: 900px) 28vw, 56vw" />
        </motion.div>
      ))}
    </motion.div>
  );
}

export default function ServiceJourney() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const lenis = useLenis();
  const service = services[active];
  const mobile = useMedia("(max-width: 899px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, .5, 1], [-18, 0, 15]);
  const y = useTransform(scrollYProgress, [0, 1], [75, -75]);

  useEffect(() => {
    function openHash() {
      const index = services.findIndex(s => window.location.hash === "#service-" + s.no);
      if (index >= 0) { setActive(index); setExpanded(true); }
    }
    openHash();
    window.addEventListener("hashchange", openHash);
    return () => window.removeEventListener("hashchange", openHash);
  }, []);

  return (
    <section ref={ref} id="services" className="section border-t border-line-light">
      <div className="container-x service-grid">
        <div className="service-visual">
          {!mobile && (
            <motion.div style={reduced ? {} : { rotateY: tilt, y }}>
              <AnimatePresence mode="wait"><Gallery service={service} key={service.no} /></AnimatePresence>
            </motion.div>
          )}
        </div>
        <div>
          <SectionLabel no="02">Services</SectionLabel>
          <h2 className="display display-xl mt-5 mb-10">What we <em>do.</em></h2>
          {services.map((s, i) => {
            const selected = expanded && i === active;
            return (
              <article key={s.no} className="service-row" id={`service-${s.no}`}>
                <h3>
                  <button type="button" onClick={event => {
                    setActive(i);
                    setExpanded(!selected);
                    const button = event.currentTarget;
                    if (mobile && !selected) requestAnimationFrame(() => {
                      scrollToY(lenis, window.scrollY + button.getBoundingClientRect().top - 82, .55);
                    });
                  }}
                    aria-expanded={selected} aria-controls={`details-${s.no}`}>
                    <span className="text-xs text-taupe">{s.no}</span>
                    <span className="display">{s.title}</span>
                    <PlusIcon aria-hidden weight="light" size={24} />
                  </button>
                </h3>
                <div id={`details-${s.no}`} hidden={!selected}>
                  {selected && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: .45, ease: EASE_LUXE }} className="service-description">
                      <p className="text-base leading-relaxed text-taupe">{s.line}</p>
                      <ul className="my-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {s.points.map(point => <li key={point}>{point}</li>)}
                      </ul>
                      <p className="flex flex-wrap items-center gap-3 text-sm font-semibold">{s.result} <SampleTag /></p>
                      {mobile && <Gallery service={service} />}
                    </motion.div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
