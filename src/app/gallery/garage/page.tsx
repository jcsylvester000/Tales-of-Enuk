import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { asset } from "@/lib/assets";
import { ScrapForgeGarage } from "@/components/garage/ScrapForgeGarage";
import { BuggyTurntable } from "@/components/rally/BuggyTurntable";
import { Sticker } from "@/components/magazine/Sticker";
import { AdPage } from "@/components/backpages/AdPage";
import { adById } from "@/content/ads";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";

const tab = tabByHref("/gallery/garage");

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

export default function GalleryGaragePage() {
  const road = asset("sbq-q10-b");
  const convoy = asset("lv-fortress-07");
  const mekka = asset("lv-fortress-06");
  return (
    <PageTurn>
      <div>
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
        <section className={`${styles.block} ${styles.night}`} id="in-3d" aria-labelledby="in3d-h">
          <div>
            <h2 id="in3d-h" className={styles.h2}>
              Now in 3D: the rally buggies
            </h2>
            <p className={styles.lede}>
              Three of the garage&apos;s buggies have been built as smooth 3D models and turned into sprite stacks for
              the game: grab one and spin it. Then take one out on the{" "}
              <Link href="/arcade/rally">Glass-Dust Rally</Link> track.
            </p>
            <BuggyTurntable />
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-labelledby="roadtest-h">
          <div>
            <h2 id="roadtest-h" className={styles.h2}>
              Road test
            </h2>
            <p className={styles.lede}>
              We asked the studio what a buggy is actually for. They sent us this storyboard from a side quest in the
              Meridian, and we stopped asking.
            </p>
            <figure className={styles.figure}>
              <Image
                src={road.src}
                alt="Storyboard: Syd swings a burning sword from a speeding buggy as a raider sand-skiff gives chase."
                width={road.width}
                height={road.height}
                sizes="(max-width: 1200px) 94vw, 960px"
              />
              <figcaption>From the storyboard · concept art, the finished game will look different</figcaption>
            </figure>
            <ul className={styles.strip} aria-label="More from the motor pool">
              <li>
                <figure className={styles.figure}>
                  <Image
                    src={convoy.src}
                    alt="Storyboard: a huge armoured land-train leads a convoy of trucks, walkers and troops across the desert."
                    width={convoy.width}
                    height={convoy.height}
                    sizes="(max-width: 900px) 94vw, 560px"
                  />
                  <figcaption>The mobile base convoy. Your house, on wheels, with cannons.</figcaption>
                </figure>
              </li>
              <li>
                <figure className={styles.figure}>
                  <Image
                    src={mekka.src}
                    alt="Storyboard: three brass walking machines being repaired in a workshop bay by mechanics."
                    width={mekka.width}
                    height={mekka.height}
                    sizes="(max-width: 900px) 94vw, 560px"
                  />
                  <figcaption>The Mekka bay. Somebody left a wrench in the left knee again.</figcaption>
                </figure>
              </li>
            </ul>
          </div>
        </section>
        <section className={`${styles.block} ${styles.paper} tex-paper`} aria-label="Advertisements">
          <div className={styles.ads}>
            <AdPage ad={adById("turbo")} />
            <AdPage ad={adById("arena")} />
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
