"use client";

import { useState } from "react";
import { NAME_ENDINGS, NAME_ROOTS, forgeName } from "@/content/enukar";
import { Talri } from "./Talri";
import styles from "./language.module.css";

/** Build an Enukar name: a root for a hoped-for quality, plus an ending (the Bible's own method). */
export function NameForge() {
  const [root, setRoot] = useState("thes");
  const [end, setEnd] = useState("a");
  const r = NAME_ROOTS.find((x) => x.root === root)!;
  const e = NAME_ENDINGS.find((x) => x.end === end)!;
  const name = forgeName(root, end);
  return (
    <div className={styles.tool}>
      <div className={styles.row}>
        <label className={styles.field}>
          Pick a root
          <select value={root} onChange={(ev) => setRoot(ev.target.value)} data-testid="forge-root">
            {NAME_ROOTS.map((x) => (
              <option key={x.root} value={x.root}>
                {x.root} ({x.meaning})
              </option>
            ))}
          </select>
        </label>
        <label className={styles.field}>
          Add an ending
          <select value={end} onChange={(ev) => setEnd(ev.target.value)} data-testid="forge-end">
            {NAME_ENDINGS.map((x) => (
              <option key={x.end} value={x.end}>
                -{x.end} ({x.meaning})
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className={styles.btn}
          onClick={() => {
            setRoot(NAME_ROOTS[Math.floor(Math.random() * NAME_ROOTS.length)].root);
            setEnd(NAME_ENDINGS[Math.floor(Math.random() * NAME_ENDINGS.length)].end);
          }}
        >
          Surprise me
        </button>
      </div>
      <div className={styles.stage}>
        <Talri text={name} size="lg" />
      </div>
      <p className={styles.readout} aria-live="polite" data-testid="forge-out">
        <b>{name}</b>: {r.meaning}, {e.meaning}. Say it with the stress on the first syllable.
      </p>
    </div>
  );
}
