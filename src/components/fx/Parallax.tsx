"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import styles from "./Parallax.module.css";

export interface ParallaxLayer {
  id: string; // asset id
  depth: number; // 0 = fixed far sky, 1 = nearest foreground
  alt?: string; // only the base layer should carry alt text
}

/**
 * K-13 / AN-21 Layered depth scene (the game's own bg / mid / fg paintings).
 * Layers shift with the pointer and with scroll; only transforms change, once per animation frame,
 * and only while the scene is on screen. Under reduced motion it is a flat stack of images.
 */
export function Parallax({
  layers,
  height = 420,
  children,
  className,
  priority = false,
}: {
  layers: ParallaxLayer[];
  height?: number | string;
  children?: ReactNode;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSettings();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    let raf = 0;
    let onScreen = true;
    let px = 0;
    let py = 0;
    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const sy = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight; // -1..1 as it scrolls past
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", (py + sy * 0.6).toFixed(3));
    };
    const queue = () => {
      if (onScreen && !raf) raf = requestAnimationFrame(apply);
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      queue();
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) queue();
    });
    io.observe(el);
    el.addEventListener("pointermove", onPointer);
    window.addEventListener("scroll", queue, { passive: true });
    queue();
    return () => {
      io.disconnect();
      el.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", queue);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <div ref={ref} className={[styles.scene, className].filter(Boolean).join(" ")} style={{ height }}>
      {layers.map((l, i) => {
        const a = asset(l.id);
        return (
          <div key={l.id} className={styles.layer} style={{ "--depth": l.depth, zIndex: i } as CSSProperties}>
            <Image
              src={a.src}
              alt={l.alt ?? ""}
              fill
              sizes="100vw"
              priority={priority && i === 0}
              className={styles.img}
            />
          </div>
        );
      })}
      {children && <div className={styles.overlay}>{children}</div>}
    </div>
  );
}
