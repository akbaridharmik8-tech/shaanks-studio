import { useRef, type TouchEvent } from "react";

export const numberLabel = (n: number) => String(n).padStart(2, "0");
export const photo = (id: string, width: number) =>
  id.startsWith("/images/") ? id : "https://lh3.googleusercontent.com/d/" + id + "=w" + width + "-rw";

export function useSwipe(move: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(e: TouchEvent) {
      const t = e.touches[0];
      start.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
    },
    onTouchCancel() { start.current = null; },
    onTouchEnd(e: TouchEvent) {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(38, Math.abs(dy) * 1.4)) {
        move(dx < 0 ? 1 : -1);
      }
    },
  };
}
