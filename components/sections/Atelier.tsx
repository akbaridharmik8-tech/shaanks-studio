"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowBendDownRightIcon, ArrowUpRightIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { works, workStill } from "@/lib/site";
import { useMedia } from "../ui/useMedia";
import WorkImage from "../ui/WorkImage";
import dynamic from "next/dynamic";
import DriveGallery from "./DriveGallery";

const WorkViewer = dynamic(() => import("./WorkViewer"));

function Project({ index, open }: { index: number; open: () => void }) {
  const work = works[index];
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.65%", "2.65%"]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [1.13, 1, 1.07]);
  const clipPath = useTransform(scrollYProgress, [0, .32], ["inset(8% 5% 8% 5% round 6px)", "inset(0% 0% 0% 0% round 6px)"]);
  return (
    <button type="button" className="project" ref={ref} onClick={open} aria-label={`Open ${work.title}`}>
      <motion.span className="project-photo" style={reduced ? {} : { clipPath }}>
        <motion.span className="project-image" style={reduced ? {} : { y, scale }}>
          <WorkImage src={workStill(work)} alt={work.alt} sizes="(max-width:740px) 94vw, 78vw" />
        </motion.span>
        <span className="project-link-label">View concept <ArrowUpRightIcon /></span>
      </motion.span>
      <span className="project-caption">
        <span><ArrowBendDownRightIcon />{work.title}</span>
        <span>{work.service}</span>
      </span>
    </button>
  );
}

export default function Atelier({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const [viewer, setViewer] = useState<number | null>(null);
  return (
    <>
      <section id="work" aria-label="Selected work">
        <div className="selected container-x">
          <div className="work-label">
            <p className="label">Concept portfolio</p>
            <Heading className="display">Sample <em>projects.</em></Heading>
          </div>
          <div className="projects">
            {[0, 1, 2].map(i => <Project key={i} index={i} open={() => setViewer(i)} />)}
            <button type="button" className="all-projects btn btn-primary" aria-haspopup="dialog" onClick={() => setViewer(0)}>
              View all {works.length} projects <ArrowRightIcon aria-hidden />
            </button>
          </div>
        </div>
      </section>
      <DriveGallery full={standalone} />
      {viewer !== null && <WorkViewer index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />}
    </>
  );
}
