import type { ElementType, ReactNode } from "react";
import styles from "./game.module.css";

/**
 * K-07 FFT-style dialog frame: navy panel, brass border, inner cyan hairline, hard black drop shadow.
 * Scales from 280 to 600 px (and beyond) without distortion because it is pure CSS.
 */
export function DialogFrame({
  children,
  label,
  as: Tag = "div",
  className,
}: {
  children: ReactNode;
  /** Small pixel label printed on the top border, e.g. "HERO FILE 02 / 07". */
  label?: string;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag className={[styles.dialog, className].filter(Boolean).join(" ")}>
      {label && <span className={styles.dialogLabel}>{label}</span>}
      {children}
    </Tag>
  );
}
