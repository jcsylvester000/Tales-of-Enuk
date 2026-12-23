"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ENEMIES } from "@/content/enemies";
import { PHRASES } from "@/content/enukar";
import { heroBySlug } from "@/content/heroes";
import { DAILY_RIGHT, DAILY_WRONG, guessDaily, today, useArcade } from "@/lib/arcade";
import { asset } from "@/lib/assets";
import { playGame } from "@/lib/sound";
import styles from "./Daily.module.css";

const still = () => () => {};

/** The day's creature and three wrong names. 7 and 11 share no factor with the list lengths, so nothing repeats early. */
export function creatureOf(day: number) {
  const n = ENEMIES.length;
  const i = (day * 7) % n;
  const names = [0, 1 + (day % 4), 5 + (day % 5), 10 + (day % 5)].map((step) => ENEMIES[(i + step) % n]);
  const turn = (day * 3) % 4;
  return { answer: ENEMIES[i], options: [...names.slice(turn), ...names.slice(0, turn)] };
}

/**
 * Batch 19 Today's page: one creature in silhouette to name, one Enukar phrase to learn, both new every day. The day is
 * the visitor's own, so the page is drawn in the browser (an empty frame of the same size holds its place until then).
 */
export function Daily({ quiz = false }: { quiz?: boolean }) {
  const day = useSyncExternalStore(still, today, () => null);
  const save = useArcade();
  const t = day === null ? null : creatureOf(day);
  const guess = day !== null && save.daily?.day === day ? save.daily : null;
  const right = !!guess && guess.pick === t?.answer.id;
  const phrase = day === null ? null : PHRASES[(day * 11) % PHRASES.length];
  const art = t && asset(`enemy-${t.answer.id}`);
  const hero = save.hero ? heroBySlug(save.hero) : undefined;
  return (
    <section className={styles.daily} id="today" aria-labelledby="today-h">
      <div className={styles.inner}>
        <h2 id="today-h" className={styles.title}>
          Today&apos;s page
        </h2>
        <div className={styles.grid} data-quiz={quiz ? "" : undefined}>
          <div className={styles.creature} data-testid="daily-creature">
            <h3>Name that creature!</h3>
            <div className={styles.screen} data-open={guess ? "" : undefined}>
              {art && (
                <Image
                  key={t.answer.id}
                  src={art.src}
                  alt={guess ? t.answer.name : "A creature of Frostfell Rim, in shadow."}
                  width={art.width}
                  height={art.height}
                  sizes="260px"
                />
              )}
            </div>
            <div className={styles.play}>
              {t && !guess && (
                <>
                  <p>One guess a day. Which one is it?</p>
                  <ul>
                    {t.options.map((o) => (
                      <li key={o.id}>
                        <button
                          type="button"
                          onClick={() => {
                            const ok = o.id === t.answer.id;
                            guessDaily(day!, o.id, ok);
                            playGame(ok ? "power" : "hurt");
                          }}
                        >
                          {o.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <div role="status">
                {t && guess && (
                  <>
                    <p className={styles.verdict}>{right ? "You got it!" : "It got away!"}</p>
                    <p>
                      It&apos;s the {t.answer.name}. You win {right ? DAILY_RIGHT : DAILY_WRONG}{" "}
                      {right ? "Arcade Tokens" : "Arcade Token for trying"}.{" "}
                      {guess.streak > 1 && <>That&apos;s {guess.streak} days in a row. </>}A new creature turns up
                      tomorrow.
                    </p>
                  </>
                )}
              </div>
              {t && guess && <Link href={`/battle/bestiary#${t.answer.id}`}>Look it up in the Monster Manual</Link>}
            </div>
          </div>
          <div className={`${styles.word} tex-paper`} data-testid="daily-word">
            <h3>Say it in Enukar</h3>
            {phrase && (
              <>
                <p className={styles.enukar} lang="art-x-enukar">
                  {phrase.enukar}
                </p>
                <p className={styles.english}>{phrase.english}</p>
                <p>{phrase.note}</p>
              </>
            )}
            <Link href="/language">Learn more phrases</Link>
          </div>
          {quiz && (
            <div className={styles.quiz}>
              <h3>{hero ? `You are ${hero.name}!` : "Which hero are you?"}</h3>
              <p>
                {hero
                  ? "At least, you were last time you took our quiz."
                  : "Seven questions, no wrong answers, and one hero of Enuk with your name on the card."}
              </p>
              <Image
                src={asset(`${hero?.slug ?? "malakor"}-portrait`).src}
                alt=""
                width={330}
                height={387}
                sizes="220px"
                data-mystery={hero ? undefined : ""}
              />
              <Link href="/heroes/which-hero-are-you" className={styles.go}>
                {hero ? "Take it again" : "Take the quiz"}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
