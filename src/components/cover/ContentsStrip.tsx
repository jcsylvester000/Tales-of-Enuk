import Link from "next/link";
import { BACK_PAGES, SECTIONS, SUBSCRIBE } from "@/content/site";
import styles from "./ContentsStrip.module.css";

/** G-06 "In this issue": the table of contents printed under the cover, on parchment. */
export function ContentsStrip() {
  const items = [...SECTIONS.filter((s) => s.href !== "/"), BACK_PAGES, SUBSCRIBE];
  return (
    <section className={`${styles.strip} tex-paper tex-grain`} aria-labelledby="contents-heading">
      <div className={styles.head}>
        <h2 id="contents-heading" className={styles.title}>
          In this issue
        </h2>
        <p className={styles.tag}>A world of golden light, and the shadow that pays for it.</p>
      </div>
      <ol className={styles.list}>
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href} className={styles.item} transitionTypes={["page-forward"]}>
              <span className={styles.page}>{s.page}</span>
              <span className={`${styles.name} ink-bleed`}>{s.title}</span>
              <span className={styles.blurb}>{s.blurb}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
