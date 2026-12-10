import type { ReactNode } from "react";
import styles from "./magazine.module.css";

/**
 * K-11 "Power Tip!" box: the strategy-guide hint. Every tip shown on the site must have a source
 * note in its content file (checked against the mechanics docs in the copy pass, C-01).
 */
export function PowerTip({
  children,
  label = "Power Tip!",
  tone = "gold",
}: {
  children: ReactNode;
  label?: string;
  tone?: "gold" | "ember";
}) {
  return (
    <aside className={`${styles.tip} ${tone === "ember" ? styles.tipEmber : ""}`} aria-label={label}>
      <b className={styles.tipLabel} aria-hidden>
        {label}
      </b>
      <div className={styles.tipBody}>{children}</div>
    </aside>
  );
}
