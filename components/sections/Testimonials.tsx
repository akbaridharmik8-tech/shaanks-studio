"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { images } from "@/lib/images";
import WorkImage from "../ui/WorkImage";
import { testimonials } from "@/lib/site";
import { EASE_LUXE, SectionLabel } from "@/components/ui/Reveal";
import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SampleTag } from "@/components/ui/Sample";

const arrow =
  "grid h-12 w-12 place-items-center rounded-full border border-line-light transition-[border-color,background-color,transform] duration-300 hover:border-ink hover:bg-ink/5 active:scale-[0.98]";

/** A still from the portfolio accompanies each client quote. */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = testimonials.length;
  const t = testimonials[i];
  const go = (d: number) => setI((k) => (k + d + n) % n);

  const photo = [images.services.photography[1], images.portfolio[5], images.portfolio[2]][i % 3];
  return (
    <section data-header="light" className="section" aria-roledescription="carousel" aria-label="Client quotes">
      <div className="container-x grid items-center gap-10 md:grid-cols-[35%_1fr] md:gap-[9%]">
        <div className="relative aspect-[2/1] overflow-hidden rounded-2xl md:aspect-[4/5]">
          <motion.div key={photo.src} className="absolute inset-0" initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} transition={{ duration: 1.2, ease: EASE_LUXE }}>
            <WorkImage src={photo.src} alt={photo.alt} sizes="(min-width:768px) 35vw, 90vw" />
          </motion.div>
        </div>
        <div>
          <SectionLabel no="04">Clients</SectionLabel>
          <figure className="mt-8 grid min-h-64 w-full items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.6, ease: EASE_LUXE }}
                aria-live="polite"
              >
                <blockquote className="display display-md leading-[1.08]">“{t.quote}”</blockquote>
                <figcaption className="mt-10 flex flex-wrap items-center gap-3 text-sm">
                  <strong className="font-semibold">{t.name}</strong>
                  <span className="text-taupe">{t.detail}</span>
                  <SampleTag />
                </figcaption>
              </motion.div>
            </AnimatePresence>
          </figure>

          <div className="mt-6 flex items-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous quote" className={arrow}>
              <ArrowLeftIcon className="h-4 w-4" aria-hidden />
            </button>
            <div className="flex gap-2" role="group" aria-label="Choose a quote">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setI(k)}
                  aria-label={`Quote ${k + 1} of ${n}`}
                  aria-pressed={k === i}
                  className="grid h-11 w-11 place-items-center"
                >
                  <span className={`block h-2 rounded-full w-6 transition-[transform,background-color] duration-500 ${k === i ? "scale-x-100 bg-ink" : "scale-x-[0.34] bg-ink/25"}`} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => go(1)} aria-label="Next quote" className={arrow}>
              <ArrowRightIcon className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
