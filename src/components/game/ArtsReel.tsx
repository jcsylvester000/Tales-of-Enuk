"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { asset } from "@/lib/assets";
import { useSettings } from "@/lib/settings";
import { useInView } from "@/lib/useInView";
import styles from "./game.module.css";

/**
 * AN-16 Plays a hero's Art from the game's own move animation (character + effects layers,
 * composited by the import script into a frame grid). Plays once when scrolled into view, then on
 * every click or Enter. 12 fps for the stepped 90s feel. Under reduced motion it shows the
 * strongest frame still, and the button steps through frames one by one.
 */
export function ArtsReel({ id, label, fps }: { id: string; label: string; fps?: number }) {
  const a = asset(id);
  const rate = fps ?? a.fps ?? 12; // Batch 15: canon moves carry their own clock (24 fps)
  const frames = a.frames ?? 1;
  const cols = a.cols ?? frames;
  const fw = a.frameW ?? a.width;
  const fh = a.frameH ?? a.height;
  const { reducedMotion } = useSettings();
  const { ref, inView } = useInView<HTMLButtonElement>({ once: true, threshold: 0.5 });
  const [frame, setFrame] = useState(Math.floor(frames * 0.6));
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | null>(null);

  const play = () => {
    if (reducedMotion) {
      setFrame((f) => (f + 1) % frames);
      return;
    }
    if (timer.current) window.clearInterval(timer.current);
    setPlaying(true);
    let f = 0;
    setFrame(0);
    timer.current = window.setInterval(() => {
      f += 1;
      if (f >= frames) {
        if (timer.current) window.clearInterval(timer.current);
        timer.current = null;
        setPlaying(false);
        setFrame(Math.floor(frames * 0.6));
        return;
      }
      setFrame(f);
    }, 1000 / rate);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (inView && !reducedMotion) play();
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
    // play once on first view only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const style = {
    "--reel": `url(${a.src})`,
    "--fw": `${fw}px`,
    "--fh": `${fh}px`,
    "--sheet-w": `${a.width}px`,
    "--sheet-h": `${a.height}px`,
    backgroundPosition: `${-(frame % cols) * fw}px ${-Math.floor(frame / cols) * fh}px`,
  } as CSSProperties;

  return (
    <button ref={ref} type="button" className={styles.reel} onClick={play} aria-label={`Play ${label}`}>
      <span className={styles.reelStage}>
        <span className={styles.reelFrames} style={style} role="img" aria-label={`${label}, animation frame`} />
      </span>
      <span className={styles.reelLabel}>
        {playing ? "▶ " : "↻ "}
        {label}
      </span>
    </button>
  );
}
