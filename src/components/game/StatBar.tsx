"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/lib/useInView";
import styles from "./game.module.css";

const GRADES = ["E", "D", "C", "B", "A", "S"] as const;
export type Grade = (typeof GRADES)[number];

/**
 * K-08 / AN-13 Segmented 8-bit stat bar that fills in steps when it scrolls into view.
 * Shows a letter grade rather than raw numbers, so balance changes never break the site.
 * Screen readers hear "Speed: grade B".
 */
export function StatBar({ label, grade, colourVar = "--glow" }: { label: string; grade: Grade; colourVar?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true });
  const level = GRADES.indexOf(grade) + 1; // 1..6
  const pct = Math.round((level / GRADES.length) * 100);
  return (
    <div className={styles.stat}>
      <div className={styles.statRow} aria-hidden>
        <span>{label}</span>
        <span>{grade}</span>
      </div>
      <div
        ref={ref}
        className={styles.statTrack}
        role="meter"
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={GRADES.length}
        aria-valuenow={level}
        aria-valuetext={`grade ${grade}`}
      >
        <i
          className={inView ? styles.statFillOn : styles.statFill}
          style={{ "--c": `var(${colourVar})`, "--pct": `${pct}%`, "--steps": level * 4 } as CSSProperties}
        />
      </div>
    </div>
  );
}
