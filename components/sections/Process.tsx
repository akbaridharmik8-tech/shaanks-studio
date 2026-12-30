"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { process } from "@/lib/site";
import { images } from "@/lib/images";
import { MaskLines, Reveal, SectionLabel } from "@/components/ui/Reveal";
import WorkImage from "@/components/ui/WorkImage";
import { useMedia } from "@/components/ui/useMedia";

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.22, 1]);
  const angle = useTransform(scrollYProgress, [0, 1], [8, -6]);
  const model = images.hero[0];
  return (
    <section id="process" ref={ref} className="section border-t border-line-light">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-[8%]">
        <div>
          <SectionLabel no="03">How we work</SectionLabel>
          <h2 className="display display-xl mt-5">
            <MaskLines lines={[<>From brief to <em>launch.</em></>]} />
          </h2>
          <ol className="relative mt-12 border-l border-line-light">
            <motion.li aria-hidden className="absolute top-0 -left-px h-full w-px origin-top bg-taupe" style={{ scaleY: reduced ? 1 : scrollYProgress }} />
            {process.map(p => (
              <Reveal as="li" key={p.no} className="grid grid-cols-[auto_1fr] gap-5 pb-8 pl-6 last:pb-0 sm:gap-8 sm:pl-9">
                <span className="display text-4xl text-[var(--metal)]">{p.no}</span>
                <div>
                  <h3 className="display text-4xl">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-taupe">{p.line}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <a href="/process" className="btn btn-secondary mt-8">
            Explore the full process <ArrowUpRightIcon aria-hidden />
          </a>
        </div>
        <div className="relative max-lg:aspect-[5/4] [perspective:1200px]">
          <motion.div className="absolute inset-0 overflow-hidden rounded-2xl" style={reduced ? {} : { rotateY: angle }}>
            <motion.div className="absolute inset-0" style={{ scale: reduced ? 1 : scale }}>
              <WorkImage src={model.src} alt={model.alt} sizes="(min-width:1024px) 46vw, 92vw" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
