import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PageHead } from "@/components/magazine/PageHead";
import { PowerTip } from "@/components/magazine/PowerTip";
import { Sticker } from "@/components/magazine/Sticker";
import { PrismPuzzle } from "@/components/quests/PrismPuzzle";
import { DUNGEON_TIERS, PRIZES, SIDE_QUESTS, VAULT_PIECES } from "@/content/quests";
import { sectionByHref } from "@/content/site";
import { asset } from "@/lib/assets";
import pages from "../pages.module.css";
import styles from "./quests.module.css";

const section = sectionByHref("/quests");

export const metadata: Metadata = {
  alternates: { canonical: "/quests" },
  title: section.title,
  description:
    "Side quests, the Neo-Luxor arcade, buried desert vaults, the Hunt and Fortification Battles in ENUK – Tales of Luna. Plus a prism puzzle you can play right here.",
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

export default function QuestsPage() {
  return (
    <PageTurn>
      <main id="main" className={pages.night}>
        <PageHead
          kicker={`Side Quests & Mini-Games · Page ${section.page}`}
          title={section.title}
          deck="The story is only half the trip. Between the big moments, Enuk is packed with odd jobs, buried vaults, bounty hunts and a whole city of arcade games. Here's what we found when we went off the main road."
          accent="var(--gold)"
        />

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
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${pages.block} ${pages.paper} tex-paper`} id="arcade" aria-labelledby="arcade-h">
          <div className={styles.arcade}>
            <div className={styles.arcadeText}>
              <h2 id="arcade-h" className={pages.h2}>
                The Neo-Luxor arcade
              </h2>
              <p className={pages.lede}>
                Neo-Luxor runs on two currencies: gold, and Arcade Tokens. Win tokens at the arcade tables, the dune
                races and the Grand Arena, then cash them in at the prize counter.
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
                The full line-up of arcade games is still being decided. Concept art only.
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
            <h3 className={styles.h3}>At the prize counter</h3>
            <ul className={styles.prizes}>
              {PRIZES.map((p) => (
                <li key={p.id} className={styles.prize} data-prize={p.id}>
                  <Pic id={p.id} alt="" sizes="150px" />
                  <strong>{p.name}</strong>
                  <span>{p.note}</span>
                </li>
              ))}
              <li className={styles.prize}>
                <Pic id="q-data-slate" alt="" sizes="150px" />
                <strong>VIP Data Slate</strong>
                <span>Old records from before the cities. What&apos;s on them? Play and find out.</span>
              </li>
            </ul>
          </div>
        </section>

        <section className={pages.block} id="vaults" aria-labelledby="vaults-h">
          <div>
            <h2 id="vaults-h" className={pages.h2}>
              Ancient dungeons of the Meridian
            </h2>
            <div className={styles.vaultIntro}>
              <p className={pages.lede}>
                Somewhere under the dunes are sealed vaults older than any city. Punch through the sand in your buggy
                and head down. Each dig is built fresh, three floors deep, and if you fall inside you lose any loot you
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

        <section className={`${pages.block} ${pages.paper} tex-paper`} id="hunt" aria-labelledby="hunt-h">
          <div className={styles.hunt}>
            <div>
              <h2 id="hunt-h" className={pages.h2}>
                The Hunt
              </h2>
              <p className={pages.lede}>
                Ten bounty posters across the Heartlands, each one a legendary beast. Follow the clues into the wild,
                win the fight, and bring back proof.
              </p>
              <ul className={styles.rules}>
                <li>Sell hides and cores to poachers for gold.</li>
                <li>Or take them to a master armourer and craft elemental armour.</li>
              </ul>
              <p>
                <Link href="/world#ring-heartlands" transitionTypes={["page-back"]}>
                  See the bounty board on the World map
                </Link>
              </p>
            </div>
            <ul className={styles.trophies}>
              <li>
                <Pic
                  id="q-hunt-hide"
                  alt="A rolled beast hide tied with rope, with a claw hanging from it."
                  sizes="200px"
                />
                <strong>Hide</strong>
              </li>
              <li>
                <Pic id="q-hunt-core" alt="A glowing green beast core set in a thorny gold frame." sizes="200px" />
                <strong>Core</strong>
              </li>
            </ul>
          </div>
        </section>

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
      </main>
    </PageTurn>
  );
}
