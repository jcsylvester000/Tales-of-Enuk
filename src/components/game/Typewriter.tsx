"use client";

import { useEffect, useState } from "react";
import { useSettings } from "@/lib/settings";
import styles from "./game.module.css";

/**
 * AN-14 RPG text box effect: types the text out with a blinking cursor. Click to finish at once.
 * Screen readers get the whole text immediately (the typed copy is aria-hidden);
 * reduced motion shows it all at once.
 */
export function Typewriter({ text, cps = 60, className }: { text: string; cps?: number; className?: string }) {
  const { reducedMotion } = useSettings();
  const [n, setN] = useState(0);

  useEffect(() => {
    // Restart for new text; typing itself runs on the interval below.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setN(0);
    if (reducedMotion) {
      setN(text.length);
      return;
    }
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, 1000 / cps);
    return () => window.clearInterval(id);
  }, [text, cps, reducedMotion]);

  const done = n >= text.length;
  return (
    <p className={[styles.type, className].filter(Boolean).join(" ")} onClick={() => setN(text.length)}>
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden>
        {text.slice(0, n)}
        <span className={done ? styles.typeCursorDone : styles.typeCursor}>▌</span>
      </span>
    </p>
  );
}
