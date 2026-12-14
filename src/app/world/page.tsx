import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Atlas } from "@/components/world/Atlas";
import { RegionPanels } from "@/components/world/RegionPanels";
import { GuideSpread } from "@/components/world/GuideSpread";
import { Sticker } from "@/components/magazine/Sticker";
import { RINGS } from "@/content/regions";
import { sectionByHref } from "@/content/site";
import styles from "./world.module.css";

const section = sectionByHref("/world");

export const metadata: Metadata = {
  alternates: { canonical: "/world" },
  title: section.title,
  description: `${section.blurb} An atlas of the three rings, ${RINGS.reduce((n, r) => n + r.places.length, 0)} places, and a strategy-guide map of Frostfell Rim.`,
  openGraph: { images: [{ url: "/assets/og/world.jpg", width: 1200, height: 630, alt: "The world of Enuk" }] },
};

export default function WorldPage() {
  return (
    <PageTurn>
      <main id="main" className={`${styles.page} tex-parchment`}>
        <header className={styles.head}>
          <span className={styles.kicker}>World feature · Page {section.page}</span>
          <h1 className={styles.h1}>{section.title}</h1>
          <p className={styles.deck}>
            A world built in rings: frozen tundra on the outside, green heartlands in the middle and a desert of glass
            at the centre. Here is the map. Where it leads is up to you.
          </p>
          <span className={styles.sticker}>
            <Sticker tone="ember" tilt={6}>
              Pull-out map inside!
            </Sticker>
          </span>
          <nav className={styles.jump} aria-label="On this page">
            {RINGS.map((r) => (
              <a key={r.id} href={`#ring-${r.id}`} data-ring={r.id}>
                Ring {r.numeral}: {r.name}
              </a>
            ))}
            <a href="#guide">Frostfell map &amp; checklist</a>
          </nav>
        </header>
        <Atlas />
        <RegionPanels />
        <GuideSpread />
      </main>
    </PageTurn>
  );
}
