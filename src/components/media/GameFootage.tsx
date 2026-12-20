"use client";

import { useRef, type SyntheticEvent } from "react";
import { CLIPS, INTROS, TRACKS, type Clip } from "@/content/footage";
import { INTRO, INTRO_REPLAY_EVENT } from "@/lib/intro";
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

  const clip = (c: Clip, kind: string) => (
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
          onLoadedMetadata={kind === "intro film" ? (e) => (e.currentTarget.volume = INTRO.volume) : undefined}
          aria-label={`${c.title}, ${c.length}, ${kind}`}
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
  );

  return (
    <div ref={box} className={styles.wrap}>
      <section className={styles.clips} aria-labelledby="intros-h">
        <h2 id="intros-h" className={styles.groupH}>
          Intro videos
        </h2>
        {INTROS.map((c) => clip(c, "intro film"))}
        <p>
          <button
            type="button"
            className={styles.replay}
            onClick={() => window.dispatchEvent(new Event(INTRO_REPLAY_EVENT))}
            data-testid="intro-replay"
          >
            Watch it full screen, like when you arrive
          </button>
        </p>
      </section>
      <section className={styles.clips} aria-labelledby="clips-h">
        <h2 id="clips-h" className={styles.groupH}>
          Captured in the game
        </h2>
        {CLIPS.map((c) => clip(c, "video captured from the game in development"))}
      </section>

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
