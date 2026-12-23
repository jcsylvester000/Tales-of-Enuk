"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { HERO_QUIZ, HERO_RESULT, scoreQuiz } from "@/content/hero-quiz";
import { heroBySlug } from "@/content/heroes";
import { setHero, useArcade } from "@/lib/arcade";
import { asset } from "@/lib/assets";
import { playBlip, playConfirm } from "@/lib/sound";
import styles from "./HeroQuiz.module.css";

const LETTERS = ["A", "B", "C", "D"];

/** Batch 19 "Which hero are you?": one question at a time, then a result card. The answer is kept in this browser. */
export function HeroQuiz() {
  const save = useArcade();
  const [picks, setPicks] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const [say, setSay] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const done = picks.length === HERO_QUIZ.length;

  // Each new question (and the result) takes focus, so keyboard and screen-reader readers follow along.
  useEffect(() => {
    if (started) heading.current?.focus();
  }, [started, picks.length]);

  const pick = (i: number) => {
    const next = [...picks, i];
    setPicks(next);
    if (next.length === HERO_QUIZ.length) {
      setHero(scoreQuiz(next).hero);
      playConfirm();
    } else playBlip();
  };

  if (!started) {
    const before = save.hero ? heroBySlug(save.hero) : undefined;
    return (
      <div className={`${styles.card} tex-paper`} data-testid="hero-quiz">
        <h2 className={styles.q}>Sharpen your pencil</h2>
        <p className={styles.lede}>
          Seven questions. Go with your first answer, no peeking at the back.{" "}
          {before && `Last time, you were ${before.name}.`}
        </p>
        <button type="button" className={styles.go} onClick={() => setStarted(true)}>
          Start the quiz
        </button>
      </div>
    );
  }

  if (done) {
    const { hero: slug, runnerUp } = scoreQuiz(picks);
    const hero = heroBySlug(slug)!;
    const second = heroBySlug(runnerUp)!;
    const art = asset(`${slug}-portrait`);
    const share = async () => {
      const text = `I'm ${hero.name}, ${hero.title}. Which hero of Enuk are you?`;
      const url = window.location.href.split("#")[0];
      try {
        if (navigator.share) await navigator.share({ text, url });
        else {
          await navigator.clipboard.writeText(`${text} ${url}`);
          setSay("Copied. Paste it anywhere.");
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") setSay("Your browser would not let us copy it.");
      }
    };
    return (
      <div className={`${styles.card} ${styles.result} tex-paper`} data-testid="hero-quiz" data-hero={slug}>
        <div className={styles.photo} style={{ background: `var(${hero.colourVar})` }}>
          <Image src={art.src} alt={hero.name} width={art.width} height={art.height} sizes="320px" />
        </div>
        <div className={styles.text}>
          <h2 className={styles.q} ref={heading} tabIndex={-1}>
            You are {hero.name}!
          </h2>
          <p className={styles.role}>{hero.title}</p>
          <p className={styles.lede}>{HERO_RESULT[slug]}</p>
          <p>
            Your close second is <Link href={`/heroes/${runnerUp}`}>{second.name}</Link>.
          </p>
          <div className={styles.row}>
            <Link href={`/heroes/${slug}`} className={styles.go}>
              Read {hero.name}&apos;s file
            </Link>
            <button type="button" className={styles.quiet} onClick={share}>
              Share my result
            </button>
            <button
              type="button"
              className={styles.quiet}
              onClick={() => {
                setPicks([]);
                setSay("");
              }}
            >
              Take it again
            </button>
          </div>
          <p role="status">{say}</p>
        </div>
      </div>
    );
  }

  const n = picks.length;
  const question = HERO_QUIZ[n];
  return (
    <div className={`${styles.card} tex-paper`} data-testid="hero-quiz">
      <p className={styles.step}>
        Question {n + 1} of {HERO_QUIZ.length}
      </p>
      <h2 className={styles.q} ref={heading} tabIndex={-1}>
        {question.q}
      </h2>
      <ul className={styles.answers}>
        {question.answers.map((a, i) => (
          <li key={a.text}>
            <button type="button" onClick={() => pick(i)}>
              <span className={styles.letter} aria-hidden>
                {LETTERS[i]}
              </span>
              {a.text}
            </button>
          </li>
        ))}
      </ul>
      {n > 0 && (
        <button type="button" className={styles.quiet} onClick={() => setPicks(picks.slice(0, -1))}>
          Back one question
        </button>
      )}
    </div>
  );
}
