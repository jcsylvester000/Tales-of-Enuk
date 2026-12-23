"use client";

import { earnStamp } from "@/lib/arcade";
import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { ElementChip, TagChip } from "@/components/game/ElementChip";
import { BESTIARY_STORAGE_KEY, ENEMIES, type Enemy } from "@/content/enemies";
import { asset } from "@/lib/assets";
import { playBlip, playConfirm } from "@/lib/sound";
import styles from "./MonsterManual.module.css";

const IDS = ENEMIES.map((e) => e.id);

function load(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(BESTIARY_STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => IDS.includes(x)) : []);
  } catch {
    return new Set();
  }
}

/**
 * B-06 / AN-25 The Monster Manual: every card starts as a black silhouette with "???"; revealing it flips
 * the card with a white flash to the colour art and the entry. Revealed cards are remembered in this
 * browser. Cards are 3-up on desktop and 2-up on phones (B-07).
 */
export function MonsterManual() {
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeen(load());
    setReady(true);
  }, []);

  const save = (next: Set<string>) => {
    setSeen(next);
    try {
      localStorage.setItem(BESTIARY_STORAGE_KEY, JSON.stringify([...next]));
    } catch {
      /* storage unavailable: reveals last for this visit only */
    }
  };

  const flip = (id: string, open: boolean) => {
    const next = new Set(seen);
    if (open) next.add(id);
    else next.delete(id);
    save(next);
    if (open) earnStamp("manual");
    if (open && next.size === IDS.length) playConfirm();
    else playBlip();
  };

  return (
    <div className={styles.manual}>
      <div className={styles.bar}>
        <span className={styles.count} aria-live="polite">
          Entries found: <b>{ready ? seen.size : 0}</b>/{IDS.length}
        </span>
        <button type="button" onClick={() => save(new Set(IDS))} disabled={!ready || seen.size === IDS.length}>
          Reveal all
        </button>
        <button type="button" onClick={() => save(new Set())} disabled={!ready || seen.size === 0}>
          Hide all
        </button>
      </div>
      <ul className={styles.grid}>
        {ENEMIES.map((e, i) => (
          <Card key={e.id} e={e} n={i + 1} open={seen.has(e.id)} onFlip={(o) => flip(e.id, o)} />
        ))}
      </ul>
    </div>
  );
}

function Card({ e, n, open, onFlip }: { e: Enemy; n: number; open: boolean; onFlip: (open: boolean) => void }) {
  const a = asset(`enemy-${e.id}`);
  const no = String(n).padStart(3, "0");
  return (
    <li
      id={e.id}
      className={styles.cell}
      data-open={open ? "y" : "n"}
      data-boss={e.boss ? "y" : "n"}
      style={{ "--tilt": `${(((n * 37) % 3) - 1) * 0.8}deg` } as CSSProperties}
    >
      <div className={styles.card}>
        {/* front: silhouette */}
        <div className={`${styles.face} ${styles.front}`} inert={open}>
          <span className={styles.no}>No. {no}</span>
          {e.boss && <span className={styles.bossTag}>Boss</span>}
          <span className={styles.art}>
            <Image src={a.src} alt="" width={a.width} height={a.height} sizes="(max-width: 700px) 45vw, 300px" />
          </span>
          <span className={styles.q}>? ? ?</span>
          <span className={styles.hint}>
            {e.family} · {e.habitat}
          </span>
          <button
            type="button"
            className={styles.hit}
            onClick={() => onFlip(true)}
            aria-label={`Reveal entry ${no}: ${e.family}, ${e.habitat}`}
          />
        </div>
        {/* back: the entry */}
        <div className={`${styles.face} ${styles.back}`} inert={!open} aria-hidden={!open}>
          <span className={styles.flash} aria-hidden />
          <span className={styles.no}>No. {no}</span>
          {e.boss && <span className={styles.bossTag}>Boss</span>}
          <span className={styles.art}>
            <Image src={a.src} alt={e.name} width={a.width} height={a.height} sizes="(max-width: 700px) 45vw, 300px" />
          </span>
          <h3 className={styles.name}>{e.name}</h3>
          <div className={styles.chips}>
            <ElementChip element={e.element} />
            <TagChip>{e.rarity}</TagChip>
            {e.level !== undefined && <TagChip>{`Lv ${e.level}`}</TagChip>}
          </div>
          <dl className={styles.facts}>
            <dt>Weak to</dt>
            <dd>{e.weakness}</dd>
            <dt>Found</dt>
            <dd>{e.habitat}</dd>
            {e.abilities && (
              <>
                <dt>Moves</dt>
                <dd>{e.abilities}</dd>
              </>
            )}
          </dl>
          <p className={styles.text}>{e.text}</p>
          <button type="button" className={styles.back2} onClick={() => onFlip(false)}>
            Flip back
          </button>
        </div>
      </div>
    </li>
  );
}
