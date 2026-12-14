import type { Metadata } from "next";
import { TechCards } from "@/components/battle/TechCards";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import styles from "../battle.module.css";

const tab = tabByHref("/battle/techs");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BattleTechsPage() {
  return (
    <PageTurn>
      <section className={`${styles.block} tex-paper`} aria-labelledby="tech-h">
        <div className={styles.inner}>
          <span className={styles.num}>3</span>
          <h2 id="tech-h" className={styles.h2}>
            Techs: two heroes, one move
          </h2>
          <p className={styles.lede}>Click a card to replay the move. Hover for the foil.</p>
          <TechCards />
        </div>
      </section>
    </PageTurn>
  );
}
