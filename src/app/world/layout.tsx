import type { ReactNode } from "react";
import { Sticker } from "@/components/magazine/Sticker";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import styles from "./world.module.css";

const section = sectionByHref("/world");
const tabs = section.tabs!;

/** Batch 10 The World as a chapter of pages: the title and index tabs stay, the page underneath turns. */
export default function WorldLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={`${styles.page} tex-parchment`}>
      <header className={styles.head}>
        <span className={styles.kicker}>
          World feature · Pages {tabs[0].page}–{tabs.at(-1)!.page}
        </span>
        <h1 className={styles.h1}>{section.title}</h1>
        <p className={styles.deck}>
          A world built in rings: frozen tundra on the outside, green heartlands in the middle and a desert of glass at
          the centre. Here is the map. Where it leads is up to you.
        </p>
        <span className={styles.sticker}>
          <Sticker tone="ember" tilt={6}>
            Pull-out map inside!
          </Sticker>
        </span>
      </header>
      <SectionTabs label={section.title} tabs={tabs} />
      <div className={styles.body}>{children}</div>
      <IssuePager />
    </main>
  );
}
