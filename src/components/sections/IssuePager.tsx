"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { allPages } from "@/content/site";
import styles from "./IssuePager.module.css";

/** Batch 10 "Turn the page": previous / next page of the issue, in reading order, at the foot of a section page. */
export function IssuePager() {
  const path = usePathname();
  const pages = allPages();
  const i = pages.findIndex((p) => p.href === path);
  if (i < 0) return null;
  const prev = pages[i - 1];
  const next = pages[i + 1];
  return (
    <nav className={styles.pager} aria-label="Turn the page">
      {prev ? (
        <Link href={prev.href} className={styles.prev} transitionTypes={["page-back"]} rel="prev">
          <span className={styles.dir}>← p.{prev.page}</span>
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className={styles.next} transitionTypes={["page-forward"]} rel="next">
          <span className={styles.dir}>p.{next.page} →</span>
          {next.title}
        </Link>
      )}
    </nav>
  );
}
