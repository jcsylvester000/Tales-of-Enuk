"use client";

import { useId, useState, type CSSProperties } from "react";
import { ELEMENTS, type ElementId } from "@/content/elements";
import { ALL_ELEMENTS, ELEMENT_NOTES, WHEEL, multiplier } from "@/content/battle";
import { playBlip } from "@/lib/sound";
import styles from "./AffinityWheel.module.css";

const C = 200; // centre of the 400 × 400 view box
const R = 176;
const HUB = 44;
const ARROW_R = 92;
const LABEL_R = 122;

const polar = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};

function wedge(i: number) {
  const a0 = i * 72 - 36;
  const a1 = i * 72 + 36;
  const [x0, y0] = polar(a0, R);
  const [x1, y1] = polar(a1, R);
  const [x2, y2] = polar(a1, HUB + 6);
  const [x3, y3] = polar(a0, HUB + 6);
  return `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1} L${x2},${y2} A${HUB + 6},${HUB + 6} 0 0 0 ${x3},${y3} Z`;
}

/** Every "deals 2×" pair on the wheel (Aether and Physical have none). */
const STRONG: [ElementId, ElementId][] = WHEEL.flatMap((a) =>
  WHEEL.filter((d) => multiplier(a, d) === 2).map((d) => [a, d] as [ElementId, ElementId]),
);

function arrowPath(a: ElementId, d: ElementId) {
  const ia = WHEEL.indexOf(a) * 72;
  let delta = WHEEL.indexOf(d) * 72 - ia;
  if (delta > 180) delta -= 360;
  if (delta < -180) delta += 360;
  const dir = Math.sign(delta);
  // Start and end beside each slice's centre (clear of its label), bowing through the ring between them.
  const [x0, y0] = polar(ia + dir * 12, ARROW_R);
  const [x1, y1] = polar(ia + delta - dir * 12, ARROW_R);
  const [cx, cy] = polar(ia + delta / 2, Math.abs(delta) > 100 ? 58 : 70);
  return `M${x0},${y0} Q${cx},${cy} ${x1},${y1}`;
}

/**
 * B-01 / AN-22 The Affinity Wheel. Five slices (the Fire ▶ Ice ▶ Earth triangle and the Light ⇄ Shadow axis)
 * around an Aether hub. Choosing an element pops its slice out, draws its 2× arrows and spins the wheel so
 * the element sits on top; the readout and the damage chart below say the same thing in words and numbers.
 * The chart is generated from `multiplier()`, the port of the game's Elements.multiplier().
 * Reduced motion: no spin, no drawing, highlight only.
 */
