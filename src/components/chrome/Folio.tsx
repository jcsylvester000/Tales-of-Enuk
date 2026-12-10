"use client";

import { usePathname } from "next/navigation";
import { ISSUE, sectionFor } from "@/content/site";
import styles from "./Folio.module.css";

/** K-04 The page number printed in the corner. Re-keyed per page so the digits flip on change. */
export function Folio() {
  const s = sectionFor(usePathname());
  if (!s) return null;
  return (
    <p className={styles.folio} aria-label={`Page ${s.page}, ${ISSUE.magazine} ${ISSUE.number}`}>
      <span key={s.page} className={styles.num}>
        {s.page}
      </span>
      <span className={styles.mag}>
        {ISSUE.magazine} {ISSUE.number}
      </span>
    </p>
  );
}
