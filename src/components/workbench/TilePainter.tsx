"use client";

import { useState } from "react";
import type { Swatch } from "@/content/workbench";
import styles from "./Workbench.module.css";

const COLS = 8;
const ROWS = 5;

/** A starting patch: a path across the snow to a little pond. */
function starter(sw: Swatch[]): number[] {
  const i = (code: string) =>
    Math.max(
      0,
      sw.findIndex((s) => s.code === code),
    );
  const snow = i("FT01");
  const path = i("FT02");
  const ice = i("FT08");
  const grid = Array(COLS * ROWS).fill(snow);
  for (let c = 0; c < COLS; c++) grid[2 * COLS + c] = path;
  grid[0 * COLS + 6] = ice;
  grid[0 * COLS + 7] = ice;
  grid[1 * COLS + 6] = ice;
  return grid;
}

/**
 * Batch 13 Tile painter: the Terrain Kit's ground tiles on an 8 × 5 grid. Pick a tile, then click (or Enter)
 * squares to paint them. Nothing is saved; it's a toy.
 */
export function TilePainter({ swatches }: { swatches: Swatch[] }) {
  const [brush, setBrush] = useState(0);
  const [grid, setGrid] = useState<number[]>(() => starter(swatches));

  return (
    <div className={styles.painter} data-testid="painter">
      <div className={styles.palette} role="group" aria-label="Pick a tile">
        {swatches.map((s, i) => (
          <button
            key={s.code}
            type="button"
            className={styles.swatch}
            aria-pressed={i === brush}
            onClick={() => setBrush(i)}
            style={{ backgroundImage: `url(${s.tile.src})` }}
          >
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className={styles.paintBox}>
        <div
          className={styles.grid}
          role="group"
          aria-label={`Your patch of ground, ${COLS} by ${ROWS} squares`}
          data-testid="paint-grid"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {grid.map((t, n) => (
            <button
              key={n}
              type="button"
              className={styles.cell}
              aria-label={`Row ${Math.floor(n / COLS) + 1}, square ${(n % COLS) + 1}: ${swatches[t].name}`}
              data-tile={swatches[t].code}
              style={{ backgroundImage: `url(${swatches[t].tile.src})` }}
              onClick={() =>
                setGrid((g) => {
                  const next = g.slice();
                  next[n] = brush;
                  return next;
                })
              }
            />
          ))}
        </div>
        <div className={styles.paintActions}>
          <button type="button" className={styles.actionBtn} onClick={() => setGrid(Array(COLS * ROWS).fill(brush))}>
            Fill with {swatches[brush].name.toLowerCase()}
          </button>
          <button type="button" className={styles.actionBtn} onClick={() => setGrid(starter(swatches))}>
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}
