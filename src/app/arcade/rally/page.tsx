import type { Metadata } from "next";
import pages from "../../pages.module.css";
import styles from "../../quests/quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import { RallyGame } from "@/components/rally/RallyGame";
import { BuggyTurntable } from "@/components/rally/BuggyTurntable";

const tab = tabByHref("/arcade/rally");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

/** Batch 17 Glass-Dust Rally: a web race, the three sprite-stack buggies, and footage from the game. */
export default function RallyPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.night}`} id="rally" aria-labelledby="rally-h">
        <div>
          <h2 id="rally-h" className={pages.h2}>
            Take the wheel
          </h2>
          <p className={pages.lede}>
            The Scrap-Forge crews race their buggies round the Mirage Oasis, and you&apos;re in. This is a lighter
            version of the race in the game, made to run in your browser: same track, same buggies, same rivals, fewer
            bells and whistles. Arrow keys or W A S D to drive; hold Space while you turn to drift, and let go for a
            turbo. On a phone, use the buttons under the screen.
          </p>
          <RallyGame />
          <p className={pages.note}>
            Work in progress: the race in the finished game has items, jumps and more, and will look different.
          </p>
        </div>
      </section>

      <section className={`${pages.block} ${pages.paper} tex-paper`} id="buggies" aria-labelledby="buggies-h">
        <div>
          <h2 id="buggies-h" className={pages.h2}>
            The rally garage
          </h2>
          <p className={pages.lede}>
            Three new buggies, built in 3D and drawn in the game as sprite stacks, a pile of thin slices that turns like
            a real model. Drag one round, or click it and use the arrow keys.
          </p>
          <BuggyTurntable />
        </div>
      </section>

      <section className={`${pages.block} ${pages.night}`} id="rally-footage" aria-labelledby="footage-h">
        <div>
          <h2 id="footage-h" className={pages.h2}>
            The real thing
          </h2>
          <p className={pages.lede}>
            A full three-lap race, captured from the game in development: drift turbos, boost pads, elemental items and
            a lot of bumping.
          </p>
          <div className={styles.footage}>
            <video
              controls
              preload="none"
              playsInline
              poster="/media/dev/glass-dust-rally.jpg"
              width={960}
              height={540}
              aria-label="Glass-Dust Rally, 2:06, captured from the game in development"
            >
              <source src="/media/dev/glass-dust-rally.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
    </PageTurn>
  );
}
