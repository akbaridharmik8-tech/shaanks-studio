"use client";

import { ArrowUpRightIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Wordmark } from "@/components/ui/Wordmark";
import { site } from "@/lib/site";

const NAV = [
  ["studio", "Studio"], ["work", "Work"], ["services", "Services"],
  ["motion", "3D showcase"], ["process", "Process"], ["faq", "FAQ"],
] as const;

function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="studio-time">
      <span className="label">{site.city}, IN</span>
      <time>{time.split("").map((digit, i) => <span key={i + digit}>{digit}</span>)}</time>
    </div>
  );
}

export default function Header() {
  const [mode, setMode] = useState("top");
  const menu = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let previous = 0;
    function check() {
      const y = window.scrollY;
      if (y < 40) setMode("top");
      else if (Math.abs(y - previous) > 3) setMode(y < previous ? "compact" : "away");
      else return;
      previous = y;
    }
    function resize() {
      if (window.innerWidth >= 860) menu.current?.close();
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", resize);
    };
  }, []);

  function closeMenu() {
    menu.current?.close();
    lenis?.start();
  }

  return (
    <>
      <header className={`masthead ${mode}`}>
        <div className="container-x mast-inner">
          <a href="#top" aria-label={`${site.brand} Studio home`}><Wordmark /></a>
          <nav aria-label="Primary" className="mast-links">
            {NAV.slice(0, 3).map(([id, label]) => (
              <a key={id} href={`#${id}`}><span><i data-next={label}>{label}</i></span></a>
            ))}
            <a href="#contact" className="project-link"><span><i data-next="Get in touch">Get in touch</i></span><ArrowUpRightIcon aria-hidden /></a>
          </nav>
          <Clock />
          <button type="button" className="menu-trigger" aria-haspopup="dialog" aria-label="Open menu" onClick={() => {
            menu.current?.showModal();
            lenis?.stop();
          }}><span /><span /></button>
          <a href="#contact" className="mobile-contact">Get in touch</a>
        </div>
      </header>
      <dialog ref={menu} className="mobile-panel" aria-label="Menu" onClose={() => lenis?.start()} data-lenis-prevent>
        <div className="flex items-center justify-between">
          <a href="#top" aria-label="Home" onClick={closeMenu}><Wordmark /></a>
          <button type="button" className="circle-button" aria-label="Close menu" onClick={closeMenu}><XIcon size={22} /></button>
        </div>
        <nav aria-label="Mobile">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} style={{ animationDelay: i * .055 + "s" }} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
        <a href="#contact" onClick={closeMenu} className="btn btn-primary">Get in touch <ArrowUpRightIcon size={18} aria-hidden /></a>
      </dialog>
    </>
  );
}
