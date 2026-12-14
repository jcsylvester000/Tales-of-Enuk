import type { ReactNode } from "react";
import styles from "./PageHead.module.css";

/** The standard feature opener used by the Batch 7 pages: kicker, big title, deck, optional extra. */
export function PageHead({
  kicker,
  title,
  deck,
  tone = "night",
  accent = "var(--ember)",
  children,
  tabs,
}: {
  kicker: string;
  title: string;
  deck: ReactNode;
  tone?: "night" | "paper";
  accent?: string;
  children?: ReactNode;
  /** Batch 10: the section's index tabs, sitting on the head's bottom edge. */
  tabs?: ReactNode;
}) {
  return (
    <header
      className={`${styles.head} ${tone === "night" ? `${styles.night} tex-halftone` : ""} ${tabs ? styles.withTabs : ""}`}
      style={{ ["--accent" as string]: accent }}
    >
      <div className={styles.inner}>
        <span className={styles.kicker}>{kicker}</span>
        <h1 className={styles.h1}>{title}</h1>
        <p className={styles.deck}>{deck}</p>
        {children}
      </div>
      {tabs && <div className={styles.tabRow}>{tabs}</div>}
    </header>
  );
}
