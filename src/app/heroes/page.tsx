import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { HeroSelect } from "@/components/heroes/HeroSelect";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { sectionByHref } from "@/content/site";

const section = sectionByHref("/heroes");

export const metadata: Metadata = {
  alternates: { canonical: "/heroes" },
  title: section.title,
  description: "Seven strangers, one failing world. Meet Malakor, Lyra, Vesper, Kaelen, Bardock, Cera and Syd.",
};

export default function HeroesPage() {
  return (
    <PageTurn>
      <main id="main">
        <SectionTabs label={section.title} tabs={section.tabs!} tone="night" />
        <HeroSelect />
      </main>
    </PageTurn>
  );
}
