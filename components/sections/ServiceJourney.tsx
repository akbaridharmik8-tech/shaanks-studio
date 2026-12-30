"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRightIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";
import { scrollToY } from "../ui/scrollTo";
import { services } from "@/lib/site";
import { EASE_LUXE, SectionLabel } from "@/components/ui/Reveal";
import { useProjectBrief } from "@/components/ui/ProjectBrief";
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

export default function ServiceJourney({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const { setSelected } = useProjectBrief();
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
    let frame = 0;
    function openHash() {
      const index = services.findIndex(s => window.location.hash === "#service-" + s.no);
      if (index < 0) return;
      setActive(index);
      setExpanded(true);
      // Wait for the previous panel to collapse before measuring the new one.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById("service-" + services[index].no);
        if (!target) return;
        scrollToY(lenis, window.scrollY + target.getBoundingClientRect().top - 105, 1.1);
      });
    }
    function repeatLink(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (link && link.hash === location.hash && link.hash.startsWith("#service-")) openHash();
    }
    openHash();
    window.addEventListener("hashchange", openHash);
    window.addEventListener("click", repeatLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openHash);
      window.removeEventListener("click", repeatLink);
    };
  }, [lenis]);

  return (
    <section ref={ref} id="services" className="section border-t border-line-light">
      <div className="container-x service-grid">
        <div className="service-visual">
          {!mobile && (
            <motion.div style={reduced ? {} : { rotateY: tilt, y }}>
              <AnimatePresence initial={false} mode="wait"><Gallery service={service} key={service.no} /></AnimatePresence>
            </motion.div>
          )}
        </div>
        <div>
          <SectionLabel no="02">Services</SectionLabel>
          <Heading className="display display-xl mt-5 mb-10">What we <em>do.</em></Heading>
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
                  <motion.div initial={false} animate={selected || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: .45, ease: EASE_LUXE }} className="service-description">
                    <p className="text-base leading-relaxed text-taupe">{s.line}</p>
                    <ul className="service-points">
                      {s.points.map(point => <li key={point}>{point}</li>)}
                    </ul>
                    {mobile && selected && <Gallery service={service} />}
                    <div className="service-actions">
                      <a href={standalone ? `/contact?service=${s.slug}` : "#contact"} className="service-enquiry" onClick={standalone ? undefined : () => {
                        setSelected(items => items.includes(s.no) ? items : [...items, s.no]);
                      }}>
                        {s.action} <ArrowUpRightIcon aria-hidden />
                      </a>
                      <a className="text-sm underline underline-offset-4" href={"/services/" + s.slug}>Explore {s.short.toLowerCase()}</a>
                    </div>
                  </motion.div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
