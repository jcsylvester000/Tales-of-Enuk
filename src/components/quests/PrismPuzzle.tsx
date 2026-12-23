"use client";

import { earnStamp } from "@/lib/arcade";
import Image from "next/image";
import { useMemo, useState } from "react";
import { asset } from "@/lib/assets";
import { playBlip, playConfirm } from "@/lib/sound";
import styles from "./PrismPuzzle.module.css";

/**
 * A pocket version of the game's solar-prism puzzles (Enuk_Exploration.md §5): turn the brass prisms so the
 * sun beam from the emitter reaches the sealed vault door. Each prism is a button that flips between / and \.
 * The board is fixed and always solvable (four prisms on the path, one decoy). Works with mouse, touch and
 * keyboard; the result is announced politely.
 */
const COLS = 6;
const ROWS = 4;
const START = { x: -1, y: 1 }; // emitter sits left of column 0, row 1, shining east
const DOOR_ROW = 2; // door sits right of column 5, row 2

type Tilt = "/" | "\\";
type Dir = "E" | "W" | "N" | "S";

const PRISMS: { x: number; y: number; start: Tilt }[] = [
  { x: 2, y: 1, start: "/" },
  { x: 2, y: 3, start: "/" },
  { x: 4, y: 3, start: "\\" },
  { x: 4, y: 2, start: "\\" },
  { x: 1, y: 2, start: "/" }, // decoy, off the winning path
];

const STEP: Record<Dir, [number, number]> = { E: [1, 0], W: [-1, 0], N: [0, -1], S: [0, 1] };
const BOUNCE: Record<Tilt, Record<Dir, Dir>> = {
  "/": { E: "N", N: "E", W: "S", S: "W" },
  "\\": { E: "S", S: "E", W: "N", N: "W" },
};

/** Walks the beam across the board; returns the points it passes through and whether it reaches the door. */
export function traceBeam(tilts: Tilt[]) {
  const at = new Map(PRISMS.map((p, i) => [`${p.x},${p.y}`, i]));
  let { x, y } = START;
  let dir: Dir = "E";
  const pts: [number, number][] = [[x + 0.5, y + 0.5]];
  for (let guard = 0; guard < 60; guard++) {
    x += STEP[dir][0];
    y += STEP[dir][1];
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) {
      pts.push([x + 0.5, y + 0.5]);
      return { pts, solved: x === COLS && y === DOOR_ROW };
    }
    const i = at.get(`${x},${y}`);
    if (i !== undefined) {
      pts.push([x + 0.5, y + 0.5]);
      dir = BOUNCE[tilts[i]][dir];
    }
  }
  return { pts, solved: false };
}

export function PrismPuzzle() {
  const [tilts, setTilts] = useState<Tilt[]>(() => PRISMS.map((p) => p.start));
  const [moves, setMoves] = useState(0);
  const { pts, solved } = useMemo(() => traceBeam(tilts), [tilts]);

  const flip = (i: number) => {
    if (solved) return;
    const next = tilts.map((t, j) => (j === i ? (t === "/" ? "\\" : "/") : t));
    setTilts(next);
    setMoves((m) => m + 1);
    if (traceBeam(next).solved) {
      playConfirm();
      earnStamp("prism");
    } else playBlip();
  };
  const reset = () => {
    setTilts(PRISMS.map((p) => p.start));
    setMoves(0);
  };

  const emitter = asset("q-pz-solar-emitter");
  const door = asset(solved ? "q-pz-relic-chest" : "q-pz-door-sealed");
  // SVG uses cell units; the board is padded by one cell left and right for the emitter and door.
  const line = pts.map(([x, y]) => `${x + 1},${y}`).join(" ");

  return (
    <div className={styles.wrap} data-solved={solved ? "y" : "n"}>
      <div className={styles.board} style={{ aspectRatio: `${COLS + 2} / ${ROWS}` }}>
        <span className={styles.emitter} style={{ top: `${(START.y / ROWS) * 100}%` }} aria-hidden>
          <Image src={emitter.src} alt="" width={emitter.width} height={emitter.height} sizes="80px" />
        </span>
        <span className={styles.door} style={{ top: `${(DOOR_ROW / ROWS) * 100}%` }} aria-hidden>
          <Image src={door.src} alt="" width={door.width} height={door.height} sizes="80px" />
        </span>
        <div className={styles.grid} role="group" aria-label="Puzzle board: five brass prisms">
          {Array.from({ length: ROWS * COLS }, (_, k) => {
            const x = k % COLS;
            const y = Math.floor(k / COLS);
            const i = PRISMS.findIndex((p) => p.x === x && p.y === y);
            if (i < 0) return <span key={k} className={styles.cell} aria-hidden />;
            return (
              <button
                key={k}
                type="button"
                className={styles.prism}
                data-tilt={tilts[i] === "/" ? "f" : "b"}
                onClick={() => flip(i)}
                aria-label={`Prism ${i + 1}, column ${x + 1}, row ${y + 1}: angled ${tilts[i] === "/" ? "up-right" : "down-right"}. Turn it.`}
                disabled={solved}
              >
                <span className={styles.mirror} aria-hidden />
              </button>
            );
          })}
        </div>
        <svg className={styles.beam} viewBox={`0 0 ${COLS + 2} ${ROWS}`} preserveAspectRatio="none" aria-hidden>
          <polyline points={line} />
        </svg>
      </div>
      <div className={styles.bar}>
        <p className={styles.status} aria-live="polite">
          {solved
            ? `Vault open in ${moves} ${moves === 1 ? "turn" : "turns"}! The relic is yours.`
            : "Turn the prisms to send the sun beam into the sealed door."}
        </p>
        <button type="button" className={styles.reset} onClick={reset}>
          Reset puzzle
        </button>
      </div>
    </div>
  );
}
