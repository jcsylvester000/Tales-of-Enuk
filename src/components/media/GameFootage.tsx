"use client";

import { useRef, type SyntheticEvent } from "react";
import { CLIPS, TRACKS } from "@/content/footage";
import styles from "./GameFootage.module.css";

/**
 * Batch 15 "Straight from the game": the dev captures and two soundtrack tracks.
 * Nothing loads until pressed (preload="none"), and starting one pauses whichever was playing.
 */
export function GameFootage() {
  const box = useRef<HTMLDivElement>(null);
  const solo = (e: SyntheticEvent<HTMLMediaElement>) => {
    box.current?.querySelectorAll<HTMLMediaElement>("video, audio").forEach((m) => {
      if (m !== e.currentTarget && !m.paused) m.pause();
    });
  };

  return (
    <div ref={box} className={styles.wrap}>
      <div className={styles.clips}>
        {CLIPS.map((c) => (
          <figure key={c.id} className={styles.clip} data-testid={`clip-${c.id}`}>
            <div className={styles.screen}>
              <video
                controls
                preload="none"
                playsInline
                poster={c.poster}
                width={c.width}
                height={c.height}
                onPlay={solo}
                aria-label={`${c.title}, ${c.length}, video captured from the game in development`}
              >
                <source src={c.src} type="video/mp4" />
              </video>
            </div>
            <figcaption>
              <span className={styles.clipTitle}>
                {c.title} <span className={styles.len}>{c.length}</span>
              </span>
              {c.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <section className={styles.music} aria-labelledby="ost-h">
        <h2 id="ost-h" className={styles.musicH}>
          From the soundtrack
        </h2>
        <p className={styles.musicLede}>
          Two tracks the game uses right now, recorded for it rather than played by your browser like the sampler tape.
        </p>
        <ul className={styles.tracks}>
          {TRACKS.map((t, n) => (
            <li key={t.id} className={styles.track} data-testid={`track-${t.id}`}>
              <span className={styles.side} aria-hidden>
                {n === 0 ? "A" : "B"}
              </span>
              <div className={styles.trackBody}>
                <span className={styles.trackTitle}>
                  {t.title} <span className={styles.len}>{t.length}</span>
                </span>
                <span className={styles.where}>{t.where}</span>
                <audio controls preload="none" src={t.src} onPlay={solo} aria-label={`${t.title}, ${t.length}`} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