export function AffinityWheel() {
  const [sel, setSel] = useState<ElementId>("fire");
  const mk = useId().replace(/:/g, "");
  const idx = WHEEL.indexOf(sel);
  const rot = idx >= 0 ? -idx * 72 : 0;

  const choose = (e: ElementId) => {
    setSel(e);
    playBlip();
  };

  const strongVs = ALL_ELEMENTS.filter((d) => multiplier(sel, d) === 2);
  const weakVs = ALL_ELEMENTS.filter((d) => multiplier(sel, d) === 0.5);
  const hurtBy = ALL_ELEMENTS.filter((a) => multiplier(a, sel) === 2);
  const resists = ALL_ELEMENTS.filter((a) => multiplier(a, sel) === 0.5);
  const names = (list: ElementId[]) => list.map((e) => ELEMENTS[e].name).join(" and ");

  return (
    <div className={styles.wrap}>
      <div className={styles.wheelBox}>
        <svg viewBox="0 0 400 400" className={styles.svg} aria-hidden>
          <defs>
            <marker
              id={`${mk}-head`}
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
            </marker>
          </defs>
          <circle cx={C} cy={C} r={R + 12} className={styles.rim} />
          <g className={styles.spin} style={{ "--rot": `${rot}deg` } as CSSProperties}>
            {WHEEL.map((e, i) => {
              const [lx, ly] = polar(i * 72, LABEL_R);
              const [ox, oy] = polar(i * 72, 14);
              return (
                <g
                  key={e}
                  className={styles.slice}
                  data-on={sel === e ? "y" : "n"}
                  style={
                    {
                      "--c": `var(${ELEMENTS[e].colourVar})`,
                      "--ox": `${(ox - C).toFixed(1)}px`,
                      "--oy": `${(oy - C).toFixed(1)}px`,
                    } as CSSProperties
                  }
                  onClick={() => choose(e)}
                >
                  <path d={wedge(i)} />
                  <g className={styles.label} style={{ transformOrigin: `${lx}px ${ly}px` }}>
                    <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central">
                      {ELEMENTS[e].name}
                    </text>
                  </g>
                </g>
              );
            })}
            <g
              className={styles.hub}
              data-on={sel === "aether" ? "y" : "n"}
              onClick={() => choose("aether")}
              style={{ "--c": "var(--el-aether)" } as CSSProperties}
            >
              <circle cx={C} cy={C} r={HUB} />
              <g className={styles.label} style={{ transformOrigin: `${C}px ${C}px` }}>
                <text x={C} y={C} textAnchor="middle" dominantBaseline="central">
                  Aether
                </text>
              </g>
            </g>
            {STRONG.map(([a, d]) => {
              const on = a === sel || d === sel;
              return (
                <path
                  key={`${a}-${d}-${on ? sel : ""}`}
                  d={arrowPath(a, d)}
                  className={styles.arrow}
                  data-on={on ? (a === sel ? "out" : "in") : "n"}
                  markerEnd={`url(#${mk}-head)`}
                  pathLength={100}
                />
              );
            })}
          </g>
        </svg>
        <span className={styles.pointer} aria-hidden />
      </div>

      <div className={styles.side}>
        <div className={styles.picker} role="group" aria-label="Choose an element">
          {ALL_ELEMENTS.map((e) => (
            <button
              key={e}
              type="button"
              aria-pressed={sel === e}
              onClick={() => choose(e)}
              style={{ "--c": `var(${ELEMENTS[e].colourVar})` } as CSSProperties}
            >
              <span aria-hidden />
              {ELEMENTS[e].name}
            </button>
          ))}
        </div>
        <div className={styles.readout} aria-live="polite" data-testid="affinity-readout">
          <h3 style={{ "--c": `var(${ELEMENTS[sel].colourVar})` } as CSSProperties}>{ELEMENTS[sel].name}</h3>
          <p className={styles.note}>{ELEMENT_NOTES[sel]}</p>
          <ul>
            <li>
              <b>Deals 2× to</b> {strongVs.length ? names(strongVs) : "nothing"}
            </li>
            <li>
              <b>Deals ½× to</b> {weakVs.length ? names(weakVs) : "nothing"}
            </li>
            <li>
              <b>Takes 2× from</b> {hurtBy.length ? names(hurtBy) : "nothing"}
            </li>
            <li>
              <b>Takes ½× from</b> {resists.length ? names(resists) : "nothing"}
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.chartBox}>
        <table className={styles.chart}>
          <caption>Damage chart: attacker down the side, defender across the top.</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Attacker</span>
              </th>
              {ALL_ELEMENTS.map((d) => (
                <th key={d} scope="col" style={{ "--c": `var(${ELEMENTS[d].colourVar})` } as CSSProperties}>
                  {ELEMENTS[d].name.slice(0, 3)}
                  <span className="sr-only">{ELEMENTS[d].name.slice(3)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_ELEMENTS.map((a) => (
              <tr key={a} data-on={a === sel ? "y" : "n"}>
                <th scope="row" style={{ "--c": `var(${ELEMENTS[a].colourVar})` } as CSSProperties}>
                  {ELEMENTS[a].name}
                </th>
                {ALL_ELEMENTS.map((d) => {
                  const m = multiplier(a, d);
                  return (
                    <td key={d} data-m={m} data-testid={`m-${a}-${d}`}>
                      {m === 2 ? "×2" : m === 0.5 ? "×½" : "·"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
