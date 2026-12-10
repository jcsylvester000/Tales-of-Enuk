"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, PointerEvent } from "react";
import { ArtsReel } from "@/components/game/ArtsReel";
import { TECH_CARDS } from "@/content/battle";
import { heroBySlug } from "@/content/heroes";
import { asset } from "@/lib/assets";
import styles from "./TechCards.module.css";

/** AN-24 holographic foil: the sheen follows the mouse (two CSS variables, set without re-rendering). */
function foil(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  el.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
}

/**
 * B-03 Tech cards: two Double Techs with the move playing from the game's own Tech animation package
 * (both heroes and the effects, composited by the import script), and a locked Triple.
 */
export function TechCards() {
  return (
    <div className={styles.grid}>
      {TECH_CARDS.map((t) => (
        <article key={t.name} className={`${styles.card} ${styles.foil}`} onPointerMove={foil}>
          <header className={styles.head}>
            <span className={styles.kind}>Double Tech</span>
            <h3 className={styles.name}>{t.name}</h3>
          </header>
          <ArtsReel id={t.reel} label={t.name} />
          <p className={styles.effect}>{t.effect}</p>
          <div className={styles.pair}>
            {t.heroes.map((slug) => {
              const h = heroBySlug(slug)!;
              return (
                <Link
                  key={slug}
                  href={`/heroes/${slug}`}
                  className={styles.partner}
                  style={{ "--c": `var(${h.colourVar})` } as CSSProperties}
                  transitionTypes={["page-forward"]}
                >
                  <Image src={asset(`${slug}-portrait`).src} alt="" width={44} height={44} sizes="44px" />
                  <span>{h.name}</span>
                </Link>
              );
            })}
          </div>
        </article>
      ))}
      <article className={`${styles.card} ${styles.locked}`} aria-label="Triple Tech, not yet revealed">
        <header className={styles.head}>
          <span className={styles.kind}>Triple Tech</span>
          <h3 className={styles.name}>? ? ?</h3>
        </header>
        <div className={styles.lockArt} aria-hidden>
          <span>?</span>
          <span>?</span>
          <span>?</span>
        </div>
        <p className={styles.effect}>
          Three heroes, one move. There are four of them, and every hero is part of at least one. Find out who in the
          full game.
        </p>
      </article>
    </div>
  );
}
