"use client";

import type { CSSProperties, ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import styles from "./magazine.module.css";

/**
 * K-11 / AN-35 A sticker that gets "slapped" onto the page (scale overshoot + tilt) when it scrolls
 * into view. Reserve it for key callouts; it is the only scroll-reveal style on the site.
 */
export function Sticker({
  children,
  tilt = -4,
  tone = "gold",
}: {
  children: ReactNode;
  tilt?: number;
  tone?: "gold" | "ember" | "parchment";
}) {
  const { ref, inView } = useInView<HTMLSpanElement>({ once: true, threshold: 0.6 });
  return (
    <span
      ref={ref}
      className={`${styles.sticker} ${styles[`sticker_${tone}`]} ${inView ? styles.stickerOn : ""}`}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
    >
      {children}
    </span>
  );
}
