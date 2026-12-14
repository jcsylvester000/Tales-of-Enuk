import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { Coverflow } from "@/components/gallery/Coverflow";
import { AdPage } from "@/components/backpages/AdPage";
import { StoryboardStrip } from "@/components/storyboard/StoryboardStrip";
import { ScrapForgeGarage } from "@/components/garage/ScrapForgeGarage";
import { Sticker } from "@/components/magazine/Sticker";
import { STORYBOARD } from "@/content/storyboard";
import { adById } from "@/content/ads";
import { GALLERY } from "@/content/gallery";
import { sectionByHref } from "@/content/site";
import styles from "../pages.module.css";

const PANELS = STORYBOARD.reduce((n, act) => n + act.panels.length, 0);

const section = sectionByHref("/gallery");

export const metadata: Metadata = {
  alternates: { canonical: "/gallery" },
  openGraph: {
    images: [
      { url: "/assets/og/gallery.jpg", width: 1200, height: 630, alt: "Storyboard concept: Frostfell Post at dusk" },
    ],
  },
  title: section.title,
  description: `${GALLERY.length} fold-out posters, wallpapers and side-quest cards from ENUK – Tales of Luna, free to download, plus storyboard panels and the Scrap-Forge garage.`,
};

export default function GalleryPage() {
  return (
    <PageTurn>
      <main id="main" className={styles.night}>
        <PageHead
          kicker={`Fold-out posters · Page ${section.page}`}
          title={section.title}
          deck="Thirteen pieces of key art, straight from the studio wall, then a dev-diary page of storyboards and a trip to the buggy garage. Flick through, unfold your favourite and take it home as a wallpaper."
          accent="var(--glow)"
        />
        <section className={styles.block} aria-label="Poster carousel">
          <Coverflow />
        </section>
        <section className={styles.block} id="storyboard" aria-labelledby="storyboard-h">
          <div>
            <h2 id="storyboard-h" className={styles.h2}>
              Dev diary: from the storyboard
            </h2>
            <p className={styles.lede}>
              Before a scene is built, it gets drawn. The studio let us pin {PANELS} of their storyboard panels to the
              wall: snowy towns, new friends and a desert that never cools down. We kept the big moments off the board.
              No spoilers here.
            </p>
            <p className={styles.note}>
              <Sticker tone="ember" tilt={-3}>
                Concept art
              </Sticker>{" "}
              Storyboards are sketches for planning shots. The finished scenes will look different in the game.
            </p>
            <StoryboardStrip />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} id="garage" aria-labelledby="garage-h">
          <div>
            <h2 id="garage-h" className={styles.h2}>
              The Scrap-Forge garage
            </h2>
            <p className={styles.lede}>
              Out in the Desert Meridian you will want wheels. Here is our buyer&apos;s guide to the fortress buggies:
              pick a chassis, bolt on a part per slot, and fuel up on Ignition-Spark.
            </p>
            <p className={styles.note}>
              <Sticker tone="gold" tilt={2}>
                Work in progress
              </Sticker>{" "}
              Concept art only. No stats yet: the studio is still tuning them.
            </p>
            <ScrapForgeGarage />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-label="Advertisements">
          <div className={styles.ads}>
            <AdPage ad={adById("turbo")} />
            <AdPage ad={adById("arena")} />
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
