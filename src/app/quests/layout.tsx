import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import pages from "../pages.module.css";

const section = sectionByHref("/quests");
const tabs = section.tabs!;

/** Batch 10 Side Quests & Mini-Games as five pages under one masthead. */
export default function QuestsLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`Side Quests & Mini-Games · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={section.title}
        deck="The story is only half the trip. Between the big moments, Enuk is packed with odd jobs, buried vaults, bounty hunts and a whole city of arcade games. Here's what we found when we went off the main road."
        accent="var(--gold)"
        tabs={<SectionTabs label={section.title} tabs={tabs} tone="night" />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
