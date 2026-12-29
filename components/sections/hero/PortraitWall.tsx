"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { images } from "@/lib/images";

// Six windows stay in place while the portraits cycle through them.
// The two remaining portraits load behind the wall, ready for the first turn.
const windows = [0, 3, 6, 4, 2, 5];
const sizes = "(max-aspect-ratio: 3/2) 53vh, 36vw";
const portraits = images.carousel;

type Props = {
  index: number;
  direction: number;
  reduced: boolean;
};

export default function PortraitWall({ index, direction, reduced }: Props) {
  return (
    <div className="portrait-wall" aria-hidden>
      {windows.map((offset, i) => {
        const photo = portraits[(index + offset) % portraits.length];
        const sign = (i % 2 ? -1 : 1) * direction;
        const delay = (direction > 0 ? i : windows.length - 1 - i) * .09;
        return (
          <div className="portrait-window" key={offset}>
            <AnimatePresence initial={false}>
              <motion.div className="portrait-layer" key={photo.src}
                initial={reduced ? false : { y: sign * 108 + "%", z: 115, rotateX: -sign * 15 }}
                animate={{ y: "0%", z: 0, rotateX: 0, scale: 1 }}
                exit={reduced ? {} : { z: -115, scale: 1.105, transition: { duration: 1.8 } }}
                transition={reduced ? { duration: 0 } : { duration: 1.25, delay, ease: [.48, .03, .14, 1] }}
              >
                <Image src={photo.src} alt={photo.alt} fill quality={90} sizes={sizes}
                  loading="eager" draggable={false} style={{ objectPosition: photo.focus }} />
              </motion.div>
            </AnimatePresence>
          </div>
        );
      })}
      <div hidden>
        {portraits.filter((_, i) => !windows.includes(i)).map(photo => (
          <Image key={photo.src} src={photo.src} alt={photo.alt} sizes={sizes} width={1} height={1}
            fetchPriority="low" loading="eager" quality={90} />
        ))}
      </div>
    </div>
  );
}
