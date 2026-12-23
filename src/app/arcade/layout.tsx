import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import pages from "../pages.module.css";

const section = sectionByHref("/arcade");
const tabs = section.tabs!;

/** Batch 19 The Arcade: the games moved out of Side Quests into a section of their own. */
export default function ArcadeLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`The Arcade · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={section.title}
        deck="Neo-Luxor's arcade hall, brought to your browser. Play the cabinets, fill your stamp card, and cash your tokens in at the prize counter."
        accent="var(--ember)"
        tabs={<SectionTabs label={section.title} tabs={tabs} tone="night" />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
