import type { CSSProperties } from "react";
import styles from "./magazine.module.css";

/**
 * K-11 / AN-06 The magazine masthead. Letters drop in one by one with a bounce, then a chrome
 * sheen sweeps across every 6 s. The sheen is a separate aria-hidden copy so the extruded shadow
 * on the real letters stays intact. Screen readers get the plain title once.
 */
export function Masthead({
  lines = ["SLYDERVERSE", "MONTHLY"],
  as: Tag = "h1",
}: {
  lines?: string[];
  as?: "h1" | "h2" | "p";
}) {
  let i = 0;
  return (
    <Tag className={styles.masthead} aria-label={lines.join(" ")}>
      <span className={styles.mastFace} aria-hidden>
        {lines.map((line, li) => (
          <span key={li} className={styles.mastLine}>
            {[...line].map((ch, ci) => (
              <span key={ci} className={styles.mastLetter} style={{ "--i": i++ } as CSSProperties}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span className={styles.mastSheen} aria-hidden style={{ "--n": i } as CSSProperties}>
        {lines.map((line, li) => (
          <span key={li} className={styles.mastLine}>
            {line}
          </span>
        ))}
      </span>
    </Tag>
  );
}
