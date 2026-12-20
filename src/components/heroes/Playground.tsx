"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { asset } from "@/lib/assets";
import styles from "./Playground.module.css";

type Anim = "idle" | "walk" | "run" | "jump";
/** Rows of the canon sheets, in the game's field.json order. */
const DIRS = ["down", "down_right", "right", "up_right", "up", "up_left", "left", "down_left"] as const;
const DIR_LABEL = ["down", "down-right", "right", "up-right", "up", "up-left", "left", "down-left"];
/** The game's clocks (entities/characters/malakor/field/field.json). */
const FPS: Record<Anim, number> = { idle: 6, walk: 11, run: 15, jump: 13 };
const SPEED = 120; // px per second walking; running is 1.65x, as on the World Map
const KEYS: Record<string, [number, number]> = {
  ArrowUp: [0, -1],
  KeyW: [0, -1],
  ArrowDown: [0, 1],
  KeyS: [0, 1],
  ArrowLeft: [-1, 0],
  KeyA: [-1, 0],
  ArrowRight: [1, 0],
  KeyD: [1, 0],
};

/** Vector -> row: 0 = down, counting round anticlockwise as the sheets do (down, down-right, right, ...). */
function dirOf(dx: number, dy: number): number {
  const a = Math.atan2(-dy, dx); // screen y down, so flip
  const oct = Math.round(a / (Math.PI / 4)); // 0 = right, 2 = up, -2 = down
  return (oct + 10) % 8; // right (0) -> row 2, up (2) -> row 4, down (-2) -> row 0 ...
}

/**
 * Batch 15 "Take Malakor for a walk": the canon field sprite (DEC-156) on a patch of Frostfell snow.
 * WASD / arrows walk in 8 directions, Shift runs, Space or J jumps: the game's own controls.
 * Touch: the pad and the Run / Jump buttons. Nothing moves until you do.
 */
