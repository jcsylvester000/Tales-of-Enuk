"use client";

import Image from "next/image";
import { useState } from "react";
import { LEGEND } from "@/content/first-heroes";
import { earnStamp } from "@/lib/arcade";
import { asset } from "@/lib/assets";
import { playPageTurn } from "@/lib/sound";
import styles from "./Legend.module.css";

/** Batch 20 The Legend: the six pictures and lines that open a new game, told one at a time by lantern light. */
export function Legend() {
  const [i, setI] = useState(0);
  const go = (n: number) => {
    setI(n);
    playPageTurn();
    if (n === LEGEND.length - 1) earnStamp("legend");
  };
  const last = i === LEGEND.length - 1;
  return (
    <div className={styles.legend} data-testid="legend">
      <div className={styles.stage}>
        {LEGEND.map((s, n) => {
          const a = asset(`legend-${n + 1}`);
          // the next picture loads behind this one, so turning never shows a gap
          return n <= i + 1 ? (
            <Image
              key={n}
              src={a.src}
              alt={s.alt}
              width={a.width}
              height={a.height}
              sizes="(max-width: 1180px) 96vw, 1120px"
              data-on={n === i ? "" : undefined}
              aria-hidden={n !== i || undefined}
            />
          ) : null;
        })}
      </div>
      <p className={styles.line} aria-live="polite">
        {LEGEND[i].line}
      </p>
      <div className={styles.bar}>
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0}>
          Back
        </button>
        <span>
          {i + 1} of {LEGEND.length}
        </span>
        {last ? (
          <button type="button" onClick={() => go(0)}>
            Tell it again
          </button>
        ) : (
          <button type="button" onClick={() => go(i + 1)}>
            Go on
          </button>
        )}
      </div>
    </div>
  );
}
