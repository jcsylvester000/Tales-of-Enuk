import type { CSSProperties } from "react";
import styles from "./magazine.module.css";

/**
 * N-05 / AN-47 Scrolling news strip. The text is printed once for screen readers; the moving copy
 * is aria-hidden. Pauses on hover and keyboard focus; static under reduced motion.
 */
export function Marquee({ items, label = "Latest", speed = 40 }: { items: string[]; label?: string; speed?: number }) {
  const text = items.join("  *  ");
  return (
    <div
      className={styles.marquee}
      tabIndex={0}
      role="region"
      aria-label={label}
      style={{ "--speed": `${speed}s` } as CSSProperties}
    >
      <span className={styles.marqueeLabel}>{label}</span>
      <div className={styles.marqueeWindow}>
        <p className={styles.srOnly}>{items.join(". ")}</p>
        <div className={styles.marqueeTrack} aria-hidden>
          <span>{text}&nbsp;&nbsp;*&nbsp;&nbsp;</span>
          <span>{text}&nbsp;&nbsp;*&nbsp;&nbsp;</span>
        </div>
      </div>
    </div>
  );
}