export function Playground() {
  const sheets = {
    idle: asset("malakor-cn-idle"),
    walk: asset("malakor-cn-walk"),
    run: asset("malakor-cn-run"),
    jump: asset("malakor-cn-jump"),
  };
  const fw = sheets.walk.frameW ?? 172;
  const fh = sheets.walk.frameH ?? 182;
  const field = useRef<HTMLDivElement>(null);
  const held = useRef(new Set<string>());
  const pad = useRef<[number, number]>([0, 0]);
  const runLatch = useRef(false);
  const state = useRef({ x: 0.5, y: 0.6, dir: 0, anim: "idle" as Anim, t: 0, jumpT: -1 });
  const [view, setView] = useState({ x: 0.5, y: 0.6, dir: 0, anim: "idle" as Anim, frame: 0 });
  const [run, setRun] = useState(false);

  const jump = useCallback(() => {
    if (state.current.jumpT < 0) state.current.jumpT = 0;
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = state.current;
      let dx = pad.current[0];
      let dy = pad.current[1];
      for (const k of held.current) {
        const v = KEYS[k];
        if (v) {
          dx += v[0];
          dy += v[1];
        }
      }
      dx = Math.sign(dx);
      dy = Math.sign(dy);
      const moving = dx !== 0 || dy !== 0;
      const running = moving && (held.current.has("ShiftLeft") || held.current.has("ShiftRight") || runLatch.current);
      if (moving) s.dir = dirOf(dx, dy);
      const el = field.current;
      if (moving && el) {
        const len = Math.hypot(dx, dy);
        const v = (SPEED * (running ? 1.65 : 1) * dt) / len;
        s.x = Math.min(1, Math.max(0, s.x + (dx * v) / el.clientWidth));
        s.y = Math.min(1, Math.max(0, s.y + (dy * v) / el.clientHeight));
      }
      let anim: Anim = moving ? (running ? "run" : "walk") : "idle";
      if (s.jumpT >= 0) {
        s.jumpT += dt;
        anim = "jump";
        if (s.jumpT * FPS.jump >= 8) s.jumpT = -1; // one jump: 8 frames (~0.6 s)
      }
      if (anim !== s.anim) {
        s.anim = anim;
        s.t = 0;
      }
      s.t += dt;
      const frame = anim === "jump" ? Math.min(7, Math.floor(s.jumpT * FPS.jump)) : Math.floor(s.t * FPS[anim]) % 8;
      setView((p) =>
        p.x === s.x && p.y === s.y && p.dir === s.dir && p.anim === anim && p.frame === frame
          ? p
          : { x: s.x, y: s.y, dir: s.dir, anim, frame },
      );
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onKey = (e: KeyboardEvent, down: boolean) => {
    const k = e.code;
    if (KEYS[k] || k.startsWith("Shift")) {
      e.preventDefault();
      if (down) held.current.add(k);
      else held.current.delete(k);
    } else if (down && (k === "Space" || k === "KeyJ")) {
      e.preventDefault();
      jump();
    }
  };

  const padPress = (e: PointerEvent<HTMLButtonElement>, v: [number, number]) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pad.current = v;
  };
  const padRelease = () => {
    pad.current = [0, 0];
  };

  const sheet = sheets[view.anim];
  const style = {
    "--sheet": `url(${sheet.src})`,
    "--fw": `${fw}px`,
    "--fh": `${fh}px`,
    "--bx": `${-view.frame * fw}px`,
    "--by": `${-view.dir * fh}px`,
    "--sw": `${sheet.width}px`,
    "--sh": `${sheet.height}px`,
    left: `${view.x * 100}%`,
    top: `${view.y * 100}%`,
  } as CSSProperties;
  const doing =
    view.anim === "idle" ? "standing" : view.anim === "walk" ? "walking" : view.anim === "run" ? "running" : "jumping";

  return (
    <div className={styles.wrap} data-testid="playground">
      <div
        ref={field}
        className={styles.field}
        tabIndex={0}
        role="group"
        aria-label="Malakor on a patch of snow. Focus here, then use the arrow keys or WASD to walk, Shift to run, Space or J to jump."
        aria-describedby="pg-status"
        onKeyDown={(e) => onKey(e, true)}
        onKeyUp={(e) => onKey(e, false)}
        onBlur={() => held.current.clear()}
        data-anim={view.anim}
        data-dir={DIRS[view.dir]}
      >
        <span className={styles.hint} aria-hidden>
          Click here, then WASD / arrows · Shift run · Space jump
        </span>
        <div className={styles.hero} style={style}>
          <span className={styles.shadow} aria-hidden />
          <span className={styles.sprite} aria-hidden />
        </div>
      </div>
      <p id="pg-status" className={styles.status} aria-live="polite" data-testid="pg-status">
        Malakor is {doing}, facing {DIR_LABEL[view.dir]}.
      </p>
      <div className={styles.controls}>
        <div className={styles.pad} role="group" aria-label="Walk">
          {(
            [
              ["↖", "up-left", [-1, -1]],
              ["↑", "up", [0, -1]],
              ["↗", "up-right", [1, -1]],
              ["←", "left", [-1, 0]],
              ["", "", [0, 0]],
              ["→", "right", [1, 0]],
              ["↙", "down-left", [-1, 1]],
              ["↓", "down", [0, 1]],
              ["↘", "down-right", [1, 1]],
            ] as [string, string, [number, number]][]
          ).map(([glyph, name, v], n) =>
            name ? (
              <button
                key={n}
                type="button"
                className={styles.padBtn}
                aria-label={`Walk ${name}`}
                onPointerDown={(e) => padPress(e, v)}
                onPointerUp={padRelease}
                onPointerCancel={padRelease}
                onPointerLeave={padRelease}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pad.current = v;
                  }
                }}
                onKeyUp={padRelease}
              >
                <span aria-hidden>{glyph}</span>
              </button>
            ) : (
              <span key={n} aria-hidden />
            ),
          )}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actBtn}
            aria-pressed={run}
            onClick={() => {
              runLatch.current = !run;
              setRun(!run);
            }}
            data-testid="pg-run"
          >
            Run
          </button>
          <button type="button" className={styles.actBtn} onClick={jump} data-testid="pg-jump">
            Jump
          </button>
        </div>
      </div>
    </div>
  );
}
