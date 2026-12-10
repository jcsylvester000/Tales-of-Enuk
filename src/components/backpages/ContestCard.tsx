"use client";

import { useState } from "react";
import type { CONTEST } from "@/content/backpages";
import styles from "./ContestCard.module.css";

/** N-17 The "WIN!" page as an in-world joke contest (decision D9): no prize, no entry, clearly marked. */
export function ContestCard({ contest }: { contest: typeof CONTEST }) {
  const [shown, setShown] = useState(false);
  return (
    <aside className={styles.card} aria-labelledby="win-h">
      <span className={styles.burst} aria-hidden>
        WIN!
      </span>
      <h2 id="win-h" className={styles.title}>
        {contest.title}
      </h2>
      <p className={styles.q}>{contest.question}</p>
      <button type="button" className={styles.reveal} onClick={() => setShown(true)} aria-expanded={shown}>
        {shown ? "Answer" : "Show the answer"}
      </button>
      {shown && <p className={styles.answer}>{contest.answer}</p>}
      <p className={styles.rules}>
        <b>Official rules:</b> {contest.rules}
      </p>
    </aside>
  );
}
