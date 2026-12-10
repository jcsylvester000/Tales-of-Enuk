"use client";

import { useEffect, useRef, useState } from "react";
import { TRAILER, TRAILER_APPROVED } from "@/content/media";
import styles from "./CrtPlayer.module.css";

const clock = (s: number) => {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/**
 * M-05 / AN-29 + N-18 / AN-45 The trailer on a CRT television with a VHS treatment: tracking lines, a
 * "PLAY ▶" on-screen display and a running tape counter. Nothing plays until the visitor presses Play
 * (no autoplay, sound or not); captions are on by default and the VHS overlay can be switched off.
 * Until the trailer is cleared (TRAILER_APPROVED) the set shows a "no tape" screen instead.
 */
export function CrtPlayer({ playSignal = 0 }: { playSignal?: number }) {
  const video = useRef<HTMLVideoElement>(null);
  const [vhs, setVhs] = useState(true);
  const [state, setState] = useState<"stop" | "play" | "pause">("stop");
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);

  // The demo disc asks the set to play.
  useEffect(() => {
    if (!playSignal || !TRAILER_APPROVED) return;
    void video.current?.play();
  }, [playSignal]);

  return (
    <figure className={styles.tv} data-on={on || state !== "stop" ? "y" : "n"}>
      <div className={styles.bezel}>
        <div className={styles.screen}>
          {TRAILER_APPROVED ? (
            <video
              ref={video}
              className={styles.video}
              controls
              playsInline
              preload="none"
              poster={TRAILER.poster}
              onPlay={() => {
                setState("play");
                setOn(true);
              }}
              onPause={() => setState("pause")}
              onEnded={() => setState("stop")}
              onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
            >
              <source src={TRAILER.webm} type="video/webm" />
              <source src={TRAILER.mp4} type="video/mp4" />
              <track kind="captions" src={TRAILER.captions} srcLang="en" label="English" default />
            </video>
          ) : (
            <div className={styles.noTape} role="img" aria-label="Static on the screen: no tape loaded">
              <span className={styles.static} aria-hidden />
              <span className={styles.noTapeText}>
                <b>NO TAPE</b>
                <span>The trailer is still being cleared. Check back soon!</span>
              </span>
            </div>
          )}
          {vhs && (
            <div className={styles.vhs} data-state={state} aria-hidden>
              <span className={styles.tracking} />
              <span className={styles.osdTop}>
                {state === "play"
                  ? "PLAY ▶"
                  : state === "pause"
                    ? "PAUSE ❚❚"
                    : TRAILER_APPROVED
                      ? "STOP ■"
                      : "NO SIGNAL"}
              </span>
              <span className={styles.osdBottom}>
                SP {clock(t)} / {clock(TRAILER.duration)}
              </span>
            </div>
          )}
          <span className={styles.glass} aria-hidden />
        </div>
        <div className={styles.panel}>
          <span className={styles.brand}>SLYDERVISION</span>
          <button type="button" className={styles.knob} aria-pressed={vhs} onClick={() => setVhs((v) => !v)}>
            VHS overlay: {vhs ? "on" : "off"}
          </button>
          <span className={styles.led} data-on={state === "play" ? "y" : "n"} aria-hidden />
        </div>
      </div>
      <figcaption className={styles.caption}>{TRAILER.title}</figcaption>
    </figure>
  );
}
