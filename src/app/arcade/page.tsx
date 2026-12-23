import type { Metadata } from "next";
import Image from "next/image";
import { Sticker } from "@/components/magazine/Sticker";
import { Cabinets, PrizeCounter, StampCard } from "@/components/arcade/ArcadeHub";
import { Daily } from "@/components/daily/Daily";
import { asset } from "@/lib/assets";
import pages from "../pages.module.css";
import styles from "../quests/quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/arcade");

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

export default function QuestArcadePage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.night}`} id="play" aria-labelledby="play-h">
        <div>
          <h2 id="play-h" className={pages.h2}>
            Insert coin
          </h2>
          <p className={pages.lede}>
            These cabinets really work. Play them right here, earn Arcade Tokens, and take something home from the prize
            counter below.
          </p>
          <Cabinets />
        </div>
      </section>
      <Daily />
      <section className={`${pages.block} ${pages.paper} tex-paper`} id="stamps" aria-labelledby="stamps-h">
        <div>
          <h2 id="stamps-h" className={pages.h2}>
            Your stamp card
          </h2>
          <p className={pages.lede}>
            There are things to find on almost every page of this magazine. Each new stamp is worth five tokens.
          </p>
          <StampCard />
        </div>
      </section>
      <section className={`${pages.block} ${pages.paper} tex-paper`} id="arcade" aria-labelledby="arcade-h">
        <div className={styles.arcade}>
          <div className={styles.arcadeText}>
            <h2 id="arcade-h" className={pages.h2}>
              The arcade in the game
            </h2>
            <p className={pages.lede}>
              Neo-Luxor runs on two currencies: gold, and Arcade Tokens. Win tokens at the arcade tables, the dune races
              and the Grand Arena, then cash them in at the prize counter.
            </p>
            <ul className={styles.rules}>
              <li>Tokens are for fun: you can&apos;t swap them for gold.</li>
              <li>Prizes are décor you ship home to your fortresses, and a well-decorated fortress fights harder.</li>
              <li>Save up for the VIP archives and their rare data slates.</li>
            </ul>
            <p className={pages.note}>
              <Sticker tone="ember" tilt={-2}>
                Still in the works
              </Sticker>{" "}
              The game&apos;s own arcade line-up is still being decided. Concept art only.
            </p>
          </div>
          <figure className={styles.hall}>
            <Pic
              id="q-arcade-hall"
              alt="The Neo-Luxor arcade hall: gold domes, palm trees and a neon joystick sign over the doors."
              sizes="(max-width: 900px) 90vw, 480px"
            />
            <figcaption>The arcade hall, from the game&apos;s pixel town</figcaption>
          </figure>
        </div>
        <div>
          <h3 className={styles.h3} id="prizes">
            At the prize counter
          </h3>
          <PrizeCounter />
        </div>
      </section>
    </PageTurn>
  );
}
