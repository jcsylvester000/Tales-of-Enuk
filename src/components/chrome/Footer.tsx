import Link from "next/link";
import { ISSUE, SECTIONS, BACK_PAGES, SUBSCRIBE } from "@/content/site";
import { SettingsRow } from "./SettingsRow";
import { FooterBuggy } from "./FooterBuggy";
import styles from "./Footer.module.css";

/**
 * K-18 The back cover: contents, settings, small print, and a dune buggy that drives across (AN-36).
 * Platforms and release date stay "to be announced" until confirmed (decisions D4 and D8).
 */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <FooterBuggy />
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.mag}>
            {ISSUE.magazine} <span>{ISSUE.number}</span>
          </p>
          <p className={styles.tag}>A world of golden light, and the shadow that pays for it.</p>
          <p className={styles.tba}>Platforms and release date: to be announced.</p>
        </div>
        <nav aria-label="Back cover contents" className={styles.links}>
          <ul>
            {[...SECTIONS, BACK_PAGES, SUBSCRIBE].map((s) => (
              <li key={s.href}>
                <Link href={s.href}>
                  <span className={styles.pg}>p.{s.page}</span> {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.settings}>
          <p className={styles.settingsLabel}>Settings</p>
          <SettingsRow />
        </div>
      </div>
      <div className={styles.small}>
        <p>
          ENUK – Tales of Luna is a single-player HD-2D fantasy RPG. {ISSUE.magazine} is a fictional magazine made for
          this site; it is not affiliated with any real publication.
        </p>
        <p data-concept-note>
          Most of the art on this site is concept art and work in progress. The finished game will look different.
        </p>
        <p>© 2026 The Enuk studio. All characters, art and names belong to their owners.</p>
      </div>
    </footer>
  );
}
