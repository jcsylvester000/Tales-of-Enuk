"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { Spread } from "@/components/magazine/Spread";
import { Starburst } from "@/components/magazine/Starburst";
import { PowerTip } from "@/components/magazine/PowerTip";
import { GUIDE_CALLOUTS, GUIDE_CHECKLIST, GUIDE_GRID, GUIDE_STORAGE_KEY, MAP_SIZE, gridRef } from "@/content/regions";
import { asset } from "@/lib/assets";
import { playBlip, playConfirm } from "@/lib/sound";
import styles from "./GuideSpread.module.css";

const ALL_IDS = GUIDE_CHECKLIST.flatMap((g) => g.items.map((i) => i.id));

function load(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(GUIDE_STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => ALL_IDS.includes(x)) : []);
  } catch {
    return new Set();
  }
}

/**
 * N-10 The strategy-guide map spread: the Frostfell Rim section map with a lettered/numbered grid and
 * callouts at the game's own landmark positions, a legend, and a checklist visitors can tick.
 * Ticks are saved in this browser only (localStorage), so they survive a reload and a return visit.
 */
export function GuideSpread() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [hot, setHot] = useState<number | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDone(load());
    setReady(true);
  }, []);

  const save = (next: Set<string>) => {
    setDone(next);
    try {
      localStorage.setItem(GUIDE_STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* private mode or storage full: the ticks just will not persist */
    }
  };

  const toggle = (id: string) => {
    const next = new Set(done);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    save(next);
    if (next.size === ALL_IDS.length) playConfirm();
    else playBlip();
  };

  const map = asset("frostfell-section-map");
  const total = ALL_IDS.length;
  const count = done.size;
  const complete = ready && count === total;

  const left = (
    <figure className={styles.fig}>
      <div className={styles.head}>
        <span className={styles.kicker}>Official map · Area 1</span>
        <h2 className={styles.h2}>Frostfell Rim</h2>
      </div>
      <div className={styles.mapWrap}>
        <span className={styles.colRow} aria-hidden>
          {Array.from({ length: GUIDE_GRID }, (_, i) => (
            <span key={i}>{String.fromCharCode(65 + i)}</span>
          ))}
        </span>
        <span className={styles.rowCol} aria-hidden>
          {Array.from({ length: GUIDE_GRID }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </span>
        <div className={styles.map} style={{ "--g": GUIDE_GRID } as CSSProperties}>
          <Image
            src={map.src}
            alt="Frostfell Rim, the game's painted region map: a snowy valley with a frozen river, a lake and mountains"
            width={map.width}
            height={map.height}
            sizes="(max-width: 900px) 92vw, 620px"
          />
          <span className={styles.grid} aria-hidden />
          {GUIDE_CALLOUTS.map((c, i) => (
            <span
              key={`${c.name}`}
              className={styles.callout}
              data-kind={c.kind}
              data-hot={hot === i ? "y" : "n"}
              style={{ left: `${(c.p[0] / MAP_SIZE) * 100}%`, top: `${(c.p[1] / MAP_SIZE) * 100}%` }}
              aria-hidden
            >
              {c.kind === "feature" ? "" : c.n}
            </span>
          ))}
        </div>
      </div>
      <figcaption className={styles.caption}>
        Callouts sit on the game&apos;s own landmark data. Squares are lettered across, numbered down.
      </figcaption>
      <PowerTip>
        The Glacial Fissure hides five chests and 650 G in all, and the biggest haul waits on the high ledge. Don&apos;t
        leave early.
      </PowerTip>
    </figure>
  );

  const right = (
    <div className={styles.rightPage}>
      <h3 className={styles.h3}>Map key</h3>
      <ol className={styles.legend}>
        {GUIDE_CALLOUTS.map((c, i) => (
          <li key={c.name} data-kind={c.kind} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
            <span className={styles.badge} data-kind={c.kind} aria-hidden>
              {c.kind === "feature" ? "" : c.n}
            </span>
            <span className={styles.legName}>
              {c.name} <span className={styles.ref}>{gridRef(c.p)}</span>
            </span>
            <span className={styles.legNote}>{c.note}</span>
          </li>
        ))}
      </ol>

      <div className={styles.checkHead}>
        <h3 className={styles.h3}>Checklist</h3>
        <span className={styles.counter} aria-live="polite">
          {ready ? `${count}/${total}` : `0/${total}`}
        </span>
        <button type="button" className={styles.clear} onClick={() => save(new Set())} disabled={!ready || count === 0}>
          Clear
        </button>
      </div>
      <div className={styles.meter} aria-hidden>
        <span style={{ width: `${(count / total) * 100}%` }} />
      </div>
      <div className={styles.groups}>
        {GUIDE_CHECKLIST.map((g) => (
          <fieldset key={g.title} className={styles.group}>
            <legend>{g.title}</legend>
            {g.items.map((it) => (
              <label key={it.id} className={styles.item}>
                <input
                  type="checkbox"
                  checked={done.has(it.id)}
                  onChange={() => toggle(it.id)}
                  disabled={!ready}
                  data-testid={`guide-${it.id}`}
                />
                <span className={styles.box} aria-hidden />
                <span className={styles.itemLabel}>{it.label}</span>
                <span className={styles.where}>{it.where}</span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <p className={styles.fine}>
        Contents from the current build; they may change before release. Ticks are saved in this browser only.
      </p>
      {complete && (
        <Starburst tone="ember" size={140} tilt={-12} className={styles.stamp}>
          100% complete!
        </Starburst>
      )}
    </div>
  );

  return (
    <div className={styles.wrap} id="guide">
      <Spread left={left} right={right} staples label="Strategy guide: Frostfell Rim map and checklist" />
    </div>
  );
}
