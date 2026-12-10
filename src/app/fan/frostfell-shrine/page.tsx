import type { Metadata } from "next";
import Link from "next/link";
import { FAN_PAGE } from "@/content/backpages";
import styles from "./shrine.module.css";

export const metadata: Metadata = { title: "Pell's Frostfell Fan Shrine", robots: { index: false, follow: false } };

/**
 * N-20 A hidden late-90s home page, linked only from the Konami egg. Per decision D10 the counter and the
 * guestbook are in-world (written by Enuk characters): there is no backend and nothing is stored.
 */
export default function FanShrine() {
  return (
    <main id="main" className={styles.page}>
      <p className={styles.fiction}>
        Secret page! This home page belongs to someone in the world of Enuk. The counter and guestbook are part of the
        story: they don&apos;t count or keep anything.
      </p>
      <h1 className={styles.h1}>~*~ Pell&apos;s Frostfell Fan Shrine ~*~</h1>
      <div className={styles.construction} role="img" aria-label="Under construction sign">
        <span>UNDER CONSTRUCTION</span>
      </div>
      <p className={styles.welcome}>
        Welcome 2 my page!!! I am {FAN_PAGE.owner}. This page is about FROSTFELL, the BEST town on the whole Rim, and
        also the crawlers, which are not the best.
      </p>
      <div className={styles.marquee} aria-hidden>
        <span>*** Haldor if u are reading this the forge is swept *** Snow forecast: yes ***</span>
      </div>
      <p className={styles.counter}>
        You are visitor no. <span>{FAN_PAGE.counter}</span>
      </p>
      <section className={styles.book} aria-labelledby="gb-h">
        <h2 id="gb-h">My Guestbook</h2>
        <ul>
          {FAN_PAGE.guestbook.map((g) => (
            <li key={g.name}>
              <b>{g.name}</b> <i>({g.place})</i> wrote: {g.text}
            </li>
          ))}
        </ul>
        <p className={styles.closed}>
          The guestbook is full (it&apos;s a page from Enuk, so it can&apos;t take real messages).
        </p>
      </section>
      <ul className={styles.badges} aria-label="Badges">
        {FAN_PAGE.badges.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className={styles.back}>
        <Link href="/">&lt;&lt; back 2 the magazine</Link>
      </p>
    </main>
  );
}
