import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/assets";
import { TurnRibbon } from "@/components/battle/TurnRibbon";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import styles from "../battle.module.css";

const tab = tabByHref("/battle/turns");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BattleTurnsPage() {
  return (
    <PageTurn>
      <section className={`${styles.block} ${styles.night}`} aria-labelledby="ctb-h">
        <div className={styles.inner}>
          <span className={styles.num}>2</span>
          <h2 id="ctb-h" className={styles.h2}>
            Read the turn clock
          </h2>
          <p className={styles.lede}>
            Fast heroes act more often, and heavy moves push you back down the line. Change the weight of the
            heroes&apos; moves and watch the queue reshuffle.
          </p>
          <TurnRibbon />
          <figure className={styles.screen}>
            <Image
              src={asset("game-battle-screen").src}
              alt="The battle screen: turn order down the left, three ice crawlers across from Malakor and Lyra, and a menu of Attack, Special Move, Cast, Defend, Item and Wait."
              width={960}
              height={540}
              sizes="(max-width: 1000px) 92vw, 960px"
            />
            <figcaption>
              The new battle screen, from the game this month. The faces on the left are the queue. Work in progress.
            </figcaption>
          </figure>
        </div>
      </section>
    </PageTurn>
  );
}
