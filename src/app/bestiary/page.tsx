import type { Metadata } from "next";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { MonsterManual } from "@/components/bestiary/MonsterManual";
import { PowerTip } from "@/components/magazine/PowerTip";
import { ENEMIES } from "@/content/enemies";
import { sectionByHref } from "@/content/site";
import styles from "./bestiary.module.css";

const section = sectionByHref("/bestiary");

export const metadata: Metadata = {
  alternates: { canonical: "/bestiary" },
  title: section.title,
  description: `${section.blurb} ${ENEMIES.length} foes of Frostfell Rim, from the field guide of the game's own journal.`,
};

export default function BestiaryPage() {
  return (
    <PageTurn>
      <main id="main" className={`${styles.page} tex-parchment`}>
        <header className={styles.head}>
          <span className={styles.kicker}>Monster Manual · Page {section.page}</span>
          <h1 className={styles.h1}>{section.title}</h1>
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
                the Battle Strategy Guide
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </PageTurn>
  );
}
