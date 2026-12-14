import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { BACK_PAGES } from "@/content/site";
import pages from "../pages.module.css";

const tabs = BACK_PAGES.tabs!;

/** Batch 10 The Back Pages as five pages: letters, hotline, reviews, contest, printables. */
export default function BackPagesLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={`${pages.paperPage} tex-parchment`}>
      <PageHead
        kicker={`The back of the issue · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={BACK_PAGES.title}
        deck="Mail from across the rings, a hotline for stuck adventurers, the heroes' own reviews, a contest and things to print. Everything on these pages comes from inside the world of Enuk."
        tone="paper"
        accent="var(--ember)"
        tabs={<SectionTabs label={BACK_PAGES.title} tabs={tabs} />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
