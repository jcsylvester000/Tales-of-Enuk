"use client";

import Link from "next/link";
import { BACK_PAGES, SECTIONS, SUBSCRIBE, allPages, pageFor } from "@/content/site";
import { useArcade } from "@/lib/arcade";
import styles from "./ContentsStrip.module.css";

const TOTAL = allPages().length;

/**
 * G-06 "In this issue": the table of contents printed under the cover, on parchment. Batch 19: it also keeps your
 * place: how much of each section you have opened, how much of the issue, and the page you were last on.
 */
export function ContentsStrip() {
  const { read, last } = useArcade();
  const items = [...SECTIONS.filter((s) => s.href !== "/"), BACK_PAGES, SUBSCRIBE];
  const mark = last ? pageFor(last) : null;
  return (
    <section id="contents" className={`${styles.strip} tex-paper tex-grain`} aria-labelledby="contents-heading">
      <div className={styles.head}>
        <h2 id="contents-heading" className={styles.title}>
          In this issue
        </h2>
        <p className={styles.tag}>A world of golden light, and the shadow that pays for it.</p>
        {mark && (
          <div className={styles.place} data-testid="reading-place">
            <label htmlFor="read-so-far">
              {read.length === TOTAL ? "You've read the whole issue!" : `${read.length} of ${TOTAL} pages read`}
            </label>
            <progress id="read-so-far" value={read.length} max={TOTAL} />
            <Link href={mark.href} transitionTypes={["page-forward"]}>
              Back to page {mark.page}: {mark.title}
            </Link>
          </div>
        )}
      </div>
      <ol className={styles.list}>
        {items.map((s) => {
          const pages = (s.tabs ?? [s]).map((t) => t.href);
          const got = pages.filter((h) => read.includes(h)).length;
          return (
            <li key={s.href}>
              <Link
                href={s.href}
                className={styles.item}
                data-read={got === pages.length ? "" : undefined}
                transitionTypes={["page-forward"]}
              >
                <span className={styles.page}>{s.page}</span>
                <span className={`${styles.name} ink-bleed`}>{s.title}</span>
                <span className={styles.blurb}>{s.blurb}</span>
                {got > 0 && (
                  <span className={styles.got}>
                    {got === pages.length ? "All read" : `${got} of ${pages.length} pages read`}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
