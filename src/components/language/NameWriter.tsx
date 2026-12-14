"use client";

import { useRef, useState } from "react";
import { soundSpell } from "@/content/enukar";
import { playConfirm } from "@/lib/sound";
import styles from "./language.module.css";

/** Counts Talri letters: th, sh and ch are one letter each; spaces and marks are not letters. */
function letterCount(s: string): number {
  return (s.replace(/th|sh|ch/g, "#").match(/[a-z#]/g) ?? []).length;
}

/**
 * "Write your name in Talri": type a name, see it in Talri at once, and save it as a picture. Names are spelled by
 * sound (Cera → kera), as the Bible's rule 6 says. Nothing typed here leaves the browser.
 */
export function NameWriter() {
  const [name, setName] = useState("Malakor");
  const ref = useRef<HTMLSpanElement>(null);
  const spelt = soundSpell(name);

  const save = async () => {
    const el = ref.current;
    if (!el || !spelt) return;
    const family = getComputedStyle(el).fontFamily;
    await document.fonts.load(`96px ${family}`);
    const c = document.createElement("canvas");
    const g = c.getContext("2d");
    if (!g) return;
    g.font = `96px ${family}`;
    const w = Math.ceil(g.measureText(spelt).width);
    c.width = Math.max(480, w + 120);
    c.height = 300;
    g.fillStyle = "#121a2e";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#e8c86a";
    g.fillRect(0, 0, c.width, 8);
    g.fillRect(0, c.height - 8, c.width, 8);
    g.font = `96px ${family}`;
    g.textBaseline = "alphabetic";
    g.fillText(spelt, 60, 170);
    g.font = "bold 22px sans-serif";
    g.fillStyle = "#f4ecd6";
    g.fillText(`${name.trim()} in Talri · ENUK – Tales of Luna`, 60, 250);
    const a = document.createElement("a");
    a.download = `talri-${spelt.replace(/[^a-z]+/g, "-")}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    playConfirm();
  };

  return (
    <div className={styles.tool}>
      <label className={styles.field}>
        Your name
        <input
          value={name}
          maxLength={24}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => setName(e.target.value)}
          data-testid="name-input"
        />
      </label>
      <div className={styles.stage}>
        <span
          ref={ref}
          className={`${styles.talri} ${styles.t_xl}`}
          aria-hidden="true"
          lang="x-enukar"
          data-testid="name-talri"
        >
          {spelt || " "}
        </span>
      </div>
      <p className={styles.readout} aria-live="polite">
        Spelled by sound: <b>{spelt || "…"}</b> · {letterCount(spelt)} Talri{" "}
        {letterCount(spelt) === 1 ? "letter" : "letters"}
      </p>
      <div className={styles.row}>
        <button type="button" className={styles.btn} onClick={save} disabled={!spelt}>
          Save as a picture
        </button>
      </div>
    </div>
  );
}
