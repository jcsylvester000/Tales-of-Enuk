import { PageTurn } from "@/components/chrome/PageTurn";
import { TitleGate } from "@/components/cover/TitleGate";
import { Cover } from "@/components/cover/Cover";
import { ContentsStrip } from "@/components/cover/ContentsStrip";
import { FalloutCard } from "@/components/cover/FalloutCard";
import { AttractMode } from "@/components/cover/AttractMode";

/** Page 01: the title gate (first visit only), the cover, and the table of contents. */
export default function Home() {
  return (
    <>
      <TitleGate />
      <PageTurn>
        <main id="main">
          <Cover />
          <ContentsStrip />
        </main>
      </PageTurn>
      <FalloutCard />
      <AttractMode />
    </>
  );
}
