"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SampleTag } from "@/components/ui/Sample";

function Count({ to, decimals = 0, suffix }: { to: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = to.toFixed(decimals);
      return;
    }
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = v.toFixed(decimals)) });
    return () => c.stop();
  }, [inView, to, decimals]);
  return (
    <span className="tabular-nums">
      <span ref={ref}>{to.toFixed(decimals)}</span>
      <span className="text-taupe">{suffix}</span>
    </span>
  );
}

export default function Results() {
  return (
    <section className="studio-numbers border-y border-line-light py-16" aria-label="Studio results">
      <div className="container-x">
        <div className="mb-9 flex items-center justify-center gap-4">
          <h2 className="label text-taupe">In numbers</h2><SampleTag />
        </div>
        <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="flex flex-col-reverse items-center justify-end px-2 text-center md:border-l md:border-line-light md:first:border-none">
              <dt className="mt-4 text-sm text-taupe">{s.label}</dt>
              <dd className="display display-xl">
                <Count to={s.value} decimals={s.decimals} suffix={s.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
