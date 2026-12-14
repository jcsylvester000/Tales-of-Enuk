import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import pages from "../pages.module.css";

const section = sectionByHref("/media");
const tabs = section.tabs!;

/** Batch 10 Media as three pages: the TV, the demo disc and the sampler tape. */
export default function MediaLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`Media · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={section.title}
        deck="Dim the lights, pull the TV closer and grab the disc that came taped to the cover. This one's for watching and listening."
        accent="var(--el-light)"
        tabs={<SectionTabs label={section.title} tabs={tabs} tone="night" />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
