"use client";

import { useState } from "react";
import { twelveCount } from "@/content/enukar";
import { Talri } from "./Talri";
import styles from "./language.module.css";

/** Type a number from 0 to 1728 and see it the Enukar way: words, twelve-count digits and clock-face numerals. */
export function TwelveCount() {
  const [raw, setRaw] = useState("29");
  const n = Math.floor(Number(raw));
  const ok = raw.trim() !== "" && Number.isFinite(n) && n >= 0 && n <= 1728;
  const t = ok ? twelveCount(n) : null;
  return (
    <div className={styles.tool}>
      <label className={styles.field}>
        A number from 0 to 1,728
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={1728}
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          data-testid="count-input"
        />
      </label>
      <div className={styles.stage}>
        {t ? <Talri text={t.digits} size="xl" /> : <span>Try a number from 0 to 1,728</span>}
      </div>
      <p className={styles.readout} aria-live="polite" data-testid="count-out">
        {t ? (
          <>
            In Enukar: <b>{t.words}</b> · in twelves: <b>{t.dozenal}</b>
            {n === 1728 ? ' (orv also means "a great many")' : ""}
          </>
        ) : (
          "Pick a whole number between 0 and 1,728."
        )}
      </p>
    </div>
  );
}
