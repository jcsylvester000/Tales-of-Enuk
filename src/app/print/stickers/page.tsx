import type { Metadata } from "next";
import Image from "next/image";
import { HEROES } from "@/content/heroes";
import { asset } from "@/lib/assets";
import styles from "../print.module.css";

export const metadata: Metadata = { title: "Sticker sheet (printable)", robots: { index: false } };

const CRESTS: [string, string][] = [
  ["frostfell", "Frostfell Post"],
  ["solitude", "Solitude Outpost"],
  ["vagris", "Vagris Citadel"],
  ["ironwood", "Ironwood Watch"],
  ["kaeltora", "Kael-Tora"],
  ["stonehaven", "Stonehaven Basin"],
  ["luxor", "Neo-Luxor"],
];

/** N-16 A sticker sheet: the logo, the seven heroes and the seven town crests. Rendered to PDF by scripts/print-pdfs.ts. */
export default function PrintStickers() {
  const logo = asset("logo");
  return (
    <main id="main" className={styles.sheet}>
      <section className={styles.page}>
        <div className={styles.pageHead}>
          <span>SLYDERVERSE MONTHLY #01 · STICKER SHEET</span>
          <span>Print on sticker paper and cut out</span>
        </div>
        <div className={styles.stickers}>
          <div className={`${styles.sticker} ${styles.stickerWide}`}>
            <Image src={logo.src} width={400} height={400} sizes="170px" alt="ENUK – Tales of Luna logo" />
          </div>
          <div className={`${styles.sticker} ${styles.stickerWide}`}>
            <span className={styles.label}>I ♥ Frostfell</span>
          </div>
          {HEROES.map((h) => (
            <div key={h.slug} className={`${styles.sticker} ${styles.stickerRound}`}>
              <Image src={asset(`${h.slug}-portrait`).src} width={400} height={400} sizes="170px" alt={h.name} />
            </div>
          ))}
          {CRESTS.map(([c, name]) => (
            <div key={c} className={styles.sticker}>
              <Image src={asset(`${c}-crest`).src} width={400} height={400} sizes="170px" alt={`Crest of ${name}`} />
            </div>
          ))}
        </div>
        <p className={styles.pageFoot}>ENUK – Tales of Luna · fan printable · not for sale</p>
      </section>
    </main>
  );
}
