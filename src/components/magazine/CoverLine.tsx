import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./magazine.module.css";

/**
 * K-11 / AN-07 A cover line: a shouty teaser on a dark plate that links to its feature.
 * Flips in from the page edge on load (`from` + `delay`); hover gives a CMYK misprint jitter.
 */
export function CoverLine({
  href,
  title,
  sub,
  from = "left",
  delay = 0,
  big = false,
}: {
  href: string;
  title: string;
  sub: string;
  from?: "left" | "right";
  delay?: number;
  big?: boolean;
}) {
  return (
    <Link
      href={href}
      transitionTypes={["page-forward"]}
      className={`${styles.coverLine} ${from === "right" ? styles.fromRight : styles.fromLeft} ${big ? styles.coverLineBig : ""}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      <span className={styles.coverTitle} data-text={title}>
        {title}
      </span>
      <span className={styles.coverSub}>{sub}</span>
    </Link>
  );
}
