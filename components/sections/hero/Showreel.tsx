"use client";

import { useEffect, useRef } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { useLenis } from "lenis/react";

export default function Showreel({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    lenis?.stop();
    return () => { dialog.close(); lenis?.start(); };
  }, [lenis]);
  return (
    <dialog className="cinema" ref={ref} onCancel={close} onClick={e => {
      if (e.target === ref.current) close();
    }} aria-label="Shaanks Studio showreel" data-lenis-prevent>
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="label">Studio showreel</span>
          <button className="circle-button" onClick={close} aria-label="Close showreel"><XIcon size={20} /></button>
        </div>
        <video className="max-h-[75svh] w-full" controls playsInline autoPlay src="/shaanks.mp4"
          aria-label="Gold and emerald rings turning in the light, studio close-ups and bridal portraits set to instrumental music" />
      </div>
    </dialog>
  );
}
