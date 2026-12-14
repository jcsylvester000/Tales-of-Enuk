import type { ReactNode } from "react";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";
import pages from "../pages.module.css";

const section = sectionByHref("/language");
const tabs = section.tabs!;

/** The Language of Enuk: six pages under one masthead (2026-12-15, from the Enukar Language Bible, DEC-137). */
export default function LanguageLayout({ children }: { children: ReactNode }) {
  return (
    <main id="main" className={`${pages.paperPage} tex-parchment`}>
      <PageHead
        kicker={`Language feature · Pages ${tabs[0].page}–${tabs.at(-1)!.page}`}
        title={section.title}
        deck="Enukar is the old tongue of Enuk's peoples. Most folk speak Common Speech now, but the old words live on in names, greetings, songs and the carvings over every gate. Ten minutes here and you'll be greeting innkeepers like a local."
        tone="paper"
        accent="var(--glow)"
        tabs={<SectionTabs label={section.title} tabs={tabs} />}
      />
      {children}
      <IssuePager />
    </main>
  );
}
