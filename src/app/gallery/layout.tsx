import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import pages from "../pages.module.css";

const section = sectionByHref("/gallery");
const tabs = section.tabs!;

/** Batch 10 The Gallery as three pages: posters, storyboards, the garage. */
export default function GalleryLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`Gallery · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={section.title}
        deck="Seventeen pieces of key art straight from the studio wall, a dev-diary page of storyboards and a trip to the buggy garage. Unfold your favourite poster and take it home as a wallpaper."
        accent="var(--glow)"
        tabs={<SectionTabs label={section.title} tabs={tabs} tone="night" />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
