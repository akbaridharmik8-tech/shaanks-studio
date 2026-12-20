"use client";

import { ArrowUpRightIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { motion, useScroll } from "motion/react";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";

const NAV = [
  ["work", "Work"],
  ["studio", "Studio"],
  ["services", "Services"],
  ["process", "Process"],
  ["faq", "FAQ"],
] as const;

export default function Header() {
  const [current, setCurrent] = useState("");
  const [compact, setCompact] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const sections = [...NAV.map(([id]) => id), "contact"].map(id => document.getElementById(id));
    let frame = 0;
    function check() {
      frame = 0;
      setCompact(window.scrollY > 36);
      const active = sections.filter(s => s && s.getBoundingClientRect().top < window.innerHeight * .4).pop();
      setCurrent(active?.id ?? "");
    }
    const queue = () => { frame ||= requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    const resize = () => {
      if (window.innerWidth >= 860) menu.current?.close();
      queue();
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
    };
  }, []);

  function closeMenu() {
    menu.current?.close();
    lenis?.start();
  }

  const links = NAV.map(([id, label]) => (
    <a key={id} href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={closeMenu}>{label}</a>
  ));

  return (
    <header className={`masthead ${compact ? "compact" : ""}`}>
      <div className="container-x mast-inner">
        <a href="#top" aria-label={`${site.brand} Studio home`}><Wordmark /></a>
        <nav aria-label="Primary" className="mast-links">{links}</nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="project-link">Start a project <ArrowUpRightIcon size={17} aria-hidden /></a>
          <button type="button" className="menu-trigger" aria-haspopup="dialog" aria-label="Open menu" onClick={() => {
            menu.current?.showModal();
            lenis?.stop();
          }}><span /><span /></button>
        </div>
      </div>
      <motion.div className="reading-line" style={{ scaleX: scrollYProgress }} />
      <dialog ref={menu} className="mobile-panel" aria-label="Menu" onClose={() => lenis?.start()} data-lenis-prevent>
        <div className="flex items-center justify-between">
          <a href="#top" aria-label="Home" onClick={closeMenu}><Wordmark /></a>
          <button type="button" className="circle-button" aria-label="Close menu" onClick={closeMenu}><XIcon size={22} /></button>
        </div>
        <nav aria-label="Mobile">{links}</nav>
        <a href="#contact" onClick={closeMenu} className="btn btn-primary">Start a project <ArrowUpRightIcon size={18} aria-hidden /></a>
      </dialog>
    </header>
  );
}
