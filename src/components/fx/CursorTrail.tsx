"use client";

import { useEffect, useRef } from "react";
import { useSettings } from "@/lib/settings";
import styles from "./CursorTrail.module.css";

const POOL = 12;

/**
 * K-16 / AN-31 Methrill sparkle trail behind the mouse: a fixed pool of 12 nodes, reused round-robin,
 * animated with the Web Animations API (transform + opacity only, stepped for the 90s feel).
 * Mouse only (pointer: fine), never on touch, off under reduced motion.
 */
export function CursorTrail() {
  const { reducedMotion, ready } = useSettings();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!ready || reducedMotion || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const nodes = Array.from(host.children) as HTMLElement[];
    let next = 0;
    let lastX = -999;
    let lastY = -999;
    let raf = 0;
    let pending: PointerEvent | null = null;

    const spawn = () => {
      raf = 0;
      const e = pending;
      if (!e) return;
      // only drop a spark every ~14 px of travel
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 14) return;
      lastX = e.clientX;
      lastY = e.clientY;
      const n = nodes[next];
      next = (next + 1) % POOL;
      const x = e.clientX + 6;
      const y = e.clientY + 18;
      n.animate(
        [
          { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 1 },
          { transform: `translate(${x + (Math.random() - 0.5) * 16}px, ${y + 14}px) scale(0.2)`, opacity: 0 },
        ],
        { duration: 520, easing: "steps(6)", fill: "forwards" },
      );
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pending = e;
      if (!raf) raf = requestAnimationFrame(spawn);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ready, reducedMotion]);

  return (
    <div ref={root} className={styles.trail} aria-hidden>
      {Array.from({ length: POOL }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  );
}
