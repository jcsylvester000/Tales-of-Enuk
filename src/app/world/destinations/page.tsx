import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PageTurn } from "@/components/chrome/PageTurn";
import { DangerMeter } from "@/components/world/DangerMeter";
import { SurpriseTrip } from "@/components/world/SurpriseTrip";
import { DESTINATIONS, RING_MAPS, destinationHref, placeOf } from "@/content/destinations";
import { RINGS } from "@/content/regions";
import { tabByHref } from "@/content/site";
import { asset } from "@/lib/assets";
import styles from "../places.module.css";

const tab = tabByHref("/world/destinations");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: { images: [{ url: "/assets/og/world.jpg", width: 1200, height: 630, alt: "The world of Enuk" }] },
};

/** Batch 12 The travel guide: every place on the map as a postcard, ring by ring. Each one opens its own page. */
export default function DestinationsPage() {
  const world = asset("lv-world-01");
  return (
    <PageTurn>
      <div className={styles.index}>
        <section className={styles.intro} aria-labelledby="dest-index-h">
          <figure className={styles.world}>
            <Image
              src={world.src}
              alt="The whole world of Enuk from above: a ring of ice cliffs, a ring of green forest and a desert at the centre around a glowing crater."
              width={world.width}
              height={world.height}
              priority
              sizes="(max-width: 900px) 92vw, 680px"
            />
            <figcaption>Storyboard concept art. The finished game will look different.</figcaption>
          </figure>
          <div>
            <h2 id="dest-index-h" className={styles.h2}>
              Where to go in Enuk
            </h2>
            <p className={styles.welcome}>
              Twelve destinations, three rings, one very long walk. Pick a postcard to see what&apos;s waiting when you
              get there: the town, the dungeons, the places you&apos;ll fight and what to pack.
            </p>
          </div>
        </section>

        <SurpriseTrip
          trips={DESTINATIONS.map((d) => ({ id: d.place, href: destinationHref(d), name: placeOf(d).place.name }))}
        />

        {RINGS.map((ring) => {
          const map = asset(RING_MAPS[ring.id].id);
          const list = DESTINATIONS.filter((d) => d.ring === ring.id);
          return (
            <section
              key={ring.id}
              id={`dest-${ring.id}`}
              className={styles.ringBlock}
              aria-labelledby={`dest-${ring.id}-h`}
            >
              <figure className={styles.ringMap}>
                <Image
                  src={map.src}
                  alt={RING_MAPS[ring.id].alt}
                  width={map.width}
                  height={map.height}
                  sizes="(max-width: 900px) 92vw, 380px"
                />
                <figcaption className={styles.mapCap}>Ring {ring.numeral} from above · concept</figcaption>
              </figure>
              <div>
                <h3 id={`dest-${ring.id}-h`} className={styles.ringHead}>
                  Ring {ring.numeral}: {ring.name}
                </h3>
                <p className={styles.ringSub}>
                  {ring.tagline} · Chapter {ring.chapter}
                </p>
                <ul className={styles.rack} data-testid={`rack-${ring.id}`}>
                  {list.map((d, n) => {
                    const { place } = placeOf(d);
                    const pic = asset(d.postcard);
                    return (
                      <li key={d.place}>
                        <Link
                          href={destinationHref(d)}
                          className={styles.card}
                          data-dest={d.place}
                          style={{ "--tilt": `${[-1.4, 1, -0.6, 1.6][n % 4]}deg` } as CSSProperties}
                        >
                          <span className={styles.cardPic}>
                            <Image src={pic.src} alt="" width={pic.width} height={pic.height} sizes="260px" />
                          </span>
                          <span className={styles.cardName}>{place.name}</span>
                          <span className={styles.cardMeta}>
                            {place.kind}
                            <DangerMeter level={d.danger} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
    </PageTurn>
  );
}
