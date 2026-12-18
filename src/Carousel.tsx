import { useEffect, useRef, useState, type Touch, type TouchEvent } from "react";
import { Arrow } from "./SiteHeader";

export const pad = (n: number) => String(n).padStart(2, "0");

export function useCarousel(count: number, globalKeys = false) {
  const [index, select] = useState(0);
  const start = useRef<Touch | null>(null);
  const move = (by: number) => select((current) => (current + by + count) % count);

  useEffect(() => {
    if (!globalKeys) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    let next = 0;
    const onWheel = (event: WheelEvent) => {
      if (
        event.ctrlKey ||
        Math.abs(event.deltaY) < 24 ||
        performance.now() < next ||
        window.innerHeight < document.documentElement.scrollHeight ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      move(Math.sign(event.deltaY));
      next = performance.now() + 800;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
    };
  }, [count, globalKeys]);

  const swipe = {
    onTouchStart(e: TouchEvent) {
      start.current = e.touches.length === 1 ? e.touches[0] : null;
    },
    onTouchEnd(e: TouchEvent) {
      if (!start.current) return;
      const end = e.changedTouches[0];
      const dx = end.clientX - start.current.clientX;
      const dy = end.clientY - start.current.clientY;
      start.current = null;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) move(dx < 0 ? 1 : -1);
    },
  };
  return { index, move, select, swipe };
}

export function SlideControls({
  move,
  index,
  count,
}: {
  move: (by: number) => void;
  index: number;
  count: number;
}) {
  return (
    <div className="slide-controls">
      <button aria-label="上一张" onClick={() => move(-1)}>
        <Arrow direction="left" />
      </button>
      <button aria-label="下一张" onClick={() => move(1)}>
        <Arrow />
      </button>
      <span className="slide-meter">
        {pad(index + 1)}
        <span>
          <i style={{ width: `${((index + 1) / count) * 100}%` }} />
        </span>
        {pad(count)}
      </span>
    </div>
  );
}
