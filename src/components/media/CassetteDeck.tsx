"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { SONGS, playSong, type Player } from "@/lib/chiptune";
import styles from "./CassetteDeck.module.css";

export interface DeckHandle {
  play: (i?: number) => void;
}

/**
 * M-06 / AN-30 The sampler tape: three original chiptunes on a cassette whose reels turn only while a
 * track plays (Pause stops them). Nothing sounds until the visitor presses Play; that press is the opt-in.
 */
export function CassetteDeck({ ref }: { ref?: Ref<DeckHandle> }) {
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const player = useRef<Player | null>(null);

  const stop = () => {
    player.current?.stop();
    player.current = null;
    setPlaying(false);
  };
  const start = (i: number) => {
    player.current?.stop();
    setTrack(i);
    player.current = playSong(SONGS[i], (s) => setBeat(s));
    setPlaying(!!player.current);
  };

  useImperativeHandle(ref, () => ({ play: (i = 0) => start(i) }));
  useEffect(() => () => player.current?.stop(), []);

  const song = SONGS[track];
  return (
    <div className={styles.deck} data-playing={playing ? "y" : "n"}>
      <div className={styles.tape} aria-hidden>
        <span className={styles.label}>
          <b>ENUK</b> sampler tape · {song.title}
        </span>
        <span className={styles.window}>
          <span className={`${styles.reel} ${styles.left}`} />
          <span className={`${styles.reel} ${styles.right}`} />
        </span>
        <span className={styles.vu}>
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} data-on={playing && i < 3 + ((beat * 7 + i) % 6) ? "y" : "n"} />
          ))}
        </span>
      </div>
      <div className={styles.keys} role="group" aria-label="Tape deck">
        <button
          type="button"
          onClick={() => start((track + SONGS.length - 1) % SONGS.length)}
          aria-label="Previous track"
        >
          ◀◀
        </button>
        {playing ? (
          <button type="button" onClick={stop} className={styles.main}>
            ❚❚ Pause
          </button>
        ) : (
          <button type="button" onClick={() => start(track)} className={styles.main}>
            ▶ Play
          </button>
        )}
        <button type="button" onClick={() => start((track + 1) % SONGS.length)} aria-label="Next track">
          ▶▶
        </button>
      </div>
      <ol className={styles.list}>
        {SONGS.map((s, i) => (
          <li key={s.id} aria-current={i === track ? "true" : undefined}>
            <button type="button" onClick={() => start(i)}>
              {s.title}
            </button>
          </li>
        ))}
      </ol>
      <p className={styles.status} aria-live="polite">
        {playing ? `Now playing: ${song.title}` : "Stopped."}
      </p>
    </div>
  );
}
