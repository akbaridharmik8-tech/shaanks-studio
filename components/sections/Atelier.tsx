"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowBendDownRightIcon, ArrowUpRightIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { works, workStill } from "@/lib/site";
import { images } from "@/lib/images";
import { useMedia } from "../ui/useMedia";
import WorkImage from "../ui/WorkImage";
import WorkViewer from "./WorkViewer";

function Project({ index, open }: { index: number; open: () => void }) {
  const work = works[index];
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const scale = useTransform(scrollYProgress, [0, .5, 1], [1.13, 1, 1.07]);
  const clipPath = useTransform(scrollYProgress, [0, .32], ["inset(8% 5% 8% 5% round 6px)", "inset(0% 0% 0% 0% round 6px)"]);
  return (
    <button type="button" className="project" ref={ref} onClick={open} aria-label={`Open ${work.title}`}>
      <motion.span className="project-photo" style={reduced ? {} : { clipPath }}>
        <motion.span className="project-image" style={reduced ? {} : { y, scale }}>
          <WorkImage src={workStill(work)} alt={work.alt} sizes="(max-width:740px) 94vw, 78vw" />
        </motion.span>
        <span className="project-link-label">View project <ArrowUpRightIcon /></span>
      </motion.span>
      <span className="project-caption">
        <span><ArrowBendDownRightIcon />{work.title}</span>
        <span>{work.service}</span>
        <span>{work.year}</span>
      </span>
    </button>
  );
}

// Each column sits on a shallow arc. Its speed depends on its distance from the centre.
const photos = [...images.portfolio, ...Object.values(images.services).flat(), images.hero[0]];
function Column({ n, progress, reduced }: { n: number; progress: MotionValue<number>; reduced: boolean }) {
  const shift = n % 2 === 0 ? 13 : -10;
  const y = useTransform(progress, [0, 1], [shift + "%", -shift + "%"]);
  const rotateY = useTransform(progress, [0, .5, 1], [n * 14, n * 5, n * 22]);
  return (
    <motion.div className="sheet-column" style={reduced ? {} : { y, rotateY }}>
      {[0, 1, 2, 3, 4].map(i => {
        const photo = photos[((n + 4) * 5 + i) * 11 % photos.length];
        return <div key={i}><WorkImage src={photo.src} alt="" sizes="(max-width: 740px) 28vw, 13vw" /></div>;
      })}
    </motion.div>
  );
}

function Archive({ open }: { open: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(progress, [0, .48, .84], [.78, 1.02, 1.95]);
  const rotateX = useTransform(progress, [0, .54, 1], [21, 0, -18]);
  const shade = useTransform(progress, [.55, .88], [0, 1]);
  return (
    <div ref={ref} className="archive">
      <div className="archive-stage">
        <motion.div className="contact-sheet" aria-hidden style={reduced ? {} : { scale, rotateX }}>
          {[-4,-3,-2,-1,0,1,2,3,4].map(n => <Column key={n} n={n} progress={progress} reduced={reduced} />)}
        </motion.div>
        <button className="btn btn-primary" type="button" onClick={open}>View all {works.length} projects <ArrowRightIcon /></button>
        {!reduced && <motion.div className="archive-shade" style={{ opacity: shade }} />}
      </div>
    </div>
  );
}

export default function Atelier() {
  const [viewer, setViewer] = useState<number | null>(null);
  return (
    <>
      <section id="work" aria-label="Selected work">
        <div className="selected container-x">
          <div className="work-label">
            <p className="label">Selected work</p>
            <h2 className="display">Jewellery in <em>focus.</em></h2>
          </div>
          <div className="projects">
            {[0, 1, 2].map(i => <Project key={i} index={i} open={() => setViewer(i)} />)}
          </div>
        </div>
        <Archive open={() => setViewer(0)} />
      </section>
      <WorkViewer index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />
    </>
  );
}
