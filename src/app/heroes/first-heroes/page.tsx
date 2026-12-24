import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { PageTurn } from "@/components/chrome/PageTurn";
import { PixelSprite } from "@/components/fx/PixelSprite";
import { Legend } from "@/components/legend/Legend";
import styles from "@/components/legend/Legend.module.css";
import { PageHead } from "@/components/magazine/PageHead";
import { IssuePager } from "@/components/sections/IssuePager";
import { SectionTabs } from "@/components/sections/SectionTabs";
import { FIRST_HEROES } from "@/content/first-heroes";
import { sectionByHref, tabByHref } from "@/content/site";
import { asset } from "@/lib/assets";
import pages from "../../pages.module.css";

const section = sectionByHref("/heroes");
const tab = tabByHref("/heroes/first-heroes");

export const metadata: Metadata = { title: tab.title, description: tab.blurb, alternates: { canonical: tab.href } };

function Scene({ id, alt, children }: { id: string; alt: string; children: string }) {
  const a = asset(id);
  return (
    <figure className={styles.scene}>
      <Image src={a.src} alt={alt} width={a.width} height={a.height} sizes="(max-width: 1180px) 96vw, 1180px" />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

export default function FirstHeroesPage() {
  return (
    <main id="main" className={pages.night}>
      <PageHead
        kicker={`Two hundred years earlier · Page ${tab.page}`}
        title={tab.title}
        deck="Long before Malakor found that gauntlet, four heroes walked down into a mountain. Their story opens the game. Here's how it starts."
        accent="var(--ember)"
        tabs={<SectionTabs label={section.title} tabs={section.tabs!} tone="night" />}
      />
      <PageTurn>
        <div>
          <section className={pages.block} aria-labelledby="legend-h">
            <div>
              <h2 id="legend-h" className={pages.h2}>
                The Legend
              </h2>
              <p className={pages.lede}>Pull up a chair. This is how they tell it by lantern light.</p>
              <Legend />
            </div>
          </section>
          <section className={pages.block} aria-labelledby="four-h">
            <div>
              <h2 id="four-h" className={pages.h2}>
                The four who went down
              </h2>
              <p className={pages.lede}>
                People call them the Four Wardens now. Back then they were just the ones who said yes. You play as all
                four in the prologue, at the very top of their powers.
              </p>
              {FIRST_HEROES.map((h) => {
                const a = asset(`first-${h.id}`);
                return (
                  <article
                    key={h.id}
                    className={styles.hero}
                    style={{ "--c": `var(${h.colourVar})` } as CSSProperties}
                    aria-labelledby={h.id}
                    data-testid="first-hero"
                  >
                    <div className={styles.art}>
                      <Image
                        src={a.src}
                        alt={h.alt}
                        width={a.width}
                        height={a.height}
                        sizes="(max-width: 800px) 92vw, 540px"
                      />
                      <PixelSprite id={`first-${h.id}-idle`} scale={1} fps={12} className={styles.sprite} />
                    </div>
                    <div className={styles.text}>
                      <h3 id={h.id} className={styles.name}>
                        {h.name}
                      </h3>
                      <p className={styles.title}>
                        {h.title}, keeper of the {h.way}
                      </p>
                      <p className={styles.quote}>&ldquo;{h.quote}&rdquo;</p>
                      {h.story.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                      <p>
                        <strong>Carries:</strong> {h.carries}.
                      </p>
                      <ul className={styles.arts} aria-label={`${h.name}'s Arts`}>
                        {h.arts.map((x) => (
                          <li key={x.name}>
                            <b>{x.name}</b>
                            <span>{x.line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
          <section className={pages.block} aria-labelledby="after-h">
            <div>
              <h2 id="after-h" className={pages.h2}>
                They locked the door
              </h2>
              <Scene
                id="first-seal"
                alt="Four small figures raise their hands before a towering iron door as a flower of golden lines unfolds across it."
              >
                One seal, eight strokes, four pairs of hands. The door closed with a sound like a bell under water, and
                the songs all end there.
              </Scene>
            </div>
          </section>
          <section className={pages.block} aria-labelledby="part-h">
            <div>
              <h2 id="part-h" className={pages.h2}>
                Then they went four different ways
              </h2>
              <Scene
                id="first-summit"
                alt="The four heroes stand on a snowy summit at sunrise with the whole ringed world spread out below the clouds."
              >
                North, south, east and west, one each. No parade, no party. Odd, for four people who had just saved the
                world. It is almost as if they had agreed not to talk about something.
              </Scene>
              <p className={pages.note} style={{ marginTop: "var(--space-5)" }}>
                Prologue art and storyboards, work in progress. The finished game will look different.
              </p>
            </div>
          </section>
        </div>
      </PageTurn>
      <IssuePager />
    </main>
  );
}
