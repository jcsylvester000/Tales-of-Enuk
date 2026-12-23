import type { ReactNode } from "react";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import styles from "./battle.module.css";

const section = sectionByHref("/battle");
const tabs = section.tabs!;

/** Batch 10 The Battle Strategy Guide as five pages under one masthead. */
export default function BattleLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={styles.page}>
      <header className={`${styles.head} tex-halftone`}>
        <div className={styles.headInner}>
          <span className={styles.kicker}>
            Strategy guide · Pages {tabs[0].page}–{tabs.at(-1)!.page}
          </span>
          <h1 className={styles.h1}>{section.title}</h1>
          <p className={styles.deck}>
            Enuk fights on a clock, not in rounds. Know your elements, watch the queue, and save your Gauge for the
            moment two heroes can strike as one.
          </p>
        </div>
        <div className={styles.tabRow}>
          <SectionTabs label={section.title} tabs={tabs} tone="night" />
        </div>
      </header>
      {children}
      <IssuePager />
    </main>
  );
}
