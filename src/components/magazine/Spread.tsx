import type { ReactNode } from "react";
import styles from "./Spread.module.css";

/**
 * N-02 / AN-38 A two-page magazine spread: paper stock, a shadowed spine in the middle, optional
 * centrefold staples, printer's marks in the trim, and a corner that curls up on hover.
 * Collapses to a single page on narrow screens (the spine and right-hand curl go away).
 */
export function Spread({
  left,
  right,
  tone = "paper",
  staples = false,
  printMarks = true,
  label,
}: {
  left: ReactNode;
  right?: ReactNode;
  tone?: "paper" | "night";
  staples?: boolean;
  printMarks?: boolean;
  label?: string;
}) {
  const single = right === undefined;
  return (
    <section
      className={`${styles.spread} ${single ? styles.single : ""} ${tone === "night" ? styles.night : "tex-paper"}`}
      aria-label={label}
    >
      {printMarks && (
        <>
          <span className={styles.trim} aria-hidden>
            <span className={`${styles.marks} print-marks`} />
            <span className={`${styles.bar} color-bar`} />
          </span>
        </>
      )}
      <div className={`${styles.page} ${styles.left} tex-grain`}>{left}</div>
      {!single && (
        <>
          <div className={styles.spine} aria-hidden>
            {staples && (
              <>
                <i className={styles.staple} style={{ top: "28%" }} />
                <i className={styles.staple} style={{ top: "70%" }} />
              </>
            )}
          </div>
          <div className={`${styles.page} ${styles.right} tex-grain`}>{right}</div>
        </>
      )}
      <span className={styles.curl} aria-hidden />
    </section>
  );
}
