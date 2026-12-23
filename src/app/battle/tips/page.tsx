import type { Metadata } from "next";
import Link from "next/link";
import { PowerTip } from "@/components/magazine/PowerTip";
import { BATTLE_TIPS } from "@/content/battle";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import styles from "../battle.module.css";

const tab = tabByHref("/battle/tips");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function BattleTipsPage() {
  return (
    <PageTurn>
      <section className={`${styles.block} ${styles.night}`} aria-labelledby="tips-h">
        <div className={styles.inner}>
          <span className={styles.num}>4</span>
          <h2 id="tips-h" className={styles.h2}>
            Power Tips
          </h2>
          <ul className={styles.tips}>
            {BATTLE_TIPS.map((t) => (
              <li key={t.tip}>
                <PowerTip>{t.tip}</PowerTip>
              </li>
            ))}
          </ul>
          <p className={styles.next}>
            Know your enemy:{" "}
            <Link href="/battle/bestiary" transitionTypes={["page-forward"]}>
              open the Monster Manual
            </Link>
            .
          </p>
        </div>
      </section>
    </PageTurn>
  );
}
