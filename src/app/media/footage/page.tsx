import type { Metadata } from "next";
import { PageTurn } from "@/components/chrome/PageTurn";
import { GameFootage } from "@/components/media/GameFootage";
import { tabByHref } from "@/content/site";
import styles from "../../pages.module.css";

const tab = tabByHref("/media/footage");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

export default function MediaFootagePage() {
  return (
    <PageTurn>
      <section className={`${styles.block} ${styles.night}`} aria-label="Footage and music from the game">
        <div>
          <p className={styles.lede}>
            No mock-ups this time: the intro film, and clips captured from the game itself, mid-development. Press play
            on any of them. Everything here is a work in progress, and the finished game will look and sound different.
          </p>
          <GameFootage />
        </div>
      </section>
    </PageTurn>
  );
}
