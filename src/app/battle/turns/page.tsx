import type { Metadata } from "next";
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
        </div>
      </section>
    </PageTurn>
  );
}
