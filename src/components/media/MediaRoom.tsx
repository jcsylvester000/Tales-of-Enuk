"use client";

import { useRef, useState } from "react";
import { CrtPlayer } from "./CrtPlayer";
import { CassetteDeck, type DeckHandle } from "./CassetteDeck";
import { DemoDisc } from "./DemoDisc";
import styles from "./MediaRoom.module.css";

/** Wires the demo disc to the TV and the tape deck on the Media page. */
export function MediaRoom() {
  const deck = useRef<DeckHandle>(null);
  const tv = useRef<HTMLDivElement>(null);
  const [signal, setSignal] = useState(0);
  return (
    <div className={styles.room}>
      <div ref={tv} className={styles.tv} id="trailer">
        <CrtPlayer playSignal={signal} />
      </div>
      <div className={styles.side}>
        <section aria-labelledby="disc-h" className={styles.card}>
          <h2 id="disc-h" className={styles.h3}>
            Free demo disc!
          </h2>
          <DemoDisc
            onTrailer={() => {
              tv.current?.scrollIntoView({ behavior: "smooth", block: "center" });
              setSignal((n) => n + 1);
            }}
            onMusic={() => deck.current?.play(0)}
          />
        </section>
        <section aria-labelledby="tape-h" className={styles.card} id="sampler">
          <h2 id="tape-h" className={styles.h3}>
            Sampler tape
          </h2>
          <CassetteDeck ref={deck} />
          <p className={styles.note}>
            Three chiptunes written for this issue and played live by your browser. The game&apos;s orchestral
            soundtrack arrives later.
          </p>
        </section>
      </div>
    </div>
  );
}
