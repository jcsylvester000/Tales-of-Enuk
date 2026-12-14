import type { Metadata } from "next";
import Image from "next/image";
import { PageTurn } from "@/components/chrome/PageTurn";
import { CodexGame } from "@/components/codex/CodexGame";
import { PowerTip } from "@/components/magazine/PowerTip";
import { tabByHref } from "@/content/site";
import { asset } from "@/lib/assets";
import styles from "../../pages.module.css";

const tab = tabByHref("/language/talen");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function TalenPage() {
  const art = asset("lang-talen-circle");
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper}`} aria-labelledby="codex-h">
          <div>
            <h2 id="codex-h" className={styles.h2}>
              Decode the Talen
            </h2>
            <p className={styles.lede}>
              Talen is not Enukar. It is a far older script of glyphs drawn in lines of light, found on old doors and
              slates across Enuk. Nobody speaks it; scholars can still read a little. Each glyph is a whole idea. Match
              all eight to their meanings: drag them with a mouse, or pick a glyph and then a word.
            </p>
            <CodexGame />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper}`} aria-label="Talen glyphs, storyboard art">
          <div>
            <figure className={styles.figure}>
              <Image
                src={art.src}
                alt="Storyboard art: six glowing Talen glyphs hang in a vaulted hall above a city."
                width={art.width}
                height={art.height}
                sizes="(max-width: 1200px) 94vw, 1100px"
              />
              <figcaption>Storyboard concept art of Talen glyphs. The finished game will look different.</figcaption>
            </figure>
            <PowerTip>Look for the idea inside the shape: an hourglass, a barred ring, a sun with rays.</PowerTip>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
