import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { HeroSelect } from "@/components/heroes/HeroSelect";
import { SECTIONS } from "@/content/site";

const section = SECTIONS[2];

export const metadata: Metadata = {
  title: section.title,
  description: "Seven strangers, one failing world. Meet Malakor, Lyra, Vesper, Kaelen, Bardock, Cera and Syd.",
};

export default function HeroesPage() {
  return (
    <PageTurn>
      <main id="main">
        <HeroSelect />
      </main>
    </PageTurn>
  );
}
