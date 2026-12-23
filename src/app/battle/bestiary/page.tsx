import type { Metadata } from "next";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { MonsterManual } from "@/components/bestiary/MonsterManual";
import { PowerTip } from "@/components/magazine/PowerTip";
import { ENEMIES } from "@/content/enemies";
import { tabByHref } from "@/content/site";
import styles from "./bestiary.module.css";

const tab = tabByHref("/battle/bestiary");

export const metadata: Metadata = {
  alternates: { canonical: "/battle/bestiary" },
  title: tab.title,
  description: tab.blurb,
};

export default function BestiaryPage() {
  return (
    <PageTurn>
      <section className={`${styles.page} tex-parchment`} aria-labelledby="manual-h">
        <header className={styles.head}>
          <h2 id="manual-h" className={styles.h1}>
            {tab.title}
          </h2>
          <p className={styles.deck}>
            {ENEMIES.length} things that live in the snow of Frostfell Rim. Every card starts as a shadow. Tap one to
            read its entry, and see how many you can fill in.
          </p>
        </header>
        <div className={styles.body}>
          <MonsterManual />
          <div className={styles.tip}>
            <PowerTip>
              Nearly everything here is Ice, so Fire does double damage. The armoured constructs are the exception: they
              have no element, so break their plating with Shatter first.
            </PowerTip>
            <p>
              How elements work:{" "}
              <Link href="/battle" transitionTypes={["page-back"]}>
                the Affinity Wheel
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </PageTurn>
  );
}
