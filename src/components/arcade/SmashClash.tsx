"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { addTokens, earnStamp, setBest, useArcade } from "@/lib/arcade";
import { useSettings } from "@/lib/settings";
import { playGame } from "@/lib/sound";
import { camera, draw, loadArt, type Art, type View } from "./smash-draw";
import { SMASH, Smash, type Btn } from "./smash-engine";
import styles from "./SmashClash.module.css";

type Phase = "title" | "loading" | "play" | "paused" | "over" | "clear" | "error";
const KEYS: Record<string, Btn> = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  ArrowDown: "down",
  KeyS: "down",
  Space: "jump",
  KeyJ: "jump",
  KeyZ: "jump",
  ArrowUp: "jump",
  KeyW: "jump",
  KeyK: "attack",
  KeyX: "attack",
  KeyL: "guard",
  KeyC: "guard",
  KeyI: "burst",
  KeyV: "burst",
  ShiftLeft: "dash",
  ShiftRight: "dash",
  KeyO: "dash",
};
const MUSIC = "/media/music/enuk-battle.mp3";
const STEP = 1 / 60;
const PADS: [Btn, string, string][] = [
  ["guard", "Guard", "🛡"],
  ["dash", "Dash", "»"],
  ["burst", "Aether Burst", "✦"],
  ["attack", "Attack", "⚔"],
  ["jump", "Jump", "▲"],
];

/**
 * Batch 18 Smash and Clash on the web: the page's shell round the engine (smash-engine.ts) and the painter
 * (smash-draw.ts). Art loads on Start, not before. Leaving the canvas, the tab or the screen pauses the game.
 */
