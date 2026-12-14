"use client";

import { useState } from "react";
import { PHRASE_CATS, PHRASES, type PhraseCat } from "@/content/enukar";
import { playBlip } from "@/lib/sound";
import { Talri } from "./Talri";
import styles from "./language.module.css";

/** The phrasebook by situation: Enukar (in Talri and letters), word by word, and English. */
export function Phrasebook() {
  const [cat, setCat] = useState<PhraseCat>("greetings");
  const list = PHRASES.filter((p) => p.cat === cat);
  return (
    <div>
      <ul className={styles.cats} aria-label="Phrasebook topics">
        {PHRASE_CATS.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              className={styles.cat}
              aria-pressed={c.id === cat}
              onClick={() => {
                playBlip();
                setCat(c.id);
              }}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>
      <ul className={styles.phrases} aria-live="polite" data-testid="phrases">
        {list.map((p) => (
          <li key={p.enukar} className={styles.phrase}>
            <span>
              <span className={styles.enk}>{p.enukar}</span>
              <span className={styles.lit}>word by word: {p.literal}</span>
            </span>
            <Talri text={p.enukar} size="sm" />
            <span>
              <strong>{p.english}</strong>
              {p.note && <span className={styles.note}>{p.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
