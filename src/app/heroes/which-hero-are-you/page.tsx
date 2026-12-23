import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { HeroQuiz } from "@/components/quiz/HeroQuiz";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref, tabByHref } from "@/content/site";
import pages from "../../pages.module.css";

const section = sectionByHref("/heroes");
const tab = tabByHref("/heroes/which-hero-are-you");

export const metadata: Metadata = { title: tab.title, description: tab.blurb, alternates: { canonical: tab.href } };

export default function WhichHeroPage() {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`Pop quiz · Page ${tab.page}`}
        title={tab.title}
        deck="Fearless leader? Walking wall? Danger to doors? Answer seven questions and we'll tell you who you'd be."
        accent="var(--ember)"
        tabs={<SectionTabs label={section.title} tabs={section.tabs!} tone="night" />}
      />
      <PageTurn>
        <section className={pages.block} aria-label="The quiz">
          <HeroQuiz />
        </section>
      </PageTurn>
      <IssuePager />
    </main>
  );
}
