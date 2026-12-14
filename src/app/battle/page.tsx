import type { Metadata } from "next";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { AffinityWheel } from "@/components/battle/AffinityWheel";
import { TurnRibbon } from "@/components/battle/TurnRibbon";
import { TechCards } from "@/components/battle/TechCards";
import { PowerTip } from "@/components/magazine/PowerTip";
import { BATTLE_TIPS } from "@/content/battle";
import { sectionByHref } from "@/content/site";
import styles from "./battle.module.css";

const section = sectionByHref("/battle");

export const metadata: Metadata = {
  alternates: { canonical: "/battle" },
  title: section.title,
  description: `${section.blurb} The Affinity Wheel, how the turn clock works, and two Double Techs in action.`,
};

export default function BattlePage() {
  return (
    <PageTurn>
      <main id="main" className={styles.page}>
        <header className={`${styles.head} tex-halftone`}>
          <div className={styles.headInner}>
            <span className={styles.kicker}>Strategy guide · Page {section.page}</span>
            <h1 className={styles.h1}>{section.title}</h1>
            <p className={styles.deck}>
              Enuk fights on a clock, not in rounds. Know your elements, watch the queue, and save your Gauge for the
              moment two heroes can strike as one.
            </p>
          </div>
        </header>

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
              <Link href="/bestiary" transitionTypes={["page-forward"]}>
                open the Monster Manual
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </PageTurn>
  );
}
