import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HEROES, STAT_KEYS, gradeFor } from "@/content/heroes";
import { ELEMENTS } from "@/content/elements";
import { asset } from "@/lib/assets";
import styles from "../print.module.css";

export const metadata: Metadata = { title: "Hero trading cards (printable)", robots: { index: false } };

/**
 * N-16 Seven hero trading cards, fronts on page 1 and backs on page 2 (columns mirrored, so they line up
 * when printed double-sided on the long edge). Only spoiler-free fields: name, title, race, role, element,
 * the chapter they join, letter grades and their quote. Rendered to PDF by scripts/print-pdfs.ts.
 */
export default function PrintCards() {
  const rows = [HEROES.slice(0, 3), HEROES.slice(3, 6), HEROES.slice(6)];
  return (
    <main id="main" className={styles.sheet}>
      <section className={styles.page}>
        <div className={styles.pageHead}>
          <span>SLYDERVERSE MONTHLY #01 · HERO CARDS · FRONTS</span>
          <span>Cut on the dashed lines</span>
        </div>
        <div className={styles.cards}>
          {HEROES.map((h, i) => {
            const full = asset(`${h.slug}-full`);
            return (
              <article
                key={h.slug}
                className={`${styles.card} ${styles.front}`}
                style={{ "--c": `var(${h.colourVar})` } as CSSProperties}
              >
                <div className={styles.top}>
                  <span>No. {String(i + 1).padStart(2, "0")}</span>
                  <span>{h.elements.map((e) => ELEMENTS[e].name).join(" · ")}</span>
                </div>
                <div className={styles.art}>
                  <Image src={full.src} width={400} height={400} sizes="240px" alt={`${h.name}, ${h.title}`} />
                </div>
                <div className={styles.name}>
                  <b>{h.name}</b>
                  <span>{h.title}</span>
                </div>
              </article>
            );
          })}
        </div>
        <p className={styles.pageFoot}>ENUK – Tales of Luna · fan printable · not for sale</p>
      </section>
      <section className={styles.page}>
        <div className={styles.pageHead}>
          <span>HERO CARDS · BACKS</span>
          <span>Print double-sided, flip on the long edge</span>
        </div>
        <div className={styles.cards}>
          {rows.flatMap((row, r) => {
            const cells = [...row, ...Array(3 - row.length).fill(null)].reverse();
            return cells.map((h, c) =>
              h ? (
                <article key={h.slug} className={`${styles.card} ${styles.back}`}>
                  <h2>{h.name}</h2>
                  <span className={styles.role}>
                    {h.race} · {h.role}
                  </span>
                  <div className={styles.grades}>
                    {STAT_KEYS.map((s) => (
                      <span key={s.key}>
                        {s.label}
                        <b>{gradeFor(h.slug, s.key)}</b>
                      </span>
                    ))}
                  </div>
                  <span>Joins: {h.joins}</span>
                  <p className={styles.quote}>&ldquo;{h.quote}&rdquo;</p>
                </article>
              ) : (
                <span key={`blank-${r}-${c}`} />
              ),
            );
          })}
        </div>
        <p className={styles.pageFoot}>Grades compare the seven heroes at level 90.</p>
      </section>
    </main>
  );
}
