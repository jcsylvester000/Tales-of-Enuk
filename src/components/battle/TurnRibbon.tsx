"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  RECOIL,
  RIBBON_UNITS,
  TURN_COST,
  WEIGHT_LABEL,
  nextActor,
  predictOrder,
  type RibbonUnit,
  type Weight,
} from "@/content/battle";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { useInView } from "@/lib/useInView";
import { playBlip } from "@/lib/sound";
import styles from "./TurnRibbon.module.css";

const START_CT: Record<string, number> = { malakor: 120, lyra: 60, vesper: 150, kaelen: 30, behemoth: 90 };
const WEIGHTS = Object.keys(RECOIL) as Weight[];
const BEAT_MS = 1400;
const SHOW = 8;

/**
 * B-02 / AN-23 A live CTB demo that runs the game's own turn rules (BattleRules.next_actor / predict_order,
 * ported in content/battle.ts). Each beat the readiest unit acts, pays 1000 + recoil, and the ribbon slides
 * left. Visitors choose how heavy the heroes' moves are and watch the queue reshuffle.
 * Runs only while on screen and never by itself under reduced motion (there it is a "Next turn" button).
 */
export function TurnRibbon() {
  const { reducedMotion } = useSettings();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [ct, setCt] = useState<Record<string, number>>(START_CT);
  const [weight, setWeight] = useState<Weight>("STANDARD");
  const [last, setLast] = useState<{ unit: RibbonUnit; w: Weight; n: number } | null>(null);
  const [playing, setPlaying] = useState(true);

  const weightFor = useCallback((u: RibbonUnit): Weight => (u.foe ? "STANDARD" : weight), [weight]);

  // The clocks live in a ref as well, so one beat is one turn even when React replays an updater.
  const ctRef = useRef(ct);
  const beat = useRef(0);
  const step = useCallback(() => {
    const sim = { ...ctRef.current };
    const u = nextActor(sim, RIBBON_UNITS);
    const w = weightFor(u);
    sim[u.id] -= TURN_COST + RECOIL[w];
    ctRef.current = sim;
    beat.current += 1;
    setCt(sim);
    setLast({ unit: u, w, n: beat.current });
  }, [weightFor]);

  const auto = playing && inView && !reducedMotion;
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(step, BEAT_MS);
    return () => window.clearInterval(id);
  }, [auto, step]);

  const queue = useMemo(() => predictOrder(ct, RIBBON_UNITS, SHOW, weightFor), [ct, weightFor]);

  return (
    <div ref={ref} className={styles.box}>
      <div className={styles.controls}>
        <div className={styles.weights} role="group" aria-label="Heroes' next move">
          <span className={styles.ctlLabel}>Heroes use:</span>
          {WEIGHTS.map((w) => (
            <button
              key={w}
              type="button"
              aria-pressed={weight === w}
              onClick={() => {
                setWeight(w);
                playBlip();
              }}
            >
              {WEIGHT_LABEL[w]} <small>+{RECOIL[w]}</small>
            </button>
          ))}
        </div>
        <div className={styles.play}>
          {!reducedMotion && (
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
              {playing ? "Pause" : "Play"}
            </button>
          )}
          <button type="button" onClick={step}>
            Next turn
          </button>
        </div>
      </div>

      <div className={styles.stage}>
        <div className={styles.now} data-foe={last?.unit.foe ? "y" : "n"}>
          <span className={styles.nowLabel}>Acting</span>
          {last ? (
            <>
              <span className={styles.face} key={last.n}>
                <Image src={asset(last.unit.img).src} alt="" width={96} height={96} sizes="96px" />
              </span>
              <span className={styles.nowName}>{last.unit.name}</span>
              <span className={styles.nowCost}>
                {WEIGHT_LABEL[last.w]}: −{TURN_COST + RECOIL[last.w]} CT
              </span>
            </>
          ) : (
            <span className={styles.nowName}>Ready…</span>
          )}
        </div>
        <ol
          className={styles.ribbon}
          key={last?.n ?? 0}
          aria-label="Upcoming turns"
          data-testid="ribbon"
          tabIndex={0} // scrolls sideways on phones; keyboard users can reach it (axe scrollable-region-focusable)
        >
          {queue.map((u, i) => (
            <li key={`${u.id}-${i}`} data-foe={u.foe ? "y" : "n"} data-first={i === 0 ? "y" : "n"}>
              <span className={styles.face}>
                <Image src={asset(u.img).src} alt="" width={64} height={64} sizes="64px" />
              </span>
              <span className={styles.slotName}>{u.name}</span>
            </li>
          ))}
        </ol>
      </div>

      <ul className={styles.gauges} aria-label="Turn clocks">
        {RIBBON_UNITS.map((u) => (
          <li key={u.id} data-foe={u.foe ? "y" : "n"}>
            <span className={styles.gName}>{u.name}</span>
            <span className={styles.gSpd}>SPD {u.spd}</span>
            <span className={styles.track}>
              <span style={{ width: `${Math.max(0, Math.min(100, (ct[u.id] / TURN_COST) * 100))}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.fine}>
        The rules are the game&apos;s own: clocks rise by SPD, the first to {TURN_COST} acts, then pays {TURN_COST} plus
        recoil. Hero SPD is each hero&apos;s level 90 value; the Ice Behemoth&apos;s speed is set for this demo.
      </p>
    </div>
  );
}
