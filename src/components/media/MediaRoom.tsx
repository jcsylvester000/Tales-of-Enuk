"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CrtPlayer } from "./CrtPlayer";
import { CassetteDeck, type DeckHandle } from "./CassetteDeck";
import { DemoDisc } from "./DemoDisc";
import styles from "./MediaRoom.module.css";

/**
 * Batch 10: the Media room is now three pages. The demo disc's buttons turn to the TV page or the tape page and
 * start them there (the hash #play carries the request; the click that sent it counts as the visitor's gesture).
 */
const wantsPlay = () => typeof window !== "undefined" && window.location.hash === "#play";

/** /media: the living-room CRT. */
export function TrailerRoom() {
  const [signal, setSignal] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off start request from the demo disc page
    if (wantsPlay()) setSignal(1);
  }, []);
  return (
    <div className={styles.tv} id="trailer">
      <CrtPlayer playSignal={signal} />
    </div>
  );
}

/** /media/demo-disc: the disc taped to the cover. */
export function DiscRoom() {
  const router = useRouter();
  return (
    <section aria-labelledby="disc-h" className={styles.card}>
      <h2 id="disc-h" className={styles.h3}>
        Free demo disc!
      </h2>
      <DemoDisc
        onTrailer={() => router.push("/media#play", { scroll: false })}
        onMusic={() => router.push("/media/tape#play", { scroll: false })}
      />
    </section>
  );
}

/** /media/tape: the sampler tape deck. */
export function TapeRoom() {
  const deck = useRef<DeckHandle>(null);
  useEffect(() => {
    if (wantsPlay()) deck.current?.play(0);
  }, []);
  return (
    <section aria-labelledby="tape-h" className={styles.card} id="sampler">
      <h2 id="tape-h" className={styles.h3}>
        Sampler tape
      </h2>
      <CassetteDeck ref={deck} />
      <p className={styles.note}>
        Three chiptunes written for this issue and played live by your browser. The game&apos;s orchestral soundtrack
        arrives later.
      </p>
    </section>
  );
}
