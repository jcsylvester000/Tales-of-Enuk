import type { Metadata } from "next";
import Image from "next/image";
import { PowerTip } from "@/components/magazine/PowerTip";
import { PrismPuzzle } from "@/components/quests/PrismPuzzle";
import { DUNGEON_TIERS, VAULT_PIECES } from "@/content/quests";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";
import styles from "../quests.module.css";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";

const tab = tabByHref("/quests/vaults");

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

export default function QuestVaultsPage() {
  return (
    <PageTurn>
      <section className={pages.block} id="vaults" aria-labelledby="vaults-h">
        <div>
          <h2 id="vaults-h" className={pages.h2}>
            Ancient dungeons of the Meridian
          </h2>
          <div className={styles.vaultIntro}>
            <p className={pages.lede}>
              Somewhere under the dunes are sealed vaults older than any city. Punch through the sand in your buggy and
              head down. Each dig is built fresh, three floors deep, and if you fall inside you lose any loot you
              haven&apos;t carried out.
            </p>
            <figure className={styles.card}>
              <Pic
                id="q-ancient-dungeons-card"
                alt="A buggy parked at a dig site above a vast golden vault full of light."
                sizes="(max-width: 900px) 90vw, 440px"
              />
            </figure>
          </div>
          <ul className={pages.strip} aria-label="Getting in">
            <li>
              <figure className={pages.figure}>
                <Pic
                  id="lv-fortress-09"
                  alt="Storyboard: heroes ram a six-wheeled buggy through collapsing sand, revealing a golden domed vault below."
                  sizes="(max-width: 900px) 90vw, 560px"
                />
                <figcaption>Step one: hit the quicksand hard enough. Storyboard concept.</figcaption>
              </figure>
            </li>
            <li>
              <figure className={pages.figure}>
                <Pic
                  id="lv-dungeons-11"
                  alt="Storyboard: four heroes on a sandy ledge inside a ruin of arches, aqueducts and a brass astrolabe."
                  sizes="(max-width: 900px) 90vw, 560px"
                />
                <figcaption>Step two: you&apos;re in. The aqueducts go down a long way. Storyboard concept.</figcaption>
              </figure>
            </li>
          </ul>
          <ol className={styles.tiers}>
            {DUNGEON_TIERS.map((t, i) => (
              <li key={t.id}>
                <Pic id={t.id} alt={`${t.name}, an empty vault hall`} sizes="(max-width: 900px) 90vw, 360px" />
                <span className={styles.floor}>Floor {i + 1}</span>
                <strong>{t.name}</strong>
                <span>{t.note}</span>
              </li>
            ))}
          </ol>
          <ul className={styles.pieces} aria-label="What you find in a vault">
            {VAULT_PIECES.map((v) => (
              <li key={v.id}>
                <Pic id={v.id} alt="" sizes="120px" />
                <strong>{v.name}</strong>
                <span>{v.note}</span>
              </li>
            ))}
          </ul>
          <div className={styles.try}>
            <div>
              <h3 className={styles.h3} id="puzzle-h">
                Try it: the solar-prism puzzle
              </h3>
              <p>
                The vaults are locked with sunlight. Turn the brass prisms so the beam from the emitter on the left
                reaches the sealed door on the right. In the game the same beams can also burn through enemy shields.
              </p>
              <PowerTip>One prism isn&apos;t on the beam&apos;s path at all. Don&apos;t let it fool you.</PowerTip>
            </div>
            <section aria-labelledby="puzzle-h">
              <PrismPuzzle />
            </section>
          </div>
        </div>
      </section>
    </PageTurn>
  );
}
