"use client";

import { earnStamp } from "@/lib/arcade";
import { useEffect, useMemo, useState, type DragEvent } from "react";
import { CODEX_STORAGE_KEY, GLYPHS, type Glyph } from "@/content/talen";
import { playBlip, playConfirm } from "@/lib/sound";
import { GlyphSvg } from "./GlyphSvg";
import styles from "./Codex.module.css";

// A fixed shuffle so the board looks the same on the server and in the browser.
const SLOT_ORDER = ["time", "earth", "seal", "giver", "ice", "light", "anchor", "fire"];
const POOL_ORDER = ["anchor", "fire", "light", "seal", "time", "giver", "earth", "ice"];
const byId = (id: string) => GLYPHS.find((g) => g.id === id)!;

function load(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(CODEX_STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => GLYPHS.some((g) => g.id === x)) : []);
  } catch {
    return new Set();
  }
}

/**
 * M-04 / AN-28 "Decode the Talen": put each glyph on its meaning. Drag with a mouse, or pick a glyph
 * (click, tap, or Enter) and then pick a meaning. A right answer lights the glyph with Methrill light
 * and sparks; a wrong one shakes and the glyph goes back. Progress is saved in this browser.
 */
export function CodexGame() {
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [held, setHeld] = useState<string | null>(null);
  const [miss, setMiss] = useState<string | null>(null);
  const [say, setSay] = useState("Pick a glyph, then the word it means.");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSolved(load());
  }, []);

  const save = (next: Set<string>) => {
    setSolved(next);
    try {
      localStorage.setItem(CODEX_STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* not saved: fine */
    }
  };

  const place = (glyphId: string, slotId: string) => {
    const g = byId(glyphId);
    if (glyphId === slotId) {
      const next = new Set(solved).add(glyphId);
      save(next);
      setHeld(null);
      setSay(
        next.size === GLYPHS.length
          ? "Codex complete. You can read the Talen!"
          : `Correct: that glyph means ${g.meaning}. ${g.hint}`,
      );
      if (next.size === GLYPHS.length) {
        playConfirm();
        earnStamp("codex");
      } else playBlip();
    } else {
      setMiss(slotId);
      setHeld(null);
      setSay(`Not ${byId(slotId).meaning}. Look at the shape again.`);
      window.setTimeout(() => setMiss(null), 450);
    }
  };

  const pool = useMemo(() => POOL_ORDER.filter((id) => !solved.has(id)).map(byId), [solved]);
  const done = solved.size === GLYPHS.length;

  const onDrop = (slotId: string) => (e: DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id) place(id, slotId);
  };

  return (
    <div className={styles.game}>
      <p className={styles.status} aria-live="polite" data-testid="codex-status">
        {say}
      </p>
      <div className={styles.pool} role="group" aria-label="Glyphs to place">
        {pool.length === 0 && <span className={styles.empty}>All glyphs placed.</span>}
        {pool.map((g: Glyph, i) => (
          <button
            key={g.id}
            type="button"
            className={styles.tile}
            aria-pressed={held === g.id}
            aria-label={`Glyph ${POOL_ORDER.indexOf(g.id) + 1}`}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", g.id);
              setHeld(g.id);
            }}
            onClick={() => {
              setHeld(held === g.id ? null : g.id);
              setSay(held === g.id ? "Pick a glyph, then the word it means." : "Now pick the word it means.");
            }}
            data-testid={`glyph-${g.id}`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <GlyphSvg glyph={g} />
          </button>
        ))}
      </div>
      <ul className={styles.slots}>
        {SLOT_ORDER.map((id) => {
          const g = byId(id);
          const ok = solved.has(id);
          return (
            <li key={id}>
              <button
                type="button"
                className={styles.slot}
                data-ok={ok ? "y" : "n"}
                data-miss={miss === id ? "y" : "n"}
                disabled={ok || !held}
                onClick={() => held && place(held, id)}
                onDragOver={(e) => !ok && e.preventDefault()}
                onDrop={onDrop(id)}
                aria-label={ok ? `${g.meaning}: solved` : `Place the glyph on ${g.meaning}`}
                data-testid={`slot-${id}`}
              >
                <span className={styles.slotGlyph}>
                  {ok ? <GlyphSvg glyph={g} lit /> : <span className={styles.q}>?</span>}
                  {ok && <span className={styles.sparks} aria-hidden />}
                </span>
                <span className={styles.word}>{g.meaning}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className={styles.foot}>
        <span>
          {solved.size} / {GLYPHS.length} decoded
        </span>
        <button
          type="button"
          onClick={() => {
            save(new Set());
            setSay("Board cleared. Pick a glyph, then the word it means.");
          }}
          disabled={solved.size === 0}
        >
          Start over
        </button>
      </div>
      {done && <p className={styles.win}>Codex complete!</p>}
    </div>
  );
}
