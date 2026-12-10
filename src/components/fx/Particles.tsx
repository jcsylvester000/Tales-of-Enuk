"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useSettings } from "@/lib/settings";
import styles from "./Particles.module.css";

export type ParticleKind = "snow" | "embers" | "leaves" | "fireflies" | "sand" | "sparkles";

/** Per-device caps from the plan (§11): desktop 60, tablet 36, phone 24, reduced motion 0. */
function deviceCap(): number {
  if (typeof window === "undefined") return 0;
  const w = window.innerWidth;
  const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
  const cap = w >= 1100 ? 60 : w >= 700 ? 36 : 24;
  return weak ? Math.round(cap * 0.6) : cap;
}

/** Small deterministic PRNG so a scene looks the same every visit. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
}

/**
 * K-12 / AN-05 CSS particle weather. Each particle is one span animated with transform/opacity only.
 * Fills its positioned parent. Pauses when off-screen, renders nothing under reduced motion.
 * `density` is a fraction of the device cap (1 = full cap).
 */
export function Particles({
  kind = "snow",
  density = 1,
  seed = 7,
}: {
  kind?: ParticleKind;
  density?: number;
  seed?: number;
}) {
  const { reducedMotion, ready } = useSettings();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCount(Math.round(deviceCap() * Math.min(1, Math.max(0, density))));
  }, [density]);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const particles = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: count }, () => ({
      x: r() * 100,
      delay: -r() * 20,
      dur: 8 + r() * 14,
      size: 2 + Math.floor(r() * 4),
      drift: (r() - 0.5) * 120,
      depth: r(),
    }));
  }, [count, seed]);

  if (!ready || reducedMotion) return null;
  return (
    <div
      ref={ref}
      className={`${styles.layer} ${styles[kind]} ${visible ? "" : styles.paused}`}
      data-fx="particles"
      aria-hidden
    >
      {particles.map((p, i) => (
        <i
          key={i}
          style={
            {
              left: `${p.x}%`,
              "--delay": `${p.delay}s`,
              "--dur": `${p.dur * (kind === "fireflies" ? 0.8 : kind === "sand" ? 0.35 : 1)}s`,
              "--size": `${p.size * (0.6 + p.depth * 0.8)}px`,
              "--drift": `${p.drift}px`,
              "--o": 0.35 + p.depth * 0.65,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
