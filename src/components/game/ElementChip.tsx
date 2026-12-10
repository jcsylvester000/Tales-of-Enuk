import type { CSSProperties } from "react";
import { ELEMENTS, type ElementId } from "@/content/elements";
import styles from "./game.module.css";

/**
 * K-09 Element chip: a colour swatch plus the element's name on a dark plate.
 * The name is always printed, so colour is never the only cue, and the text keeps AA contrast
 * whatever the element colour.
 */
export function ElementChip({ element }: { element: ElementId }) {
  const e = ELEMENTS[element];
  return (
    <span className={styles.chip} style={{ "--c": `var(${e.colourVar})` } as CSSProperties}>
      <span className={styles.chipSwatch} aria-hidden />
      {e.name}
    </span>
  );
}

/** A plain tag chip in the same style (role, race, level range). */
export function TagChip({ children }: { children: string }) {
  return <span className={`${styles.chip} ${styles.chipPlain}`}>{children}</span>;
}
