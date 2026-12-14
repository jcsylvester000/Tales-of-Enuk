import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";
import styles from "../quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/quests/sieges");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
  openGraph: {
    images: [
      {
        url: "/assets/og/quests.jpg",
        width: 1200,
        height: 630,
        alt: "A buggy at a dig site above a golden desert vault",
      },
    ],
  },
};

function Pic({ id, alt, sizes }: { id: string; alt: string; sizes: string }) {
  const a = asset(id);
  return <Image src={a.src} alt={alt} width={a.width} height={a.height} sizes={sizes} />;
}

export default function QuestSiegesPage() {
  return (
    <PageTurn>
      <section className={pages.block} id="sieges" aria-labelledby="sieges-h">
        <div className={styles.siege}>
          <figure>
            <Pic
              id="sb-c3-s02-d"
              alt="Storyboard: heroes on the walls of a fortress as enemies swarm the gate."
              sizes="(max-width: 900px) 90vw, 560px"
            />
            <figcaption>Storyboard concept. The finished battle will look different.</figcaption>
          </figure>
          <div>
            <h2 id="sieges-h" className={pages.h2}>
              Fortification Battles
            </h2>
            <p className={pages.lede}>
              Some towns need more than a hero. Plan the walls, place the turrets and traps, then hold the line.
            </p>
            <ul className={styles.rules}>
              <li>Attacks come in rounds, each one tougher than the last.</li>
              <li>Between rounds you get a moment to repair and build.</li>
              <li>Turrets and traps take their own turns, right alongside your heroes.</li>
            </ul>
          </div>
        </div>
      </section>
    </PageTurn>
  );
}
