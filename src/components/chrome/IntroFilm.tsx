"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FILMS, INTRO, INTRO_REPLAY_EVENT, type FilmId } from "@/lib/intro";
import styles from "./IntroFilm.module.css";

type Phase = "idle" | "playing" | "waiting" | "leaving" | "done";

/**
 * Batch 16 The intro film, full screen, before anything else on every arrival (see src/lib/intro.ts).
 * - Tries to play with sound; browsers usually refuse sound before the visitor has clicked, so it then
 *   plays muted and offers "Sound on".
 * - Plays at 25 % volume (INTRO.volume). Skip, Enter, Esc or a tap on the film ends it. While it is up, no other key reaches the page
 *   (so the title screen's "press any key" does not fire underneath).
 * - With reduced motion it does not start by itself: the poster waits with "Play intro" and "Skip".
 */
export function IntroFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLElement | null>(null); // where focus was before a replay
  const [film, setFilm] = useState<FilmId>("intro");
  const [replays, setReplays] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [muted, setMuted] = useState(true);

  const start = useCallback(async () => {
    const v = video.current;
    if (!v) return;
    setPhase("playing");
    v.currentTime = 0;
    v.volume = INTRO.volume;
    v.muted = false;
    try {
      await v.play();
      setMuted(false);
    } catch {
      v.muted = true;
      setMuted(true);
      try {
        await v.play();
      } catch {
        setPhase("waiting"); // the browser would not play even muted: wait for a press
      }
    }
  }, []);

  const finish = useCallback(() => {
    const v = video.current;
    v?.pause();
    const root = document.documentElement;
    const reduced = root.dataset.motion === "reduced";
    const end = () => {
      root.dataset.intro = "done";
      setPhase("done");
      if (v) {
        v.removeAttribute("src");
        v.load(); // let the browser drop the film from memory
      }
      // Hand focus to the title screen when it is next, else to the top of the page.
      const next = document.querySelector<HTMLElement>("[data-gate-start]");
      if (next && root.dataset.gate === "show") next.focus({ preventScroll: true });
      else back.current?.focus({ preventScroll: true });
      back.current = null;
    };
    if (reduced) end();
    else {
      setPhase("leaving");
      window.setTimeout(end, 420);
    }
  }, []);

  // Arrival: the boot script has already decided whether the film plays on this load.
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "show") return;
    const id = window.requestAnimationFrame(() => {
      skipRef.current?.focus({ preventScroll: true });
      if (root.dataset.motion === "reduced") setPhase("waiting");
      else void start();
    });
    return () => window.cancelAnimationFrame(id);
  }, [start]);

  // Asked for elsewhere on the site: the buttons on the From the Game page, and the idle cover (IdleFilm).
  useEffect(() => {
    const replay = (e: Event) => {
      const root = document.documentElement;
      if (root.dataset.intro === "show") return; // one film at a time
      root.dataset.intro = "show";
      back.current = document.activeElement as HTMLElement | null;
      setFilm((e as CustomEvent<FilmId>).detail ?? "intro");
      setReplays((n) => n + 1);
    };
    window.addEventListener(INTRO_REPLAY_EVENT, replay);
    return () => window.removeEventListener(INTRO_REPLAY_EVENT, replay);
  }, []);
  useEffect(() => {
    if (!replays) return;
    const id = window.requestAnimationFrame(() => {
      skipRef.current?.focus({ preventScroll: true });
      void start();
    });
    return () => window.cancelAnimationFrame(id);
  }, [replays, start]);

  // While the film is up it owns the keyboard: Esc / Enter / Space skip, Tab stays inside.
  const up = phase === "playing" || phase === "waiting" || phase === "leaving";
  useEffect(() => {
    if (!up) return;
    const onKey = (e: KeyboardEvent) => {
      e.stopImmediatePropagation();
      const t = e.target as HTMLElement | null;
      const onButton = !!t?.closest("button") && box.current?.contains(t);
      if (e.key === "Tab") {
        const btns = [...(box.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
        if (!btns.length) return;
        e.preventDefault();
        const i = btns.indexOf(document.activeElement as HTMLButtonElement);
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
        return;
      }
      // Enter always skips (owner, 2026-12-20), even on "Sound on"; Space presses the focused button.
      if (e.key === "Escape" || e.key === "Enter" || (e.key === " " && !onButton)) {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [up, finish]);

  return (
    <div
      ref={box}
      className={`${styles.intro} ${phase === "leaving" ? styles.leaving : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={film === "anime" ? "ENUK – Tales of Luna anime opening" : "ENUK – Tales of Luna intro film"}
      data-testid="intro"
      data-phase={phase}
    >
      <video
        key={film}
        ref={video}
        className={styles.film}
        playsInline
        preload="none"
        poster={phase === "waiting" ? FILMS[film].poster : undefined}
        onEnded={finish}
        onClick={finish}
        aria-hidden
      >
        <source src={FILMS[film].srcSmall} type="video/mp4" media="(max-width: 760px)" />
        <source src={FILMS[film].src} type="video/mp4" />
      </video>
      <div className={styles.bar}>
        {phase === "waiting" ? (
          <button type="button" className={styles.btn} onClick={() => void start()}>
            Play intro
          </button>
        ) : (
          muted && (
            <button
              type="button"
              className={styles.btn}
              onClick={() => {
                const v = video.current;
                if (v) v.muted = false;
                setMuted(false);
              }}
            >
              Sound on
            </button>
          )
        )}
        <button ref={skipRef} type="button" className={styles.btn} onClick={finish} data-testid="intro-skip">
          Skip intro
        </button>
      </div>
    </div>
  );
}
