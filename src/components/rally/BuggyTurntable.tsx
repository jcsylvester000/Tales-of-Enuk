"use client";

import { earnStamp } from "@/lib/arcade";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { useSettings } from "@/lib/settings";
import { BUGGIES, STAT_LABELS, cellOf, type Buggy } from "./rally-data";
import styles from "./BuggyTurntable.module.css";

/**
 * Batch 17 The three rally buggies as the game draws them: sprite stacks baked at 32 angles from the smooth
 * Blockbench models (DEC-161). Drag (or use the arrow keys on the focused stage) to turn one; it spins slowly by
 * itself unless motion is reduced or you have grabbed it.
 */
export function BuggyTurntable() {
  return (
    <ul className={styles.shelf} data-testid="buggy-turntable">
      {BUGGIES.map((b) => (
        <Turntable key={b.id} b={b} />
      ))}
    </ul>
  );
}

function Turntable({ b }: { b: Buggy }) {
  const { reducedMotion } = useSettings();
  const [k, setK] = useState(28); // a three-quarter front view to start
  const [held, setHeld] = useState(false);
  const drag = useRef<{ x: number; k: number } | null>(null);

  useEffect(() => {
    if (reducedMotion || held) return;
    const id = window.setInterval(() => setK((v) => (v + 1) % b.angles), 140);
    return () => window.clearInterval(id);
  }, [reducedMotion, held, b.angles]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, k };
    earnStamp("spin");
    setHeld(true);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const steps = Math.round((e.clientX - drag.current.x) / 14);
    setK((((drag.current.k - steps) % b.angles) + b.angles) % b.angles);
  };
  const up = () => {
    drag.current = null;
  };
  const [bx, by] = cellOf(b, k);
  const style = {
    "--sheet": `url(${b.sheet})`,
    "--cw": `${b.cell[0]}px`,
    "--ch": `${b.cell[1]}px`,
    "--bx": `${-bx}px`,
    "--by": `${-by}px`,
  } as CSSProperties;
  const deg = Math.round((k * 360) / b.angles);

  return (
    <li className={styles.card} data-element={b.element.toLowerCase()}>
      <div
        className={styles.stage}
        tabIndex={0}
        role="slider"
        aria-label={`${b.name}: turn it with the arrow keys or by dragging`}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={deg}
        aria-valuetext={`facing ${deg} degrees`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            setHeld(true);
            earnStamp("spin");
            setK((v) => (v + (e.key === "ArrowLeft" ? 1 : b.angles - 1)) % b.angles);
          }
        }}
      >
        <span className={styles.sprite} style={style} aria-hidden />
        <span className={styles.shadow} aria-hidden />
      </div>
      <h3 className={styles.name}>{b.name}</h3>
      <p className={styles.blurb}>{b.blurb}</p>
      <dl className={styles.stats}>
        {STAT_LABELS.map(([key, label]) => (
          <div key={key} className={styles.stat}>
            <dt>{label}</dt>
            <dd>
              <span className={styles.bar} aria-hidden>
                {Array.from({ length: 5 }, (_, i) => (
                  <i key={i} data-on={i < b.stats[key] ? "" : undefined} />
                ))}
              </span>
              <span className={styles.vh}>{b.stats[key]} of 5</span>
            </dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
