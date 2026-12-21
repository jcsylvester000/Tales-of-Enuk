"use client";

import { useRef, type SyntheticEvent } from "react";
import { techClipPoster, techClipSrc, type TechClip } from "@/content/techclips";
import styles from "./TechClips.module.css";

/**
 * Batch 17 A hero's Single Techs as clips from the game. Pick a Tech and its clip plays; nothing loads before
 * a press (preload none), and one clip plays at a time.
 */
export function TechClips({ hero, techs }: { hero: string; techs: TechClip[] }) {
  const box = useRef<HTMLDivElement>(null);
  const solo = (e: SyntheticEvent<HTMLVideoElement>) => {
    box.current?.querySelectorAll("video").forEach((v) => {
      if (v !== e.currentTarget && !v.paused) v.pause();
    });
  };
  return (
    <div ref={box} className={styles.grid} data-testid="tech-clips">
      {techs.map((t) => (
        <figure key={t.slug} className={styles.card} data-testid={`tech-${t.slug}`}>
          <video
            className={styles.clip}
            controls
            preload="none"
            playsInline
            poster={techClipPoster(hero, t.slug)}
            width={960}
            height={342}
            onPlay={solo}
            aria-label={`${t.name}, filmed in the game`}
          >
            <source src={techClipSrc(hero, t.slug)} type="video/mp4" />
          </video>
          <figcaption>
            <span className={styles.name}>{t.name}</span>
            <span className={styles.gauge} aria-label={`Costs ${t.gauge} Gauge ${t.gauge === 1 ? "bar" : "bars"}`}>
              {"◆".repeat(t.gauge)}
              <span className={styles.gaugeOff} aria-hidden>
                {"◇".repeat(3 - t.gauge)}
              </span>
            </span>
            <span className={styles.what}>{t.what}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
