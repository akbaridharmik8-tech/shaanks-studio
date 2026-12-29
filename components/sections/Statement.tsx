"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";
import { useMedia } from "../ui/useMedia";
import { Glint } from "../ui/Wordmark";
import WorkImage from "../ui/WorkImage";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import ServiceFan from "./ServiceFan";

const first = `At ${site.brand} Studio, we help jewellers launch new collections. We shoot the pieces, build the website and run campaigns that bring customers to`.split(" ");
const ending = "your store or showroom.".split(" ");
const subjects = ["Digital marketing", "Website design", "Product photography", "Social media", "Ecommerce", "Campaign films", "Paid ads"];

function Word({ word, i, progress }: { word: string; i: number; progress: MotionValue<number> }) {
  const size = first.length + ending.length;
  const opacity = useTransform(progress, [i / (size + 2), (i + 3) / (size + 2)], [.62, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

export default function Statement({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "end 56%"] });
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const portrait = images.concepts.social;
  return (
    <section id="studio" className="container-x intro">
      <div className="studio-strip" aria-hidden>
        <div>{[0, 1].map(copy => (
          <div key={copy}>{subjects.map(subject => <span key={subject}><Glint />{subject}</span>)}</div>
        ))}</div>
      </div>
      <div className="mx-auto max-w-3xl pt-14">
        <Heading className="display text-3xl">{standalone ? "About Shaanks Studio" : "What is jewellery marketing?"}</Heading>
        <p className="mt-4 text-lg leading-relaxed text-taupe">Jewellery marketing helps buyers discover a collection and decide what to try on or buy. Shaanks Studio helps jewellery retailers and designers launch collections with photography, websites and ads that lead to showroom visits or online orders.</p>
      </div>
      <ServiceFan />
      <div className="statement">
        <div className="studio-line">
          <a href="/portfolio" className="label">View portfolio <ArrowDownRightIcon /></a>
          <div className="studio-inset">
            <span>Choose one service or bring us in for the whole launch.</span>
            <div><WorkImage {...portrait} sizes="12vw" /></div>
          </div>
        </div>
        <p ref={ref} className="display">
          {reduced ? <>{first.join(" ")} <em>{ending.join(" ")}</em></> : <>
            {first.map((w, i) => <span key={i}><Word word={w} i={i} progress={scrollYProgress} />{" "}</span>)}
            <em>{ending.map((w, i) => <span key={i}><Word word={w} i={i + first.length} progress={scrollYProgress} />{" "}</span>)}</em>
          </>}
        </p>
      </div>
    </section>
  );
}