export function SmashClash() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Smash | null>(null);
  const art = useRef<Art | null>(null);
  const music = useRef<HTMLAudioElement | null>(null);
  const [phase, setPhase] = useState<Phase>("title");
  const [end, setEnd] = useState({ score: 0, rank: "C", time: 0, tokens: 0, best: false });
  const [status, setStatus] = useState("Press Start to play.");
  const { settings, update, reducedMotion } = useSettings();
  const best = useArcade().best.smash;

  const start = useCallback(async () => {
    setPhase("loading");
    setStatus("Loading the stage.");
    try {
      art.current ??= await loadArt();
    } catch {
      setPhase("error");
      setStatus("The stage did not load. Check your connection and try again.");
      return;
    }
    game.current = new Smash(Math.floor(Math.random() * 1e6) + 1);
    game.current.say(SMASH.name, 2.2);
    const w = window as unknown as { __ENUK_NO_INTRO__?: boolean; __smash?: Smash };
    if (w.__ENUK_NO_INTRO__) w.__smash = game.current; // automated tests only
    setPhase("play");
    setStatus(`${SMASH.name}. Run right, reach the Ice Behemoth.`);
  }, []);

  const resume = () => setPhase("play");
  const pause = useCallback(() => {
    game.current?.held.clear();
    setPhase((p) => (p === "play" ? "paused" : p));
  }, []);

  /* the loop runs only while playing */
  useEffect(() => {
    const cv = canvas.current;
    const g = game.current;
    const a = art.current;
    if (phase !== "play" || !cv || !g || !a) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    // now that the canvas is visible it can take the keyboard
    cv.focus({ preventScroll: true });
    cv.scrollIntoView({ block: "center", behavior: "instant" });
    const small = window.matchMedia("(max-width: 700px)").matches;
    const v: View = { w: small ? 720 : 960, h: 540, cx: 0, cy: 0, calm: reducedMotion };
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const scale = Math.min(1.5, Math.max(1, (cv.clientWidth * dpr) / v.w));
    cv.width = Math.round(v.w * scale);
    cv.height = Math.round(v.h * scale);
    camera(g, v, true);
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let boss = g.inArena;
    let lives = g.lives;
    const finish = () => {
      const clear = g.phase === "clear";
      const tokens = clear
        ? 6 + (g.rank() === "S" ? 4 : g.rank() === "A" ? 2 : 0)
        : Math.min(3, Math.floor(g.kills / 4));
      const isBest = g.score > 0 && setBest("smash", g.score);
      addTokens(tokens);
      if (clear) {
        earnStamp("smash");
        if (g.rank() === "S") earnStamp("smash-s");
      }
      setEnd({ score: g.score, rank: g.rank(), time: g.time, tokens, best: isBest });
      setPhase(clear ? "clear" : "over");
      setStatus(clear ? `Stage clear, rank ${g.rank()}, ${g.score} points.` : `Game over, ${g.score} points.`);
    };
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      acc = Math.min(0.1, acc + (now - last) / 1000);
      last = now;
      while (acc >= STEP) {
        acc -= STEP;
        g.step();
        camera(g, v);
      }
      new Set(g.sounds).forEach(playGame);
      g.sounds.length = 0;
      if (g.inArena !== boss) {
        boss = g.inArena;
        if (boss) setStatus("The Ice Behemoth! Strike while it is dazed.");
      }
      if (g.lives < lives) setStatus(`Malakor falls. ${Math.max(0, g.lives)} lives left.`);
      lives = g.lives;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw(ctx, g, a, v);
      if (g.phase === "over" || (g.phase === "clear" && g.phaseT > 2.6)) {
        cancelAnimationFrame(raf);
        finish();
      }
    };
    raf = requestAnimationFrame(loop);
    const hide = () => document.hidden && pause();
    document.addEventListener("visibilitychange", hide);
    const io = new IntersectionObserver(([e]) => !e.isIntersecting && pause(), { threshold: 0 });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", hide);
      io.disconnect();
    };
  }, [phase, reducedMotion, pause]);

  /* the game's battle theme, only with the visitor's sound on */
  useEffect(() => {
    if (phase !== "play" || !settings.sound) return;
    const m = (music.current ??= new Audio(MUSIC));
    m.loop = true;
    m.volume = 0.3;
    void m.play().catch(() => {});
    return () => m.pause();
  }, [phase, settings.sound]);

  /* the results take the focus after a moment, so a last mashed Space does not skip them */
  const again = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (phase !== "over" && phase !== "clear") return;
    const id = window.setTimeout(() => again.current?.focus({ preventScroll: true }), 900);
    return () => window.clearTimeout(id);
  }, [phase]);

  const onKey = (e: KeyboardEvent, down: boolean) => {
    if (phase !== "play" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (down && (e.code === "Escape" || e.code === "KeyP")) {
      e.preventDefault();
      pause();
      return;
    }
    const b = KEYS[e.code];
    if (!b) return;
    e.preventDefault();
    if (down) {
      game.current?.press(b); // a key already down is ignored there, so key repeat is harmless
    } else game.current?.release(b);
  };
  const press = useCallback((b: Btn, down: boolean) => {
    if (down) game.current?.press(b);
    else game.current?.release(b);
  }, []);
  const shown = phase === "play" || phase === "paused" || phase === "over" || phase === "clear";

  return (
    <div className={styles.wrap} data-testid="smash" data-phase={phase}>
      <div className={styles.screen}>
        <canvas
          ref={canvas}
          className={styles.canvas}
          width={960}
          height={540}
          tabIndex={phase === "play" ? 0 : -1}
          role="application"
          aria-label="Smash and Clash. Arrow keys or A and D to run, Space to jump, K to attack, L to guard, Shift to dash, I for the Aether Burst, P to pause."
          aria-describedby="smash-status"
          onKeyDown={(e) => onKey(e, true)}
          onKeyUp={(e) => onKey(e, false)}
          onBlur={(e) => {
            // the touch pad may take the focus; leaving the game altogether pauses it
            if (!e.currentTarget.closest("[data-phase]")?.contains(e.relatedTarget)) pause();
          }}
          data-shown={shown}
        />
        {(phase === "title" || phase === "loading" || phase === "error") && (
          <div className={`${styles.panel} ${styles.title}`} data-testid="smash-title">
            <h3 className={styles.logo}>
              <span>Smash</span> <small>and</small> <span>Clash</span>
            </h3>
            <p className={styles.sub}>
              {SMASH.name}: {SMASH.sub}
            </p>
            {best !== undefined && <p className={styles.best}>Your best: {best.toLocaleString("en-US")}</p>}
            {phase === "error" && <p className={styles.best}>The stage did not load. Check your connection.</p>}
            <button
              type="button"
              className={styles.go}
              onClick={start}
              disabled={phase === "loading"}
              data-testid="smash-start"
            >
              {phase === "loading" ? "Loading…" : phase === "error" ? "Try again" : "Start"}
            </button>
          </div>
        )}
        {phase === "paused" && (
          <div className={styles.panel} data-testid="smash-paused">
            <h3 className={styles.h}>Paused</h3>
            <button type="button" className={styles.go} onClick={resume} autoFocus>
              Carry on
            </button>
          </div>
        )}
        {(phase === "over" || phase === "clear") && (
          <div className={styles.panel} data-testid="smash-results">
            <h3 className={styles.h}>{phase === "clear" ? "Stage clear!" : "Fallen"}</h3>
            {phase === "clear" && (
              <p className={styles.rank} data-rank={end.rank}>
                <span>Rank</span> {end.rank}
              </p>
            )}
            <p className={styles.score}>
              {end.score.toLocaleString("en-US")} points
              {end.best && <b> New best!</b>}
            </p>
            <p className={styles.sub}>
              {Math.floor(end.time / 60)}:{String(Math.floor(end.time % 60)).padStart(2, "0")}
              {end.tokens > 0 && `, +${end.tokens} Arcade Tokens`}
            </p>
            <button type="button" className={styles.go} onClick={start} ref={again}>
              {phase === "clear" ? "Play again" : "Rise again"}
            </button>
          </div>
        )}
      </div>
      {phase === "play" && (
        <div className={styles.pads} role="group" aria-label="Touch controls">
          <div className={styles.padSide}>
            <Pad b="left" name="Run left" icon="◀" press={press} />
            <Pad b="right" name="Run right" icon="▶" press={press} />
          </div>
          <div className={styles.padSide}>
            {PADS.map(([b, name, icon]) => (
              <Pad key={b} b={b} name={name} icon={icon} press={press} />
            ))}
          </div>
        </div>
      )}
      <div className={styles.foot}>
        <p id="smash-status" className={styles.status} aria-live="polite" data-testid="smash-status">
          {status}
        </p>
        <button
          type="button"
          className={styles.small}
          aria-pressed={settings.sound}
          onClick={() => update({ sound: !settings.sound })}
        >
          Sound {settings.sound ? "on" : "off"}
        </button>
        {phase === "play" && (
          <button type="button" className={styles.small} onClick={pause}>
            Pause
          </button>
        )}
      </div>
    </div>
  );
}

function Pad({ b, name, icon, press }: { b: Btn; name: string; icon: string; press: (b: Btn, down: boolean) => void }) {
  return (
    <button
      type="button"
      className={styles.pad}
      data-big={b === "jump" || b === "attack" ? "" : undefined}
      aria-label={name}
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        press(b, true);
      }}
      onPointerUp={() => press(b, false)}
      onPointerCancel={() => press(b, false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      <span aria-hidden>{icon}</span>
    </button>
  );
}
