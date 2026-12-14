import type { Metadata } from "next";
import { AffinityWheel } from "@/components/battle/AffinityWheel";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import styles from "./battle.module.css";

const tab = tabByHref("/battle");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BattleWheelPage() {
  return (
    <PageTurn>
      <section className={`${styles.block} tex-paper`} aria-labelledby="wheel-h">
        <div className={styles.inner}>
          <span className={styles.num}>1</span>
          <h2 id="wheel-h" className={styles.h2}>
            The Affinity Wheel
          </h2>
          <p className={styles.lede}>
            Five elements on the rim, Aether at the hub. Pick one to see what it hunts and what hunts it.
          </p>
          <AffinityWheel />
        </div>
      </section>
    </PageTurn>
  );
}
