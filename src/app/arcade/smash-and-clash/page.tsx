import type { Metadata } from "next";
import Link from "next/link";
import { SmashClash } from "@/components/arcade/SmashClash";
import { PageTurn } from "@/components/chrome/PageTurn";
import { tabByHref } from "@/content/site";
import pages from "../../pages.module.css";
import styles from "../../quests/quests.module.css";

const tab = tabByHref("/arcade/smash-and-clash");

export const metadata: Metadata = {
  title: tab.title,
  description: tab.blurb,
  alternates: { canonical: tab.href },
};

const MOVES: [string, string, string][] = [
  ["Run", "← → or A D", "Hold into a wall in the air to cling, then jump to kick off."],
  ["Jump", "Space or J", "Tap for a hop, hold for full height. Jump again in the air (it needs a moment to recharge)."],
  [
    "Attack",
    "K or X",
    "Three hits in a row, and every swing throws a Sonic Blade. In the air it becomes a spin that bounces off heads.",
  ],
  ["Guard", "L or C", "Hold to stop anything from the front. Catch a hit just in time and the attacker staggers."],
  ["Dash", "Shift", "Low and fast: shots at chest height go over him."],
  ["Aether Burst", "I or V", "Clears the screen. You have four; every 15 kills earns one back."],
];

/** Batch 18 Smash and Clash: stage 1 of the game's own arcade side-scroller, playable in the browser. */
export default function SmashPage() {
  return (
    <PageTurn>
      <section className={`${pages.block} ${pages.night}`} id="smash" aria-labelledby="smash-h">
        <div>
          <h2 id="smash-h" className={pages.h2}>
            Run, jump, slash
          </h2>
          <p className={pages.lede}>
            There&apos;s an old-school side-scroller hidden in the game&apos;s arcade, and here is its first stage. A
            war is raging over the Frostfell Front. Get Malakor along the ridge, up the watchtower or through the
            cracked wall, and past the Ice Behemoth. You have five lives.
          </p>
          <SmashClash />
          <p className={pages.note}>
            Work in progress: the version in the game has more stages and bosses, and will look and play differently.
          </p>
        </div>
      </section>
      <section className={`${pages.block} ${pages.paper} tex-paper`} aria-labelledby="moves-h">
        <div>
          <h2 id="moves-h" className={pages.h2}>
            How to play
          </h2>
          <dl className={styles.moves}>
            {MOVES.map(([name, keys, note]) => (
              <div key={name}>
                <dt>
                  {name} <kbd>{keys}</kbd>
                </dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
          <p className={pages.lede}>
            Glowing orbs hold one power at a time: Sonic Storm, the Gauntlet of Dawn (it breaks cracked walls), Tempest
            Boots or a Celestial Ward. Get hit and you lose it. Clear the stage quickly and without falling for an S
            rank, then spend your tokens at <Link href="/arcade#prizes">the prize counter</Link>.
          </p>
        </div>
      </section>
    </PageTurn>
  );
}
