import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { StoryboardStrip } from "@/components/storyboard/StoryboardStrip";
import { Sticker } from "@/components/magazine/Sticker";
import { STORYBOARD } from "@/content/storyboard";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";

const tab = tabByHref("/gallery/storyboards");

const PANELS = STORYBOARD.reduce((n, act) => n + act.panels.length, 0);

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: {
    images: [
      { url: "/assets/og/gallery.jpg", width: 1200, height: 630, alt: "Storyboard concept: Frostfell Post at dusk" },
    ],
  },
};

export default function GalleryStoryboardsPage() {
  return (
    <PageTurn>
      <div>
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
      </div>
    </PageTurn>
  );
}
