"use client";

import { useState } from "react";
import { playBlip } from "@/lib/sound";
import { Talri } from "./Talri";
import styles from "./language.module.css";

/** Six words to start with. Each card flips (click, tap, Enter or Space) from Enukar to English. */
const WORDS = [
  {
    enukar: "Solve!",
    say: "SOHL-veh",
    english: "Hello!",
    note: 'Literally "light to you". You will hear it everywhere.',
  },
  { enukar: "Gyvan.", say: "GEE-vahn", english: "Thank you.", note: 'Literally "of the gift".' },
  { enukar: "Vasolka!", say: "VAH-sohl-kah", english: "Goodbye!", note: '"Go with light." The answer is Sol aun!' },
  { enukar: "Sol aun!", say: "SOHL-AWN", english: "Light forever!", note: "What you say back to Vasolka." },
  { enukar: "Korve!", say: "KOR-veh", english: "Cheers!", note: 'A toast: "to the heart".' },
  { enukar: "Teli", say: "TEH-lee", english: "Friend", note: 'Solve, teli! is "Hello, friend!"' },
];

export function FirstWords() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ul className={styles.flips}>
      {WORDS.map((w, i) => {
        const on = !!open[w.enukar];
        return (
          <li key={w.enukar}>
            <button
              type="button"
              className={styles.flip}
              aria-pressed={on}
              data-testid={`flip-${i}`}
              onClick={() => {
                playBlip();
                setOpen((o) => ({ ...o, [w.enukar]: !on }));
              }}
            >
              <span className={`${styles.face} ${styles.front}`} aria-hidden={on}>
                <Talri text={w.enukar} size="md" />
                <span className={styles.word}>{w.enukar}</span>
                <span className={styles.say}>say {w.say}</span>
                <span className={styles.hint}>tap to flip</span>
              </span>
              <span className={`${styles.face} ${styles.back}`} aria-hidden={!on}>
                <span className={styles.english}>{w.english}</span>
                <span className={styles.small}>{w.note}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
