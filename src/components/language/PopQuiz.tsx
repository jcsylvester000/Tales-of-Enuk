"use client";

import { earnStamp } from "@/lib/arcade";
import { useMemo, useState } from "react";
import { playBlip, playCancel, playConfirm } from "@/lib/sound";
import styles from "./language.module.css";

/** Six quick questions. Every answer gets a line of explanation, right or wrong. */
const QUESTIONS = [
  {
    q: 'Someone says "Vasolka!" What do you answer?',
    options: ["Sol aun!", "Gyvan.", "Korve!", "Nai."],
    a: 0,
    why: 'Vasolka means "Go with light"; you answer Sol aun!, "Light forever!"',
  },
  {
    q: 'What does "Gyvan" mean?',
    options: ["Goodbye", "Thank you", "Friend", "Help!"],
    a: 1,
    why: 'Gyvan is "thank you", literally "of the gift".',
  },
  {
    q: "How many letters does the Talri alphabet have?",
    options: ["12", "20", "24", "26"],
    a: 2,
    why: "24 letters. Th, sh and ch each count as one letter.",
  },
  {
    q: "Enukar counts in…",
    options: ["tens", "twelves", "fives", "sixteens"],
    a: 1,
    why: 'Twelves, like a clock face. Twelve is chra, "one clock".',
  },
  {
    q: 'Where does the verb go in "Na Lyra shevara" (I saw Lyra)?',
    options: ["First", "In the middle", "Last", "Anywhere"],
    a: 2,
    why: "Enukar puts the verb last: I Lyra saw.",
  },
  {
    q: "What does the name Malakor mean?",
    options: ["Bound Stone", "Heart of the Land", "Dusk-one", "High Sun"],
    a: 1,
    why: "mal (earth) + kor (heart): Heart of the Land.",
  },
];

export function PopQuiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= QUESTIONS.length;
  const q = QUESTIONS[Math.min(i, QUESTIONS.length - 1)];
  const rank = useMemo(
    () =>
      score === 6 ? "Talen Scholar!" : score >= 4 ? "Rim Speaker" : score >= 2 ? "Market Talker" : "Fresh Traveller",
    [score],
  );
  if (done) {
    return (
      <div className={styles.quiz} data-testid="quiz">
        <p className={styles.qHead}>
          <span>Result</span>
          <span>
            {score} / {QUESTIONS.length}
          </span>
        </p>
        <p className={styles.question} aria-live="polite">
          {rank}
        </p>
        <p className={styles.verdict}>{score === 6 ? "Gyvan ish! A perfect score." : "Korve! Try again to beat it."}</p>
        <button
          type="button"
          className={styles.next}
          onClick={() => {
            setI(0);
            setPick(null);
            setScore(0);
          }}
        >
          Play again
        </button>
      </div>
    );
  }
  return (
    <div className={styles.quiz} data-testid="quiz">
      <p className={styles.qHead}>
        <span>
          Question {i + 1} / {QUESTIONS.length}
        </span>
        <span>Score {score}</span>
      </p>
      <p className={styles.question} id="quiz-q">
        {q.q}
      </p>
      <ul className={styles.answers} aria-labelledby="quiz-q">
        {q.options.map((o, k) => (
          <li key={o}>
            <button
              type="button"
              className={styles.answer}
              disabled={pick !== null}
              data-state={pick === null ? undefined : k === q.a ? "right" : k === pick ? "wrong" : undefined}
              onClick={() => {
                setPick(k);
                if (k === q.a) {
                  setScore((s) => s + 1);
                  playConfirm();
                } else playCancel();
              }}
            >
              {o}
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.verdict} aria-live="polite">
        {pick === null ? "" : `${pick === q.a ? "Yu! Right." : "Nai, not quite."} ${q.why}`}
      </p>
      {pick !== null && (
        <button
          type="button"
          className={styles.next}
          onClick={() => {
            playBlip();
            if (i + 1 >= QUESTIONS.length) earnStamp("quiz");
            setI((n) => n + 1);
            setPick(null);
          }}
        >
          {i + 1 < QUESTIONS.length ? "Next question" : "See my rank"}
        </button>
      )}
    </div>
  );
}
