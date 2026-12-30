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
  const reduced = useMedia("(prefers-reduced-motion: reduce)", true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.65%", "2.65%"]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [1.13, 1, 1.07]);
  const clipPath = useTransform(scrollYProgress, [0, .32], ["inset(4% 0 4% 0 round 6px)", "inset(0% 0% 0% 0% round 6px)"]);
  return (
    <button type="button" className="project" ref={ref} onClick={open} aria-label={`Open ${work.title}`}>
      <motion.span className="project-photo" style={reduced ? {clipPath:"none"} : { clipPath }}>
        <motion.span className="project-image" style={reduced || index < 2 ? {} : { y, scale }}>
          <WorkImage src={workStill(work)} alt={work.alt} sizes="(max-width:740px) 94vw, 78vw" />
        </motion.span>
      </motion.span>
      <span className="project-caption">
        <span><ArrowBendDownRightIcon />{work.title}</span>
        <span>{work.service} <ArrowUpRightIcon aria-hidden /></span>
      </span>
    </button>
  );
}

export default function Atelier({ standalone = false }: { standalone?: boolean }) {

  const [viewer, setViewer] = useState<number | null>(null);
  return (
    <>
      {standalone && <DriveGallery full />}
      <section id="work" aria-label="Selected work">
        <div className="selected container-x">
          <div className="work-label">
            <p className="label">01 · Portfolio</p>
            <h2 className="display">Concept <em>projects.</em></h2>
          </div>
          <div className="projects">
            {[0, 1, 2].map(i => <Project key={i} index={i} open={() => setViewer(i)} />)}
            <button type="button" className="all-projects btn btn-primary" aria-haspopup="dialog" onClick={() => setViewer(0)}>
              View all {works.length} projects <ArrowRightIcon aria-hidden />
            </button>
          </div>
        </div>
      </section>
      {!standalone && <DriveGallery full={false} />}
      {viewer !== null && <WorkViewer index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />}
    </>
  );
}
