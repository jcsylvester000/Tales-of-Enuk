import type { Metadata } from "next";
import Image from "next/image";
import { SIDE_QUESTS } from "@/content/quests";
import { asset } from "@/lib/assets";
import pages from "../pages.module.css";
import styles from "./quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { HashForward } from "@/components/sections/HashForward";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/quests");

/** Old one-page anchors (/quests#arcade …) → their new pages. */
const LEGACY = {
  arcade: "/quests/arcade",
  vaults: "/quests/vaults",
  hunt: "/quests/hunt",
  sieges: "/quests/sieges",
};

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

export default function QuestBoardPage() {
  return (
    <PageTurn>
      <div>
        <HashForward map={LEGACY} />
        <section className={pages.block} id="board" aria-labelledby="board-h">
          <div>
            <h2 id="board-h" className={pages.h2}>
              The quest board
            </h2>
            <p className={pages.lede}>
              Every region has a few side quests pinned up in town. Here are three that won&apos;t spoil a thing.
            </p>
            <ul className={styles.board}>
              {SIDE_QUESTS.map((q, i) => (
                <li
                  key={q.id}
                  className={styles.quest}
                  data-quest={q.id}
                  style={{ ["--tilt" as string]: `${[-1.5, 1, -0.5][i]}deg` }}
                >
                  <span className={styles.pin} aria-hidden />
                  <span className={styles.questArt}>
                    <Pic id={q.id} alt="" sizes="(max-width: 900px) 90vw, 360px" />
                  </span>
                  <span className={styles.where}>{q.where}</span>
                  <h3 className={styles.questName}>{q.title}</h3>
                  <p>{q.hook}</p>
                  <figure className={styles.still}>
                    <Pic id={q.still} alt={q.stillAlt} sizes="(max-width: 900px) 90vw, 360px" />
                    <figcaption>From the storyboard · concept</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </PageTurn>
  );
}
