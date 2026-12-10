import type { Metadata } from "next";
import Link from "next/link";
import { DESK } from "@/content/backpages";
import styles from "./desk.module.css";

export const metadata: Metadata = { title: "The Editor's Desk", robots: { index: false, follow: false } };

/** P-03 A hidden page, linked only from the barcode egg on the cover. In-world fiction, like the Mailbag. */
export default function EditorsDesk() {
  return (
    <main id="main" className={styles.desk}>
      <h1 className={styles.h1}>The Editor&apos;s Desk</h1>
      <p className={styles.note}>{DESK.note}</p>
      <p className={styles.fiction}>
        You found a secret page. These letters are in-world fiction, not from real readers.
      </p>
      <ul className={styles.pile}>
        {DESK.letters.map((l, i) => (
          <li key={l.from} className={styles.letter} style={{ rotate: `${[-3, 2, -1][i]}deg` }}>
            <p>{l.text}</p>
            <p className={styles.from}>{l.from}</p>
            <span className={styles.sticky}>{l.sticky}</span>
          </li>
        ))}
      </ul>
      <Link href="/" className={styles.back}>
        Put it all back and tiptoe out
      </Link>
    </main>
  );
}
