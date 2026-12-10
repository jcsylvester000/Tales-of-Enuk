"use client";

import { useState } from "react";
import { TRAILER_APPROVED } from "@/content/media";
import styles from "./DemoDisc.module.css";

/**
 * N-12 / AN-42 The demo disc that came taped to the cover: it spins with a rainbow sheen, opens its tray,
 * and "loads" the trailer or the sampler tape. Works without the trailer (decision D6): that item is
 * marked as not on the disc yet. Fully keyboard-usable (plain buttons).
 */
export function DemoDisc({ onTrailer, onMusic }: { onTrailer: () => void; onMusic: () => void }) {
  const [loading, setLoading] = useState<string | null>(null);
  const load = (what: string, then: () => void) => {
    setLoading(what);
    window.setTimeout(() => {
      setLoading(null);
      then();
    }, 900);
  };
  return (
    <div className={styles.wrap} data-loading={loading ? "y" : "n"}>
      <div className={styles.sleeve}>
        <span className={styles.disc} aria-hidden>
          <span className={styles.hole} />
          <span className={styles.print}>DEMO DISC · VOL. 1</span>
        </span>
      </div>
      <div className={styles.menu}>
        <span className={styles.title}>Slyderverse Demo Disc</span>
        <button type="button" onClick={() => load("Trailer", onTrailer)} disabled={!TRAILER_APPROVED || !!loading}>
          1 · Watch the trailer {!TRAILER_APPROVED && <small>(not on the disc yet)</small>}
        </button>
        <button type="button" onClick={() => load("Sampler tape", onMusic)} disabled={!!loading}>
          2 · Play the sampler tape
        </button>
        <span className={styles.status} aria-live="polite">
          {loading ? `Loading ${loading}…` : "Choose a track."}
        </span>
      </div>
    </div>
  );
}
