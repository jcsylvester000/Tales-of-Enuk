import type { Metadata } from "next";
import { LETTERS } from "@/content/backpages";
import pages from "../pages.module.css";
import styles from "./back.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/back-pages");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BackPagesLettersPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.paper}`} aria-labelledby="mail-h">
        <div>
          <h2 id="mail-h" className={pages.h2}>
            The Mailbag
          </h2>
          <p className={styles.disclaimer}>These letters are fiction, written by folk of Enuk, not by real readers.</p>
          <ul className={styles.letters}>
            {LETTERS.map((l, i) => (
              <li key={l.from} className={styles.letter} style={{ rotate: `${i % 2 ? 1 : -1.2}deg` }}>
                <p className={styles.letterText}>{l.text}</p>
                <p className={styles.from}>
                  {l.from}, <i>{l.place}</i>
                </p>
                <p className={styles.reply}>
                  <b>Ed:</b> {l.reply}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageTurn>
  );
}
