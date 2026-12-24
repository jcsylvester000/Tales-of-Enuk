import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { Sticker } from "@/components/magazine/Sticker";
import { StageBuilder } from "@/components/workbench/StageBuilder";
import { TilePainter } from "@/components/workbench/TilePainter";
import { Turntable } from "@/components/workbench/Turntable";
import { CUTAWAYS, SHELVES, STAGES, SWATCHES, extraSheets } from "@/content/workbench";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";
import wb from "@/components/workbench/Workbench.module.css";

const tab = tabByHref("/gallery/workbench");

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

/**
 * Batch 13 The Workbench: Frostfell's 3D reference art. Every building and prop is painted from four sides,
 * from above and in 3D, then taken apart, so the 3D artists can build it piece by piece (DEC-139, DEC-141-LL).
 */
export default function GalleryWorkbenchPage() {
  return (
    <PageTurn>
      <div>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-labelledby="wb-h">
          <div>
            <h2 id="wb-h" className={styles.h2}>
              On the workbench: Frostfell in 3D
            </h2>
            <p className={styles.lede}>
              Frostfell is being rebuilt in 3D. Before anyone models a house, the artists paint it from the front, both
              sides, the back and the top, then pull it apart into roofs, doors, chimneys and lamps, so every piece can
              be built and fitted back together. Here&apos;s their workbench, now with twelve buildings from Solitude
              Outpost next door. Pick something up and turn it round.
            </p>
            <div className={wb.stickerRow}>
              <Sticker tone="ember">Work in progress</Sticker>
            </div>
            <Turntable shelves={SHELVES} />
            <p className={`${styles.note} ${wb.after}`}>
              Reference art for the 3D build. The finished game will look different. Want to see the place itself?{" "}
              <Link href="/world/frostfell/frostfell-post">Visit Frostfell Post</Link>.
            </p>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-labelledby="paint-h">
          <div>
            <h2 id="paint-h" className={styles.h2}>
              Paint a patch of the Rim
            </h2>
            <p className={styles.lede}>
              Levels are built from ground tiles like these, snapped together on a grid. Pick a tile, then click squares
              to lay it down. Make a path, a pond, a plaza. Make a mess. Nobody&apos;s checking.
            </p>
            <TilePainter swatches={SWATCHES} />
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-labelledby="stage-h">
          <div>
            <h2 id="stage-h" className={styles.h2}>
              Building a battle stage
            </h2>
            <p className={styles.lede}>
              Every fight happens on a little stage. It starts as a bare floor plate, then gets its scenery. Drag the
              slider to build each one.
            </p>
            <ul className={wb.stages} data-testid="stages">
              {STAGES.map((s) => (
                <li key={s.code}>
                  <StageBuilder stage={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-labelledby="cut-h">
          <div>
            <h2 id="cut-h" className={styles.h2}>
              Cutaways: how high is everything?
            </h2>
            <p className={styles.lede}>
              Frostfell isn&apos;t flat: the town floats, the road climbs and the Fissure drops a long way. These
              sliced-open sheets tell the builders exactly how high every floor, ledge and staircase sits.
            </p>
            <ul className={wb.cutaways} data-testid="cutaways">
              {CUTAWAYS.map((c) => (
                <li key={c.code}>
                  <figure className={wb.blueprint}>
                    <Image
                      src={c.pic.src}
                      alt={c.alt}
                      width={c.pic.width}
                      height={c.pic.height}
                      sizes="(max-width: 900px) 92vw, 560px"
                    />
                    <figcaption>
                      <strong>{c.name}.</strong> {c.note}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
            <ul className={styles.strip} aria-label="Odds and ends from the Fissure">
              <li>
                <figure className={wb.blueprint}>
                  <Image
                    src={extraSheets.chest.src}
                    alt="An ancient stone-and-gold chest from five angles, shut and then open and glowing."
                    width={extraSheets.chest.width}
                    height={extraSheets.chest.height}
                    sizes="(max-width: 900px) 92vw, 560px"
                  />
                  <figcaption>
                    <strong>The chest.</strong> Shut, then open. Five of these are hidden in the Fissure.
                  </figcaption>
                </figure>
              </li>
              <li>
                <figure className={wb.blueprint}>
                  <Image
                    src={extraSheets.crystals.src}
                    alt="Rows of blue ice crystals and spikes in three sizes."
                    width={extraSheets.crystals.width}
                    height={extraSheets.crystals.height}
                    sizes="(max-width: 900px) 92vw, 560px"
                  />
                  <figcaption>
                    <strong>Ice spikes.</strong> Small, medium and please-don&apos;t-fall-on-these.
                  </figcaption>
                </figure>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
